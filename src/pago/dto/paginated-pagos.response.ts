import { ObjectType } from '@nestjs/graphql';
import { Pago } from '../../models/pago.model';
import { Paginated } from '../../common/dto/paginated.response';

@ObjectType()
export class PaginatedPagos extends Paginated(Pago) {}
