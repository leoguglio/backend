import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInquilinoInput } from './dto/create-inquilino.input';
import { PaginationInput } from '../common/dto/pagination.input';

@Injectable()
export class InquilinoService {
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
      this.prisma.inquilino.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.prisma.inquilino.count({ where }),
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

  async create(createInquilinoInput: CreateInquilinoInput) {
    return this.prisma.inquilino.create({ data: createInquilinoInput });
  }
}
