import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Propiedad {
  @Field(() => Int)
  id: number;

  @Field()
  direccion: string;

  @Field()
  ciudad: string;

  @Field(() => Int)
  propietarioId: number;
}
