import { InputType, Field, Int, Float } from '@nestjs/graphql';

@InputType()
export class GenerarRendicionInput {
  @Field(() => Int)
  contratoId: number;

  @Field()
  periodo: Date; // Primer día del mes (2025-11-01)

  @Field(() => Float, { nullable: true })
  comision?: number;

  @Field({ nullable: true })
  observaciones?: string;
}

@InputType()
export class DetalleServicioInput {
  @Field()
  nombreServicio: string;

  @Field(() => Float)
  monto: number;

  @Field({ nullable: true })
  comprobante?: string;
}
