import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePropiedadInput } from './dto/create-propiedad.input';
import { PaginationInput } from '../common/dto/pagination.input';

@Injectable()
export class PropiedadService {
  constructor(private prisma: PrismaService) {}

  async findAll(pagination?: PaginationInput) {
    const page = pagination?.page ?? 1;
    const limit = pagination?.limit ?? 10;
    const skip = (page - 1) * limit;
    const sortBy = pagination?.sortBy ?? 'id';
    const sortOrder = pagination?.sortOrder ?? 'asc';
    const search = pagination?.search;

    const where = search
      ? {
          OR: [
            { direccion: { contains: search, mode: 'insensitive' as const } },
            { ciudad: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      this.prisma.propiedad.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.propiedad.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async create(createPropiedadInput: CreatePropiedadInput) {
    return this.prisma.propiedad.create({ data: createPropiedadInput });
  }
}
