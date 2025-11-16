import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GenerarRendicionInput } from './dto/generar-rendicion.input';
import { PaginationInput } from '../common/dto/pagination.input';
import { EstadoRendicion } from '@prisma/client';

@Injectable()
export class RendicionService {
  constructor(private prisma: PrismaService) {}

  /**
   * Genera una rendición automática para un contrato en un período específico
   * Calcula: alquiler + servicios pagados por inmobiliaria - comisión
   */
  async generarRendicion(input: GenerarRendicionInput) {
    const { contratoId, periodo, comision = 0, observaciones } = input;

    // Obtener el contrato con sus servicios
    const contrato = await this.prisma.contrato.findUnique({
      where: { id: contratoId },
      include: {
        contratoServicios: {
          include: {
            servicio: true,
          },
          where: {
            pagadoPor: 'inmobiliaria', // Solo servicios que paga la inmobiliaria
          },
        },
      },
    });

    if (!contrato) {
      throw new Error('Contrato no encontrado');
    }

    // Calcular total de servicios (solo los que paga la inmobiliaria)
    const serviciosInmobiliaria = contrato.contratoServicios.map((cs) => ({
      nombreServicio: cs.servicio.nombre,
      monto: cs.servicio.costo,
    }));

    const montoServicios = serviciosInmobiliaria.reduce(
      (sum, s) => sum + s.monto,
      0,
    );

    const montoAlquiler = contrato.montoMensual;
    const montoTotal = montoAlquiler + montoServicios - comision;

    // Generar mes/año en español
    const periodoDate = new Date(periodo);
    const mesAnio = periodoDate.toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric',
    });

    // Crear la rendición
    const rendicion = await this.prisma.rendicion.create({
      data: {
        contratoId,
        periodo: periodoDate,
        mesAnio: mesAnio.charAt(0).toUpperCase() + mesAnio.slice(1),
        montoAlquiler,
        montoServicios,
        comision,
        montoTotal,
        observaciones,
        detalleServicios: {
          create: serviciosInmobiliaria,
        },
      },
      include: {
        detalleServicios: true,
      },
    });

    return rendicion;
  }

  /**
   * Obtiene rendiciones con paginación y filtros
   */
  async findAll(pagination?: PaginationInput) {
    const page = pagination?.page ?? 1;
    const limit = pagination?.limit ?? 10;
    const skip = (page - 1) * limit;
    const sortBy = pagination?.sortBy ?? 'periodo';
    const sortOrder =
      (pagination?.sortOrder?.toLowerCase() as 'asc' | 'desc') ?? 'desc';
    const search = pagination?.search;

    const where = search
      ? {
          OR: [
            { mesAnio: { contains: search, mode: 'insensitive' as const } },
            {
              contrato: {
                propiedad: {
                  direccion: { contains: search, mode: 'insensitive' as const },
                },
              },
            },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      this.prisma.rendicion.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          detalleServicios: true,
          contrato: {
            include: {
              propiedad: {
                include: {
                  propietario: true,
                },
              },
              inquilino: true,
            },
          },
        },
      }),
      this.prisma.rendicion.count({ where }),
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
   * Obtiene una rendición por ID
   */
  async findOne(id: number) {
    return this.prisma.rendicion.findUnique({
      where: { id },
      include: {
        detalleServicios: true,
        contrato: {
          include: {
            propiedad: {
              include: {
                propietario: true,
              },
            },
            inquilino: true,
          },
        },
      },
    });
  }

  /**
   * Obtiene rendiciones consolidadas por propietario para un período
   */
  async findByPropietario(propietarioId: number, mesAnio: string) {
    const rendiciones = await this.prisma.rendicion.findMany({
      where: {
        mesAnio,
        contrato: {
          propiedad: {
            propietarioId,
          },
        },
      },
      include: {
        detalleServicios: true,
        contrato: {
          include: {
            propiedad: true,
            inquilino: true,
          },
        },
      },
      orderBy: {
        periodo: 'desc',
      },
    });

    const propietario = await this.prisma.propietario.findUnique({
      where: { id: propietarioId },
    });

    if (!propietario) {
      throw new Error('Propietario no encontrado');
    }

    const totalAlquileres = rendiciones.reduce(
      (sum, r) => sum + r.montoAlquiler,
      0,
    );
    const totalServicios = rendiciones.reduce(
      (sum, r) => sum + r.montoServicios,
      0,
    );
    const totalComisiones = rendiciones.reduce((sum, r) => sum + r.comision, 0);
    const totalGeneral = rendiciones.reduce((sum, r) => sum + r.montoTotal, 0);

    return {
      propietarioId,
      nombrePropietario: `${propietario.nombre} ${propietario.apellido}`,
      mesAnio,
      rendiciones,
      totalAlquileres,
      totalServicios,
      totalComisiones,
      totalGeneral,
    };
  }

  /**
   * Actualiza el estado de una rendición
   */
  async updateEstado(id: number, estado: EstadoRendicion, fechaPago?: Date) {
    return this.prisma.rendicion.update({
      where: { id },
      data: {
        estado,
        fechaPago,
      },
      include: {
        detalleServicios: true,
      },
    });
  }
}
