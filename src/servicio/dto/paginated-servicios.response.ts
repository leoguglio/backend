import { ObjectType } from '@nestjs/graphql';
import { Paginated } from '../../common/dto/paginated.response';
import { Servicio } from '../../models/servicio.model';

@ObjectType()
export class PaginatedServicios extends Paginated(Servicio) {}
