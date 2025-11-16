import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { PropiedadService } from './propiedad.service';
import { Propiedad } from '../models/propiedad.model';
import { CreatePropiedadInput } from './dto/create-propiedad.input';
import { PaginatedPropiedades } from './dto/paginated-propiedades.response';
import { PaginationInput } from '../common/dto/pagination.input';

@Resolver(() => Propiedad)
export class PropiedadResolver {
  constructor(private readonly propiedadService: PropiedadService) {}

  @Query(() => PaginatedPropiedades, { name: 'propiedades' })
  findAll(
    @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ) {
    return this.propiedadService.findAll(pagination);
  }

  @Mutation(() => Propiedad)
  createPropiedad(
    @Args('createPropiedadInput') createPropiedadInput: CreatePropiedadInput,
  ) {
    return this.propiedadService.create(createPropiedadInput);
  }
}
