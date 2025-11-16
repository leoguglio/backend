import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { PropietarioService } from './propietario.service';
import { Propietario } from './models/propietario.model';
import { CreatePropietarioInput } from './dto/create-propietario.input';

@Resolver(() => Propietario)
export class PropietarioResolver {
  constructor(private readonly propietarioService: PropietarioService) {}

  @Query(() => [Propietario], { name: 'propietarios' })
  findAll() {
    return this.propietarioService.findAll();
  }

  @Mutation(() => Propietario)
  createPropietario(
    @Args('createPropietarioInput')
    createPropietarioInput: CreatePropietarioInput,
  ) {
    return this.propietarioService.create(createPropietarioInput);
  }
}
