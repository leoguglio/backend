import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { PropietarioService } from './propietario.service';
import { Propietario } from '../models/propietario.model';
import { CreatePropietarioInput } from './dto/create-propietario.input';
import { PaginatedPropietarios } from './dto/paginated-propietarios.response';
import { PaginationInput } from '../common/dto/pagination.input';

@Resolver(() => Propietario)
export class PropietarioResolver {
  constructor(private readonly propietarioService: PropietarioService) {}

  @Query(() => PaginatedPropietarios, { name: 'propietarios' })
  findAll(
    @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ) {
    return this.propietarioService.findAll(pagination);
  }

  @Mutation(() => Propietario)
  createPropietario(
    @Args('createPropietarioInput')
    createPropietarioInput: CreatePropietarioInput,
  ) {
    return this.propietarioService.create(createPropietarioInput);
  }
}
