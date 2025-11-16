import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ServicioService } from './servicio.service';
import { Servicio } from '../models/servicio.model';
import { CreateServicioInput } from './dto/create-servicio.input';
import { PaginatedServicios } from './dto/paginated-servicios.response';
import { PaginationInput } from '../common/dto/pagination.input';

@Resolver(() => Servicio)
export class ServicioResolver {
  constructor(private readonly servicioService: ServicioService) {}

  @Query(() => PaginatedServicios, { name: 'servicios' })
  findAll(
    @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ) {
    return this.servicioService.findAll(pagination);
  }

  @Mutation(() => Servicio)
  createServicio(
    @Args('createServicioInput') createServicioInput: CreateServicioInput,
  ) {
    return this.servicioService.create(createServicioInput);
  }
}
