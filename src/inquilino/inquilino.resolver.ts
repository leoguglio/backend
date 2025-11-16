import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { InquilinoService } from './inquilino.service';
import { Inquilino } from '../models/inquilino.model';
import { CreateInquilinoInput } from './dto/create-inquilino.input';
import { PaginatedInquilinos } from './dto/paginated-inquilinos.response';
import { PaginationInput } from '../common/dto/pagination.input';

@Resolver(() => Inquilino)
export class InquilinoResolver {
  constructor(private readonly inquilinoService: InquilinoService) {}

  @Query(() => PaginatedInquilinos, { name: 'inquilinos' })
  findAll(
    @Args('pagination', { nullable: true }) pagination?: PaginationInput,
  ) {
    return this.inquilinoService.findAll(pagination);
  }

  @Mutation(() => Inquilino)
  createInquilino(
    @Args('createInquilinoInput') createInquilinoInput: CreateInquilinoInput,
  ) {
    return this.inquilinoService.create(createInquilinoInput);
  }
}
