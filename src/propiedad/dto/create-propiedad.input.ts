import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreatePropiedadInput {
  @Field()
  direccion: string;

  @Field()
  ciudad: string;

  @Field(() => Int)
  propietarioId: number;
}
