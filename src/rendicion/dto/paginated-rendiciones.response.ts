import { ObjectType } from '@nestjs/graphql';
import { Rendicion } from '../../models/rendicion.model';
import { Paginated } from '../../common/dto/paginated.response';

@ObjectType()
export class PaginatedRendiciones extends Paginated(Rendicion) {}
