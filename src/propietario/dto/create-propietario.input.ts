import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreatePropietarioInput {
  @Field()
  nombre: string;

  @Field()
  apellido: string;

  @Field()
  email: string;

  @Field()
  telefono: string;
}
