import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePagoInput } from './dto/create-pago.input';
import { UpdatePagoEstadoInput } from './dto/update-pago-estado.input';
import { PaginationInput } from '../common/dto/pagination.input';

@Injectable()
export class PagoService {
  constructor(private prisma: PrismaService) {}

  /**
   * Crear un nuevo pago
   */
  async create(input: CreatePagoInput) {
    return this.prisma.pago.create({
      data: input,
    });
  }

  /**
   * Obtener pagos con paginación y filtros
   */
  async findAll(pagination?: PaginationInput) {
    const page = pagination?.page ?? 1;
    const limit = pagination?.limit ?? 10;
    const skip = (page - 1) * limit;
    const sortBy = pagination?.sortBy ?? 'fecha';
    const sortOrder = pagination?.sortOrder ?? 'desc';
    const search = pagination?.search;

    const where = search
      ? {
          OR: [
            { concepto: { contains: search, mode: 'insensitive' as const } },
            { metodoPago: { contains: search, mode: 'insensitive' as const } },
            {
              contrato: {
                inquilino: {
                  nombre: { contains: search, mode: 'insensitive' as const },
                },
              },
            },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      this.prisma.pago.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          contrato: {
            include: {
              inquilino: true,
              propiedad: {
                include: {
                  propietario: true,
                },
              },
            },
          },
        },
      }),
      this.prisma.pago.count({ where }),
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

  /**
   * Obtener un pago por ID
   */
  async findOne(id: number) {
    return this.prisma.pago.findUnique({
      where: { id },
      include: {
        contrato: {
          include: {
            inquilino: true,
            propiedad: {
              include: {
                propietario: true,
              },
            },
          },
        },
      },
    });
  }

  /**
   * Obtener pagos por contrato
   */
  async findByContrato(contratoId: number) {
    return this.prisma.pago.findMany({
      where: { contratoId },
      orderBy: { fecha: 'desc' },
    });
  }

  /**
   * Obtener pagos pendientes
   */
  async findPendientes(contratoId?: number) {
    return this.prisma.pago.findMany({
      where: {
        estado: 'PENDIENTE',
        ...(contratoId ? { contratoId } : {}),
      },
      include: {
        contrato: {
          include: {
            inquilino: true,
            propiedad: true,
          },
        },
      },
      orderBy: { fecha: 'asc' },
    });
  }

  /**
   * Actualizar el estado de un pago
   */
  async updateEstado(input: UpdatePagoEstadoInput) {
    const { id, estado, observaciones } = input;
    return this.prisma.pago.update({
      where: { id },
      data: {
        estado: estado,
        ...(observaciones ? { observaciones } : {}),
      },
    });
  }

  /**
   * Eliminar un pago
   */
  async delete(id: number) {
    return this.prisma.pago.delete({
      where: { id },
    });
  }

  /**
   * Obtener resumen de pagos por contrato
   */
  async getResumenPorContrato(contratoId: number, periodo: Date) {
    const inicioPeriodo = new Date(periodo);
    inicioPeriodo.setDate(1);
    inicioPeriodo.setHours(0, 0, 0, 0);

    const finPeriodo = new Date(periodo);
    finPeriodo.setMonth(finPeriodo.getMonth() + 1);
    finPeriodo.setDate(0);
    finPeriodo.setHours(23, 59, 59, 999);

    const pagos = await this.prisma.pago.findMany({
      where: {
        contratoId,
        fecha: {
          gte: inicioPeriodo,
          lte: finPeriodo,
        },
      },
      include: {
        contrato: {
          include: {
            inquilino: true,
            propiedad: true,
          },
        },
      },
    });

    const totalPagado = pagos
      .filter((p) => p.estado === 'PAGADO')
      .reduce((sum, p) => sum + p.monto, 0);

    const totalPendiente = pagos
      .filter((p) => p.estado === 'PENDIENTE')
      .reduce((sum, p) => sum + p.monto, 0);

    const totalVencido = pagos
      .filter((p) => p.estado === 'VENCIDO')
      .reduce((sum, p) => sum + p.monto, 0);

    return {
      contrato: pagos[0]?.contrato,
      periodo: inicioPeriodo,
      pagos,
      totalPagado,
      totalPendiente,
      totalVencido,
      totalGeneral: totalPagado + totalPendiente + totalVencido,
    };
  }
}
