import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class PaginatedMeta {
  @Field(() => Int)
  total: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  limit: number;

  @Field(() => Int)
  totalPages: number;
}

export function Paginated<T>(classRef: new () => T) {
  @ObjectType({ isAbstract: true })
  abstract class PaginatedType {
    @Field(() => [classRef])
    items: T[];

    @Field(() => PaginatedMeta)
    meta: PaginatedMeta;
  }
  return PaginatedType;
}
