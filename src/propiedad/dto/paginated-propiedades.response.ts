import { ObjectType } from '@nestjs/graphql';
import { Paginated } from '../../common/dto/paginated.response';
import { Propiedad } from '../../models/propiedad.model';

@ObjectType()
export class PaginatedPropiedades extends Paginated(Propiedad) {}
