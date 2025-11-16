import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Propietario {
  @Field(() => Int)
  id: number;

  @Field()
  nombre: string;

  @Field()
  apellido: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  telefono?: string;
}
