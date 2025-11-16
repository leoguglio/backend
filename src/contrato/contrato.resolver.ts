import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { ContratoService } from './contrato.service';
import { Contrato } from '../models/contrato.model';
import { CreateContratoInput } from './dto/create-contrato.input';
import { PaginatedContratos } from './dto/paginated-contratos.response';
import { PaginationInput } from '../common/dto/pagination.input';

@Resolver(() => Contrato)
export class ContratoResolver {
  constructor(private readonly contratoService: ContratoService) {}

  @Mutation(() => Contrato)
  createContrato(
    @Args('createContratoInput') createContratoInput: CreateContratoInput,
  ) {
    return this.contratoService.create(createContratoInput);
  }

  @Query(() => PaginatedContratos, { name: 'contratos' })
  findAll(
    @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ) {
    return this.contratoService.findAll(pagination);
  }

  @Query(() => Contrato, { name: 'contrato' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    return this.contratoService.findOne(id);
  }
}
