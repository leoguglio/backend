import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { PagoService } from './pago.service';
import { Pago } from '../models/pago.model';
import { ResumenPagoContrato } from '../models/resumen-pago.model';
import { CreatePagoInput } from './dto/create-pago.input';
import { UpdatePagoEstadoInput } from './dto/update-pago-estado.input';
import { PaginatedPagos } from './dto/paginated-pagos.response';
import { PaginationInput } from '../common/dto/pagination.input';

@Resolver(() => Pago)
export class PagoResolver {
  constructor(private readonly pagoService: PagoService) {}

  @Mutation(() => Pago)
  async createPago(@Args('input') input: CreatePagoInput): Promise<any> {
    return this.pagoService.create(input);
  }

  @Query(() => PaginatedPagos, { name: 'pagos' })
  findAll(
    @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ) {
    return this.pagoService.findAll(pagination);
  }

  @Query(() => Pago, { name: 'pago' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.pagoService.findOne(id);
  }

  @Query(() => [Pago], { name: 'pagosPorContrato' })
  findByContrato(@Args('contratoId', { type: () => Int }) contratoId: number) {
    return this.pagoService.findByContrato(contratoId);
  }

  @Query(() => [Pago], { name: 'pagosPendientes' })
  findPendientes(
    @Args('contratoId', { type: () => Int, nullable: true })
    contratoId?: number,
  ) {
    return this.pagoService.findPendientes(contratoId);
  }

  @Query(() => ResumenPagoContrato, { name: 'resumenPagoContrato' })
  getResumenPorContrato(
    @Args('contratoId', { type: () => Int }) contratoId: number,
    @Args('periodo') periodo: Date,
  ) {
    return this.pagoService.getResumenPorContrato(contratoId, periodo);
  }

  @Mutation(() => Pago)
  async updatePagoEstado(
    @Args('input') input: UpdatePagoEstadoInput,
  ): Promise<any> {
    return this.pagoService.updateEstado(input);
  }

  @Mutation(() => Pago)
  deletePago(@Args('id', { type: () => Int }) id: number) {
    return this.pagoService.delete(id);
  }
}
