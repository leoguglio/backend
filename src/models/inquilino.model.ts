import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Inquilino {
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
