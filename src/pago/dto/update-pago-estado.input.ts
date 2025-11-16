import { InputType, Field, Int } from '@nestjs/graphql';
import { EstadoPago } from '../../models/pago.model';

@InputType()
export class UpdatePagoEstadoInput {
  @Field(() => Int)
  id: number;

  @Field(() => EstadoPago)
  estado: EstadoPago;

  @Field({ nullable: true })
  observaciones?: string;
}
