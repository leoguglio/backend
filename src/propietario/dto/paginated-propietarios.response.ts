import { ObjectType } from '@nestjs/graphql';
import { Paginated } from '../../common/dto/paginated.response';
import { Propietario } from '../../models/propietario.model';

@ObjectType()
export class PaginatedPropietarios extends Paginated(Propietario) {}
