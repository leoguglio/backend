import {
  ObjectType,
  Field,
  Int,
  Float,
  registerEnumType,
} from '@nestjs/graphql';

export enum EstadoRendicion {
  BORRADOR = 'BORRADOR',
  GENERADA = 'GENERADA',
  ENVIADA = 'ENVIADA',
  PAGADA = 'PAGADA',
}

registerEnumType(EstadoRendicion, {
  name: 'EstadoRendicion',
  description: 'Estado de la rendición',
});

@ObjectType()
export class DetalleServicioRendicion {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  rendicionId: number;

  @Field()
  nombreServicio: string;

  @Field(() => Float)
  monto: number;

  @Field({ nullable: true })
  comprobante?: string;

  @Field()
  createdAt: Date;
}

@ObjectType()
export class Rendicion {
  @Field(() => Int)
  id: number;

  @Field()
  periodo: Date;

  @Field()
  mesAnio: string;

  @Field(() => Float)
  montoAlquiler: number;

  @Field(() => Float)
  montoServicios: number;

  @Field(() => Float)
  comision: number;

  @Field(() => Float)
  montoTotal: number;

  @Field(() => EstadoRendicion)
  estado: EstadoRendicion;

  @Field()
  fechaGeneracion: Date;

  @Field({ nullable: true })
  fechaPago?: Date;

  @Field({ nullable: true })
  observaciones?: string;

  @Field(() => Int)
  contratoId: number;

  @Field(() => [DetalleServicioRendicion], { nullable: 'itemsAndList' })
  detalleServicios?: DetalleServicioRendicion[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@ObjectType()
export class RendicionPorPropietario {
  @Field(() => Int)
  propietarioId: number;

  @Field()
  nombrePropietario: string;

  @Field()
  mesAnio: string;

  @Field(() => [Rendicion])
  rendiciones: Rendicion[];

  @Field(() => Float)
  totalAlquileres: number;

  @Field(() => Float)
  totalServicios: number;

  @Field(() => Float)
  totalComisiones: number;

  @Field(() => Float)
  totalGeneral: number;
}
