import {
  ObjectType,
  Field,
  Int,
  Float,
  registerEnumType,
} from '@nestjs/graphql';

export enum TipoPago {
  ALQUILER = 'ALQUILER',
  SERVICIO = 'SERVICIO',
  OTRO = 'OTRO',
}

export enum EstadoPago {
  PENDIENTE = 'PENDIENTE',
  PAGADO = 'PAGADO',
  VENCIDO = 'VENCIDO',
}

registerEnumType(TipoPago, {
  name: 'TipoPago',
  description: 'Tipo de pago',
});

registerEnumType(EstadoPago, {
  name: 'EstadoPago',
  description: 'Estado del pago',
});

@ObjectType()
export class Pago {
  @Field(() => Int)
  id: number;

  @Field()
  fecha: Date;

  @Field(() => Float)
  monto: number;

  @Field(() => TipoPago)
  tipo: TipoPago;

  @Field({ nullable: true })
  concepto?: string;

  @Field({ nullable: true })
  metodoPago?: string;

  @Field({ nullable: true })
  comprobante?: string;

  @Field({ nullable: true })
  observaciones?: string;

  @Field(() => EstadoPago)
  estado: EstadoPago;

  @Field(() => Int)
  contratoId: number;

  @Field(() => Int, { nullable: true })
  servicioId?: number;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
