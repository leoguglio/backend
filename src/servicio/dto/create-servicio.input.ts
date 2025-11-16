import { InputType, Field, Float, Int } from '@nestjs/graphql';

@InputType()
export class CreateServicioInput {
  @Field()
  nombre: string;

  @Field()
  descripcion: string;

  @Field(() => Float)
  costo: number;

  @Field(() => Int)
  propiedadId: number;
}
