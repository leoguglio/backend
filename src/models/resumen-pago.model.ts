import { ObjectType, Field, Float, Int } from '@nestjs/graphql';
import { Pago } from './pago.model';

@ObjectType()
export class ResumenPagoContrato {
  @Field(() => Int)
  contratoId: number;

  @Field()
  periodo: Date;

  @Field(() => [Pago])
  pagos: Pago[];

  @Field(() => Float)
  totalPagado: number;

  @Field(() => Float)
  totalPendiente: number;

  @Field(() => Float)
  totalVencido: number;

  @Field(() => Float)
  totalGeneral: number;
}
