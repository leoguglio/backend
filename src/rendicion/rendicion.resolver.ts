import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { RendicionService } from './rendicion.service';
import {
  Rendicion,
  RendicionPorPropietario,
  EstadoRendicion,
} from '../models/rendicion.model';
import { GenerarRendicionInput } from './dto/generar-rendicion.input';
import { PaginatedRendiciones } from './dto/paginated-rendiciones.response';
import { PaginationInput } from '../common/dto/pagination.input';

@Resolver(() => Rendicion)
export class RendicionResolver {
  constructor(private readonly rendicionService: RendicionService) {}

  @Mutation(() => Rendicion)
  async generarRendicion(
    @Args('input') input: GenerarRendicionInput,
  ): Promise<any> {
    return this.rendicionService.generarRendicion(input);
  }

  @Query(() => PaginatedRendiciones, { name: 'rendiciones' })
  findAll(
    @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ) {
    return this.rendicionService.findAll(pagination);
  }

  @Query(() => Rendicion, { name: 'rendicion' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.rendicionService.findOne(id);
  }

  @Query(() => RendicionPorPropietario, { name: 'rendicionPorPropietario' })
  findByPropietario(
    @Args('propietarioId', { type: () => Int }) propietarioId: number,
    @Args('mesAnio') mesAnio: string,
  ) {
    return this.rendicionService.findByPropietario(propietarioId, mesAnio);
  }

  @Mutation(() => Rendicion)
  actualizarEstadoRendicion(
    @Args('id', { type: () => Int }) id: number,
    @Args('estado', { type: () => EstadoRendicion }) estado: EstadoRendicion,
    @Args('fechaPago', { nullable: true }) fechaPago?: Date,
  ) {
    return this.rendicionService.updateEstado(id, estado, fechaPago);
  }
}
