import { ObjectType } from '@nestjs/graphql';
import { Paginated } from '../../common/dto/paginated.response';
import { Inquilino } from '../../models/inquilino.model';

@ObjectType()
export class PaginatedInquilinos extends Paginated(Inquilino) {}
