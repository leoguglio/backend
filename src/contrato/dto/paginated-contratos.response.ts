import { ObjectType } from '@nestjs/graphql';
import { Paginated } from '../../common/dto/paginated.response';
import { Contrato } from '../../models/contrato.model';

@ObjectType()
export class PaginatedContratos extends Paginated(Contrato) {}
