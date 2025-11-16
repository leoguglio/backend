import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePropietarioInput } from './dto/create-propietario.input';
import { PaginationInput } from '../common/dto/pagination.input';

@Injectable()
export class PropietarioService {
  constructor(private prisma: PrismaService) {}

  async findAll(pagination?: PaginationInput) {
    const page = pagination?.page || 1;
    const limit = pagination?.limit || 10;
    const skip = (page - 1) * limit;
    const sortBy = pagination?.sortBy || 'id';
    const sortOrder = pagination?.sortOrder || 'asc';
    const search = pagination?.search || '';

    const where = search
      ? {
          OR: [
            { nombre: { contains: search, mode: 'insensitive' as const } },
            { apellido: { contains: search, mode: 'insensitive' as const } },
            { email: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      this.prisma.propietario.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.propietario.count({ where }),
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

  async create(createPropietarioInput: CreatePropietarioInput) {
    return this.prisma.propietario.create({ data: createPropietarioInput });
  }
}
