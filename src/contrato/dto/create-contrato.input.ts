import { InputType, Field, Int, Float } from '@nestjs/graphql';

@InputType()
export class CreateContratoInput {
  @Field(() => Date)
  fechaInicio: Date;

  @Field(() => Date)
  fechaFin: Date;

  @Field(() => Float)
  montoMensual: number;

  @Field(() => Int, { defaultValue: 10 })
  diaVencimiento: number;

  @Field(() => Float, { nullable: true })
  incrementoAnual?: number;

  @Field({ nullable: true })
  observaciones?: string;

  @Field(() => Int)
  propiedadId: number;

  @Field(() => Int)
  inquilinoId: number;

  @Field(() => [Int], { nullable: true })
  serviciosIds?: number[];
}
