import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class Contrato {
  @Field(() => Int)
  id: number;

  @Field(() => Date)
  fechaInicio: Date;

  @Field(() => Date)
  fechaFin: Date;

  @Field(() => Float)
  montoMensual: number;

  @Field(() => Int)
  diaVencimiento: number;

  @Field(() => Float, { nullable: true })
  incrementoAnual?: number;

  @Field({ nullable: true })
  observaciones?: string;

  @Field(() => Boolean)
  activo: boolean;

  @Field(() => Int)
  propiedadId: number;

  @Field(() => Int)
  inquilinoId: number;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
