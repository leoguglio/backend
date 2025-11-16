import { InputType, Field, Int, Float } from '@nestjs/graphql';
import { TipoPago, EstadoPago } from '../../models/pago.model';

@InputType()
export class CreatePagoInput {
  @Field()
  fecha: Date;

  @Field(() => Float)
  monto: number;

  @Field(() => TipoPago, { defaultValue: TipoPago.ALQUILER })
  tipo: TipoPago;

  @Field({ nullable: true })
  concepto?: string;

  @Field({ nullable: true })
  metodoPago?: string;

  @Field({ nullable: true })
  comprobante?: string;

  @Field({ nullable: true })
  observaciones?: string;

  @Field(() => EstadoPago, { defaultValue: EstadoPago.PENDIENTE })
  estado: EstadoPago;

  @Field(() => Int)
  contratoId: number;

  @Field(() => Int, { nullable: true })
  servicioId?: number;
}
