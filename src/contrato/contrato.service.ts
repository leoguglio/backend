import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateContratoInput } from './dto/create-contrato.input';
import { PaginationInput } from '../common/dto/pagination.input';

@Injectable()
export class ContratoService {
  constructor(private prisma: PrismaService) {}

  async create(createContratoInput: CreateContratoInput) {
    const { serviciosIds, ...contratoData } = createContratoInput;

    return this.prisma.contrato.create({
      data: {
        ...contratoData,
        contratoServicios: serviciosIds
          ? {
              create: serviciosIds.map((servicioId) => ({
                servicioId,
              })),
            }
          : undefined,
      },
      include: {
        propiedad: true,
        inquilino: true,
        contratoServicios: {
          include: {
            servicio: true,
          },
        },
      },
    });
  }

  async findAll(pagination?: PaginationInput) {
    const page = pagination?.page ?? 1;
    const limit = pagination?.limit ?? 10;
    const skip = (page - 1) * limit;
    const sortBy = pagination?.sortBy ?? 'createdAt';
    const sortOrder = pagination?.sortOrder ?? 'desc';
    const search = pagination?.search;

    const where = search
      ? {
          OR: [
            {
              propiedad: {
                direccion: { contains: search, mode: 'insensitive' as const },
              },
            },
            {
              inquilino: {
                nombre: { contains: search, mode: 'insensitive' as const },
              },
            },
            {
              inquilino: {
                apellido: { contains: search, mode: 'insensitive' as const },
              },
            },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      this.prisma.contrato.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          propiedad: true,
          inquilino: true,
          contratoServicios: {
            include: {
              servicio: true,
            },
          },
        },
      }),
      this.prisma.contrato.count({ where }),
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

  async findOne(id: number) {
    return this.prisma.contrato.findUnique({
      where: { id },
      include: {
        propiedad: true,
        inquilino: true,
        contratoServicios: {
          include: {
            servicio: true,
          },
        },
        pagos: {
          orderBy: {
            fecha: 'desc',
          },
        },
      },
    });
  }

  async desactivar(id: number) {
    return this.prisma.contrato.update({
      where: { id },
      data: { activo: false },
    });
  }
}
