import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Servicio {
  @Field(() => Int)
  id: number;

  @Field()
  nombre: string;

  @Field()
  descripcion: string;

  @Field(() => Int)
  costo: number;
}
