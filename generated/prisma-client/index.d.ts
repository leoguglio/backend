
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Propietario
 * 
 */
export type Propietario = $Result.DefaultSelection<Prisma.$PropietarioPayload>
/**
 * Model Inquilino
 * 
 */
export type Inquilino = $Result.DefaultSelection<Prisma.$InquilinoPayload>
/**
 * Model Propiedad
 * 
 */
export type Propiedad = $Result.DefaultSelection<Prisma.$PropiedadPayload>
/**
 * Model Contrato
 * 
 */
export type Contrato = $Result.DefaultSelection<Prisma.$ContratoPayload>
/**
 * Model Pago
 * 
 */
export type Pago = $Result.DefaultSelection<Prisma.$PagoPayload>
/**
 * Model Servicio
 * 
 */
export type Servicio = $Result.DefaultSelection<Prisma.$ServicioPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Propietarios
 * const propietarios = await prisma.propietario.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Propietarios
   * const propietarios = await prisma.propietario.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.propietario`: Exposes CRUD operations for the **Propietario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Propietarios
    * const propietarios = await prisma.propietario.findMany()
    * ```
    */
  get propietario(): Prisma.PropietarioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inquilino`: Exposes CRUD operations for the **Inquilino** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Inquilinos
    * const inquilinos = await prisma.inquilino.findMany()
    * ```
    */
  get inquilino(): Prisma.InquilinoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.propiedad`: Exposes CRUD operations for the **Propiedad** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Propiedads
    * const propiedads = await prisma.propiedad.findMany()
    * ```
    */
  get propiedad(): Prisma.PropiedadDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.contrato`: Exposes CRUD operations for the **Contrato** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Contratoes
    * const contratoes = await prisma.contrato.findMany()
    * ```
    */
  get contrato(): Prisma.ContratoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pago`: Exposes CRUD operations for the **Pago** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Pagos
    * const pagos = await prisma.pago.findMany()
    * ```
    */
  get pago(): Prisma.PagoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.servicio`: Exposes CRUD operations for the **Servicio** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Servicios
    * const servicios = await prisma.servicio.findMany()
    * ```
    */
  get servicio(): Prisma.ServicioDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.0
   * Query Engine version: 2ba551f319ab1df4bc874a89965d8b3641056773
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Propietario: 'Propietario',
    Inquilino: 'Inquilino',
    Propiedad: 'Propiedad',
    Contrato: 'Contrato',
    Pago: 'Pago',
    Servicio: 'Servicio'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "propietario" | "inquilino" | "propiedad" | "contrato" | "pago" | "servicio"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Propietario: {
        payload: Prisma.$PropietarioPayload<ExtArgs>
        fields: Prisma.PropietarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PropietarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PropietarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>
          }
          findFirst: {
            args: Prisma.PropietarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PropietarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>
          }
          findMany: {
            args: Prisma.PropietarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>[]
          }
          create: {
            args: Prisma.PropietarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>
          }
          createMany: {
            args: Prisma.PropietarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PropietarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>[]
          }
          delete: {
            args: Prisma.PropietarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>
          }
          update: {
            args: Prisma.PropietarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>
          }
          deleteMany: {
            args: Prisma.PropietarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PropietarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PropietarioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>[]
          }
          upsert: {
            args: Prisma.PropietarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropietarioPayload>
          }
          aggregate: {
            args: Prisma.PropietarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePropietario>
          }
          groupBy: {
            args: Prisma.PropietarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<PropietarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.PropietarioCountArgs<ExtArgs>
            result: $Utils.Optional<PropietarioCountAggregateOutputType> | number
          }
        }
      }
      Inquilino: {
        payload: Prisma.$InquilinoPayload<ExtArgs>
        fields: Prisma.InquilinoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InquilinoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InquilinoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>
          }
          findFirst: {
            args: Prisma.InquilinoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InquilinoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>
          }
          findMany: {
            args: Prisma.InquilinoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>[]
          }
          create: {
            args: Prisma.InquilinoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>
          }
          createMany: {
            args: Prisma.InquilinoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InquilinoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>[]
          }
          delete: {
            args: Prisma.InquilinoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>
          }
          update: {
            args: Prisma.InquilinoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>
          }
          deleteMany: {
            args: Prisma.InquilinoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InquilinoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InquilinoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>[]
          }
          upsert: {
            args: Prisma.InquilinoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InquilinoPayload>
          }
          aggregate: {
            args: Prisma.InquilinoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInquilino>
          }
          groupBy: {
            args: Prisma.InquilinoGroupByArgs<ExtArgs>
            result: $Utils.Optional<InquilinoGroupByOutputType>[]
          }
          count: {
            args: Prisma.InquilinoCountArgs<ExtArgs>
            result: $Utils.Optional<InquilinoCountAggregateOutputType> | number
          }
        }
      }
      Propiedad: {
        payload: Prisma.$PropiedadPayload<ExtArgs>
        fields: Prisma.PropiedadFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PropiedadFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PropiedadFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>
          }
          findFirst: {
            args: Prisma.PropiedadFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PropiedadFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>
          }
          findMany: {
            args: Prisma.PropiedadFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>[]
          }
          create: {
            args: Prisma.PropiedadCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>
          }
          createMany: {
            args: Prisma.PropiedadCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PropiedadCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>[]
          }
          delete: {
            args: Prisma.PropiedadDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>
          }
          update: {
            args: Prisma.PropiedadUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>
          }
          deleteMany: {
            args: Prisma.PropiedadDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PropiedadUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PropiedadUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>[]
          }
          upsert: {
            args: Prisma.PropiedadUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PropiedadPayload>
          }
          aggregate: {
            args: Prisma.PropiedadAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePropiedad>
          }
          groupBy: {
            args: Prisma.PropiedadGroupByArgs<ExtArgs>
            result: $Utils.Optional<PropiedadGroupByOutputType>[]
          }
          count: {
            args: Prisma.PropiedadCountArgs<ExtArgs>
            result: $Utils.Optional<PropiedadCountAggregateOutputType> | number
          }
        }
      }
      Contrato: {
        payload: Prisma.$ContratoPayload<ExtArgs>
        fields: Prisma.ContratoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContratoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContratoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>
          }
          findFirst: {
            args: Prisma.ContratoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContratoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>
          }
          findMany: {
            args: Prisma.ContratoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>[]
          }
          create: {
            args: Prisma.ContratoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>
          }
          createMany: {
            args: Prisma.ContratoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ContratoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>[]
          }
          delete: {
            args: Prisma.ContratoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>
          }
          update: {
            args: Prisma.ContratoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>
          }
          deleteMany: {
            args: Prisma.ContratoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContratoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ContratoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>[]
          }
          upsert: {
            args: Prisma.ContratoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContratoPayload>
          }
          aggregate: {
            args: Prisma.ContratoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContrato>
          }
          groupBy: {
            args: Prisma.ContratoGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContratoGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContratoCountArgs<ExtArgs>
            result: $Utils.Optional<ContratoCountAggregateOutputType> | number
          }
        }
      }
      Pago: {
        payload: Prisma.$PagoPayload<ExtArgs>
        fields: Prisma.PagoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PagoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PagoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>
          }
          findFirst: {
            args: Prisma.PagoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PagoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>
          }
          findMany: {
            args: Prisma.PagoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>[]
          }
          create: {
            args: Prisma.PagoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>
          }
          createMany: {
            args: Prisma.PagoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PagoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>[]
          }
          delete: {
            args: Prisma.PagoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>
          }
          update: {
            args: Prisma.PagoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>
          }
          deleteMany: {
            args: Prisma.PagoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PagoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PagoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>[]
          }
          upsert: {
            args: Prisma.PagoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PagoPayload>
          }
          aggregate: {
            args: Prisma.PagoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePago>
          }
          groupBy: {
            args: Prisma.PagoGroupByArgs<ExtArgs>
            result: $Utils.Optional<PagoGroupByOutputType>[]
          }
          count: {
            args: Prisma.PagoCountArgs<ExtArgs>
            result: $Utils.Optional<PagoCountAggregateOutputType> | number
          }
        }
      }
      Servicio: {
        payload: Prisma.$ServicioPayload<ExtArgs>
        fields: Prisma.ServicioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ServicioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ServicioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>
          }
          findFirst: {
            args: Prisma.ServicioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ServicioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>
          }
          findMany: {
            args: Prisma.ServicioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>[]
          }
          create: {
            args: Prisma.ServicioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>
          }
          createMany: {
            args: Prisma.ServicioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ServicioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>[]
          }
          delete: {
            args: Prisma.ServicioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>
          }
          update: {
            args: Prisma.ServicioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>
          }
          deleteMany: {
            args: Prisma.ServicioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ServicioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ServicioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>[]
          }
          upsert: {
            args: Prisma.ServicioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ServicioPayload>
          }
          aggregate: {
            args: Prisma.ServicioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateServicio>
          }
          groupBy: {
            args: Prisma.ServicioGroupByArgs<ExtArgs>
            result: $Utils.Optional<ServicioGroupByOutputType>[]
          }
          count: {
            args: Prisma.ServicioCountArgs<ExtArgs>
            result: $Utils.Optional<ServicioCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    propietario?: PropietarioOmit
    inquilino?: InquilinoOmit
    propiedad?: PropiedadOmit
    contrato?: ContratoOmit
    pago?: PagoOmit
    servicio?: ServicioOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type PropietarioCountOutputType
   */

  export type PropietarioCountOutputType = {
    propiedades: number
  }

  export type PropietarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propiedades?: boolean | PropietarioCountOutputTypeCountPropiedadesArgs
  }

  // Custom InputTypes
  /**
   * PropietarioCountOutputType without action
   */
  export type PropietarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropietarioCountOutputType
     */
    select?: PropietarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PropietarioCountOutputType without action
   */
  export type PropietarioCountOutputTypeCountPropiedadesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PropiedadWhereInput
  }


  /**
   * Count Type InquilinoCountOutputType
   */

  export type InquilinoCountOutputType = {
    contratos: number
  }

  export type InquilinoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contratos?: boolean | InquilinoCountOutputTypeCountContratosArgs
  }

  // Custom InputTypes
  /**
   * InquilinoCountOutputType without action
   */
  export type InquilinoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InquilinoCountOutputType
     */
    select?: InquilinoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InquilinoCountOutputType without action
   */
  export type InquilinoCountOutputTypeCountContratosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContratoWhereInput
  }


  /**
   * Count Type PropiedadCountOutputType
   */

  export type PropiedadCountOutputType = {
    contratos: number
    servicios: number
  }

  export type PropiedadCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contratos?: boolean | PropiedadCountOutputTypeCountContratosArgs
    servicios?: boolean | PropiedadCountOutputTypeCountServiciosArgs
  }

  // Custom InputTypes
  /**
   * PropiedadCountOutputType without action
   */
  export type PropiedadCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PropiedadCountOutputType
     */
    select?: PropiedadCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PropiedadCountOutputType without action
   */
  export type PropiedadCountOutputTypeCountContratosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContratoWhereInput
  }

  /**
   * PropiedadCountOutputType without action
   */
  export type PropiedadCountOutputTypeCountServiciosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServicioWhereInput
  }


  /**
   * Count Type ContratoCountOutputType
   */

  export type ContratoCountOutputType = {
    pagos: number
  }

  export type ContratoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pagos?: boolean | ContratoCountOutputTypeCountPagosArgs
  }

  // Custom InputTypes
  /**
   * ContratoCountOutputType without action
   */
  export type ContratoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContratoCountOutputType
     */
    select?: ContratoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ContratoCountOutputType without action
   */
  export type ContratoCountOutputTypeCountPagosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PagoWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Propietario
   */

  export type AggregatePropietario = {
    _count: PropietarioCountAggregateOutputType | null
    _avg: PropietarioAvgAggregateOutputType | null
    _sum: PropietarioSumAggregateOutputType | null
    _min: PropietarioMinAggregateOutputType | null
    _max: PropietarioMaxAggregateOutputType | null
  }

  export type PropietarioAvgAggregateOutputType = {
    id: number | null
  }

  export type PropietarioSumAggregateOutputType = {
    id: number | null
  }

  export type PropietarioMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    apellido: string | null
    email: string | null
    telefono: string | null
  }

  export type PropietarioMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    apellido: string | null
    email: string | null
    telefono: string | null
  }

  export type PropietarioCountAggregateOutputType = {
    id: number
    nombre: number
    apellido: number
    email: number
    telefono: number
    _all: number
  }


  export type PropietarioAvgAggregateInputType = {
    id?: true
  }

  export type PropietarioSumAggregateInputType = {
    id?: true
  }

  export type PropietarioMinAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    email?: true
    telefono?: true
  }

  export type PropietarioMaxAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    email?: true
    telefono?: true
  }

  export type PropietarioCountAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    email?: true
    telefono?: true
    _all?: true
  }

  export type PropietarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Propietario to aggregate.
     */
    where?: PropietarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Propietarios to fetch.
     */
    orderBy?: PropietarioOrderByWithRelationInput | PropietarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PropietarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Propietarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Propietarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Propietarios
    **/
    _count?: true | PropietarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PropietarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PropietarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PropietarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PropietarioMaxAggregateInputType
  }

  export type GetPropietarioAggregateType<T extends PropietarioAggregateArgs> = {
        [P in keyof T & keyof AggregatePropietario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePropietario[P]>
      : GetScalarType<T[P], AggregatePropietario[P]>
  }




  export type PropietarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PropietarioWhereInput
    orderBy?: PropietarioOrderByWithAggregationInput | PropietarioOrderByWithAggregationInput[]
    by: PropietarioScalarFieldEnum[] | PropietarioScalarFieldEnum
    having?: PropietarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PropietarioCountAggregateInputType | true
    _avg?: PropietarioAvgAggregateInputType
    _sum?: PropietarioSumAggregateInputType
    _min?: PropietarioMinAggregateInputType
    _max?: PropietarioMaxAggregateInputType
  }

  export type PropietarioGroupByOutputType = {
    id: number
    nombre: string
    apellido: string
    email: string
    telefono: string | null
    _count: PropietarioCountAggregateOutputType | null
    _avg: PropietarioAvgAggregateOutputType | null
    _sum: PropietarioSumAggregateOutputType | null
    _min: PropietarioMinAggregateOutputType | null
    _max: PropietarioMaxAggregateOutputType | null
  }

  type GetPropietarioGroupByPayload<T extends PropietarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PropietarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PropietarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PropietarioGroupByOutputType[P]>
            : GetScalarType<T[P], PropietarioGroupByOutputType[P]>
        }
      >
    >


  export type PropietarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    email?: boolean
    telefono?: boolean
    propiedades?: boolean | Propietario$propiedadesArgs<ExtArgs>
    _count?: boolean | PropietarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["propietario"]>

  export type PropietarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    email?: boolean
    telefono?: boolean
  }, ExtArgs["result"]["propietario"]>

  export type PropietarioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    email?: boolean
    telefono?: boolean
  }, ExtArgs["result"]["propietario"]>

  export type PropietarioSelectScalar = {
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    email?: boolean
    telefono?: boolean
  }

  export type PropietarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "apellido" | "email" | "telefono", ExtArgs["result"]["propietario"]>
  export type PropietarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propiedades?: boolean | Propietario$propiedadesArgs<ExtArgs>
    _count?: boolean | PropietarioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PropietarioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PropietarioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PropietarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Propietario"
    objects: {
      propiedades: Prisma.$PropiedadPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      apellido: string
      email: string
      telefono: string | null
    }, ExtArgs["result"]["propietario"]>
    composites: {}
  }

  type PropietarioGetPayload<S extends boolean | null | undefined | PropietarioDefaultArgs> = $Result.GetResult<Prisma.$PropietarioPayload, S>

  type PropietarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PropietarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PropietarioCountAggregateInputType | true
    }

  export interface PropietarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Propietario'], meta: { name: 'Propietario' } }
    /**
     * Find zero or one Propietario that matches the filter.
     * @param {PropietarioFindUniqueArgs} args - Arguments to find a Propietario
     * @example
     * // Get one Propietario
     * const propietario = await prisma.propietario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PropietarioFindUniqueArgs>(args: SelectSubset<T, PropietarioFindUniqueArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Propietario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PropietarioFindUniqueOrThrowArgs} args - Arguments to find a Propietario
     * @example
     * // Get one Propietario
     * const propietario = await prisma.propietario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PropietarioFindUniqueOrThrowArgs>(args: SelectSubset<T, PropietarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Propietario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropietarioFindFirstArgs} args - Arguments to find a Propietario
     * @example
     * // Get one Propietario
     * const propietario = await prisma.propietario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PropietarioFindFirstArgs>(args?: SelectSubset<T, PropietarioFindFirstArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Propietario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropietarioFindFirstOrThrowArgs} args - Arguments to find a Propietario
     * @example
     * // Get one Propietario
     * const propietario = await prisma.propietario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PropietarioFindFirstOrThrowArgs>(args?: SelectSubset<T, PropietarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Propietarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropietarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Propietarios
     * const propietarios = await prisma.propietario.findMany()
     * 
     * // Get first 10 Propietarios
     * const propietarios = await prisma.propietario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const propietarioWithIdOnly = await prisma.propietario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PropietarioFindManyArgs>(args?: SelectSubset<T, PropietarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Propietario.
     * @param {PropietarioCreateArgs} args - Arguments to create a Propietario.
     * @example
     * // Create one Propietario
     * const Propietario = await prisma.propietario.create({
     *   data: {
     *     // ... data to create a Propietario
     *   }
     * })
     * 
     */
    create<T extends PropietarioCreateArgs>(args: SelectSubset<T, PropietarioCreateArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Propietarios.
     * @param {PropietarioCreateManyArgs} args - Arguments to create many Propietarios.
     * @example
     * // Create many Propietarios
     * const propietario = await prisma.propietario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PropietarioCreateManyArgs>(args?: SelectSubset<T, PropietarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Propietarios and returns the data saved in the database.
     * @param {PropietarioCreateManyAndReturnArgs} args - Arguments to create many Propietarios.
     * @example
     * // Create many Propietarios
     * const propietario = await prisma.propietario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Propietarios and only return the `id`
     * const propietarioWithIdOnly = await prisma.propietario.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PropietarioCreateManyAndReturnArgs>(args?: SelectSubset<T, PropietarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Propietario.
     * @param {PropietarioDeleteArgs} args - Arguments to delete one Propietario.
     * @example
     * // Delete one Propietario
     * const Propietario = await prisma.propietario.delete({
     *   where: {
     *     // ... filter to delete one Propietario
     *   }
     * })
     * 
     */
    delete<T extends PropietarioDeleteArgs>(args: SelectSubset<T, PropietarioDeleteArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Propietario.
     * @param {PropietarioUpdateArgs} args - Arguments to update one Propietario.
     * @example
     * // Update one Propietario
     * const propietario = await prisma.propietario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PropietarioUpdateArgs>(args: SelectSubset<T, PropietarioUpdateArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Propietarios.
     * @param {PropietarioDeleteManyArgs} args - Arguments to filter Propietarios to delete.
     * @example
     * // Delete a few Propietarios
     * const { count } = await prisma.propietario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PropietarioDeleteManyArgs>(args?: SelectSubset<T, PropietarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Propietarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropietarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Propietarios
     * const propietario = await prisma.propietario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PropietarioUpdateManyArgs>(args: SelectSubset<T, PropietarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Propietarios and returns the data updated in the database.
     * @param {PropietarioUpdateManyAndReturnArgs} args - Arguments to update many Propietarios.
     * @example
     * // Update many Propietarios
     * const propietario = await prisma.propietario.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Propietarios and only return the `id`
     * const propietarioWithIdOnly = await prisma.propietario.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PropietarioUpdateManyAndReturnArgs>(args: SelectSubset<T, PropietarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Propietario.
     * @param {PropietarioUpsertArgs} args - Arguments to update or create a Propietario.
     * @example
     * // Update or create a Propietario
     * const propietario = await prisma.propietario.upsert({
     *   create: {
     *     // ... data to create a Propietario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Propietario we want to update
     *   }
     * })
     */
    upsert<T extends PropietarioUpsertArgs>(args: SelectSubset<T, PropietarioUpsertArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Propietarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropietarioCountArgs} args - Arguments to filter Propietarios to count.
     * @example
     * // Count the number of Propietarios
     * const count = await prisma.propietario.count({
     *   where: {
     *     // ... the filter for the Propietarios we want to count
     *   }
     * })
    **/
    count<T extends PropietarioCountArgs>(
      args?: Subset<T, PropietarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PropietarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Propietario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropietarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PropietarioAggregateArgs>(args: Subset<T, PropietarioAggregateArgs>): Prisma.PrismaPromise<GetPropietarioAggregateType<T>>

    /**
     * Group by Propietario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropietarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PropietarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PropietarioGroupByArgs['orderBy'] }
        : { orderBy?: PropietarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PropietarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPropietarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Propietario model
   */
  readonly fields: PropietarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Propietario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PropietarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    propiedades<T extends Propietario$propiedadesArgs<ExtArgs> = {}>(args?: Subset<T, Propietario$propiedadesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Propietario model
   */
  interface PropietarioFieldRefs {
    readonly id: FieldRef<"Propietario", 'Int'>
    readonly nombre: FieldRef<"Propietario", 'String'>
    readonly apellido: FieldRef<"Propietario", 'String'>
    readonly email: FieldRef<"Propietario", 'String'>
    readonly telefono: FieldRef<"Propietario", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Propietario findUnique
   */
  export type PropietarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * Filter, which Propietario to fetch.
     */
    where: PropietarioWhereUniqueInput
  }

  /**
   * Propietario findUniqueOrThrow
   */
  export type PropietarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * Filter, which Propietario to fetch.
     */
    where: PropietarioWhereUniqueInput
  }

  /**
   * Propietario findFirst
   */
  export type PropietarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * Filter, which Propietario to fetch.
     */
    where?: PropietarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Propietarios to fetch.
     */
    orderBy?: PropietarioOrderByWithRelationInput | PropietarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Propietarios.
     */
    cursor?: PropietarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Propietarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Propietarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Propietarios.
     */
    distinct?: PropietarioScalarFieldEnum | PropietarioScalarFieldEnum[]
  }

  /**
   * Propietario findFirstOrThrow
   */
  export type PropietarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * Filter, which Propietario to fetch.
     */
    where?: PropietarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Propietarios to fetch.
     */
    orderBy?: PropietarioOrderByWithRelationInput | PropietarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Propietarios.
     */
    cursor?: PropietarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Propietarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Propietarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Propietarios.
     */
    distinct?: PropietarioScalarFieldEnum | PropietarioScalarFieldEnum[]
  }

  /**
   * Propietario findMany
   */
  export type PropietarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * Filter, which Propietarios to fetch.
     */
    where?: PropietarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Propietarios to fetch.
     */
    orderBy?: PropietarioOrderByWithRelationInput | PropietarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Propietarios.
     */
    cursor?: PropietarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Propietarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Propietarios.
     */
    skip?: number
    distinct?: PropietarioScalarFieldEnum | PropietarioScalarFieldEnum[]
  }

  /**
   * Propietario create
   */
  export type PropietarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Propietario.
     */
    data: XOR<PropietarioCreateInput, PropietarioUncheckedCreateInput>
  }

  /**
   * Propietario createMany
   */
  export type PropietarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Propietarios.
     */
    data: PropietarioCreateManyInput | PropietarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Propietario createManyAndReturn
   */
  export type PropietarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * The data used to create many Propietarios.
     */
    data: PropietarioCreateManyInput | PropietarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Propietario update
   */
  export type PropietarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Propietario.
     */
    data: XOR<PropietarioUpdateInput, PropietarioUncheckedUpdateInput>
    /**
     * Choose, which Propietario to update.
     */
    where: PropietarioWhereUniqueInput
  }

  /**
   * Propietario updateMany
   */
  export type PropietarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Propietarios.
     */
    data: XOR<PropietarioUpdateManyMutationInput, PropietarioUncheckedUpdateManyInput>
    /**
     * Filter which Propietarios to update
     */
    where?: PropietarioWhereInput
    /**
     * Limit how many Propietarios to update.
     */
    limit?: number
  }

  /**
   * Propietario updateManyAndReturn
   */
  export type PropietarioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * The data used to update Propietarios.
     */
    data: XOR<PropietarioUpdateManyMutationInput, PropietarioUncheckedUpdateManyInput>
    /**
     * Filter which Propietarios to update
     */
    where?: PropietarioWhereInput
    /**
     * Limit how many Propietarios to update.
     */
    limit?: number
  }

  /**
   * Propietario upsert
   */
  export type PropietarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Propietario to update in case it exists.
     */
    where: PropietarioWhereUniqueInput
    /**
     * In case the Propietario found by the `where` argument doesn't exist, create a new Propietario with this data.
     */
    create: XOR<PropietarioCreateInput, PropietarioUncheckedCreateInput>
    /**
     * In case the Propietario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PropietarioUpdateInput, PropietarioUncheckedUpdateInput>
  }

  /**
   * Propietario delete
   */
  export type PropietarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
    /**
     * Filter which Propietario to delete.
     */
    where: PropietarioWhereUniqueInput
  }

  /**
   * Propietario deleteMany
   */
  export type PropietarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Propietarios to delete
     */
    where?: PropietarioWhereInput
    /**
     * Limit how many Propietarios to delete.
     */
    limit?: number
  }

  /**
   * Propietario.propiedades
   */
  export type Propietario$propiedadesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    where?: PropiedadWhereInput
    orderBy?: PropiedadOrderByWithRelationInput | PropiedadOrderByWithRelationInput[]
    cursor?: PropiedadWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PropiedadScalarFieldEnum | PropiedadScalarFieldEnum[]
  }

  /**
   * Propietario without action
   */
  export type PropietarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propietario
     */
    select?: PropietarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propietario
     */
    omit?: PropietarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropietarioInclude<ExtArgs> | null
  }


  /**
   * Model Inquilino
   */

  export type AggregateInquilino = {
    _count: InquilinoCountAggregateOutputType | null
    _avg: InquilinoAvgAggregateOutputType | null
    _sum: InquilinoSumAggregateOutputType | null
    _min: InquilinoMinAggregateOutputType | null
    _max: InquilinoMaxAggregateOutputType | null
  }

  export type InquilinoAvgAggregateOutputType = {
    id: number | null
  }

  export type InquilinoSumAggregateOutputType = {
    id: number | null
  }

  export type InquilinoMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    apellido: string | null
    email: string | null
    telefono: string | null
  }

  export type InquilinoMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    apellido: string | null
    email: string | null
    telefono: string | null
  }

  export type InquilinoCountAggregateOutputType = {
    id: number
    nombre: number
    apellido: number
    email: number
    telefono: number
    _all: number
  }


  export type InquilinoAvgAggregateInputType = {
    id?: true
  }

  export type InquilinoSumAggregateInputType = {
    id?: true
  }

  export type InquilinoMinAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    email?: true
    telefono?: true
  }

  export type InquilinoMaxAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    email?: true
    telefono?: true
  }

  export type InquilinoCountAggregateInputType = {
    id?: true
    nombre?: true
    apellido?: true
    email?: true
    telefono?: true
    _all?: true
  }

  export type InquilinoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inquilino to aggregate.
     */
    where?: InquilinoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inquilinos to fetch.
     */
    orderBy?: InquilinoOrderByWithRelationInput | InquilinoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InquilinoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inquilinos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inquilinos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Inquilinos
    **/
    _count?: true | InquilinoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InquilinoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InquilinoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InquilinoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InquilinoMaxAggregateInputType
  }

  export type GetInquilinoAggregateType<T extends InquilinoAggregateArgs> = {
        [P in keyof T & keyof AggregateInquilino]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInquilino[P]>
      : GetScalarType<T[P], AggregateInquilino[P]>
  }




  export type InquilinoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InquilinoWhereInput
    orderBy?: InquilinoOrderByWithAggregationInput | InquilinoOrderByWithAggregationInput[]
    by: InquilinoScalarFieldEnum[] | InquilinoScalarFieldEnum
    having?: InquilinoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InquilinoCountAggregateInputType | true
    _avg?: InquilinoAvgAggregateInputType
    _sum?: InquilinoSumAggregateInputType
    _min?: InquilinoMinAggregateInputType
    _max?: InquilinoMaxAggregateInputType
  }

  export type InquilinoGroupByOutputType = {
    id: number
    nombre: string
    apellido: string
    email: string
    telefono: string | null
    _count: InquilinoCountAggregateOutputType | null
    _avg: InquilinoAvgAggregateOutputType | null
    _sum: InquilinoSumAggregateOutputType | null
    _min: InquilinoMinAggregateOutputType | null
    _max: InquilinoMaxAggregateOutputType | null
  }

  type GetInquilinoGroupByPayload<T extends InquilinoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InquilinoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InquilinoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InquilinoGroupByOutputType[P]>
            : GetScalarType<T[P], InquilinoGroupByOutputType[P]>
        }
      >
    >


  export type InquilinoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    email?: boolean
    telefono?: boolean
    contratos?: boolean | Inquilino$contratosArgs<ExtArgs>
    _count?: boolean | InquilinoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["inquilino"]>

  export type InquilinoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    email?: boolean
    telefono?: boolean
  }, ExtArgs["result"]["inquilino"]>

  export type InquilinoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    email?: boolean
    telefono?: boolean
  }, ExtArgs["result"]["inquilino"]>

  export type InquilinoSelectScalar = {
    id?: boolean
    nombre?: boolean
    apellido?: boolean
    email?: boolean
    telefono?: boolean
  }

  export type InquilinoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "apellido" | "email" | "telefono", ExtArgs["result"]["inquilino"]>
  export type InquilinoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contratos?: boolean | Inquilino$contratosArgs<ExtArgs>
    _count?: boolean | InquilinoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InquilinoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type InquilinoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $InquilinoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Inquilino"
    objects: {
      contratos: Prisma.$ContratoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      apellido: string
      email: string
      telefono: string | null
    }, ExtArgs["result"]["inquilino"]>
    composites: {}
  }

  type InquilinoGetPayload<S extends boolean | null | undefined | InquilinoDefaultArgs> = $Result.GetResult<Prisma.$InquilinoPayload, S>

  type InquilinoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InquilinoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InquilinoCountAggregateInputType | true
    }

  export interface InquilinoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Inquilino'], meta: { name: 'Inquilino' } }
    /**
     * Find zero or one Inquilino that matches the filter.
     * @param {InquilinoFindUniqueArgs} args - Arguments to find a Inquilino
     * @example
     * // Get one Inquilino
     * const inquilino = await prisma.inquilino.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InquilinoFindUniqueArgs>(args: SelectSubset<T, InquilinoFindUniqueArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Inquilino that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InquilinoFindUniqueOrThrowArgs} args - Arguments to find a Inquilino
     * @example
     * // Get one Inquilino
     * const inquilino = await prisma.inquilino.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InquilinoFindUniqueOrThrowArgs>(args: SelectSubset<T, InquilinoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inquilino that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquilinoFindFirstArgs} args - Arguments to find a Inquilino
     * @example
     * // Get one Inquilino
     * const inquilino = await prisma.inquilino.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InquilinoFindFirstArgs>(args?: SelectSubset<T, InquilinoFindFirstArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Inquilino that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquilinoFindFirstOrThrowArgs} args - Arguments to find a Inquilino
     * @example
     * // Get one Inquilino
     * const inquilino = await prisma.inquilino.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InquilinoFindFirstOrThrowArgs>(args?: SelectSubset<T, InquilinoFindFirstOrThrowArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Inquilinos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquilinoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Inquilinos
     * const inquilinos = await prisma.inquilino.findMany()
     * 
     * // Get first 10 Inquilinos
     * const inquilinos = await prisma.inquilino.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inquilinoWithIdOnly = await prisma.inquilino.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InquilinoFindManyArgs>(args?: SelectSubset<T, InquilinoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Inquilino.
     * @param {InquilinoCreateArgs} args - Arguments to create a Inquilino.
     * @example
     * // Create one Inquilino
     * const Inquilino = await prisma.inquilino.create({
     *   data: {
     *     // ... data to create a Inquilino
     *   }
     * })
     * 
     */
    create<T extends InquilinoCreateArgs>(args: SelectSubset<T, InquilinoCreateArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Inquilinos.
     * @param {InquilinoCreateManyArgs} args - Arguments to create many Inquilinos.
     * @example
     * // Create many Inquilinos
     * const inquilino = await prisma.inquilino.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InquilinoCreateManyArgs>(args?: SelectSubset<T, InquilinoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Inquilinos and returns the data saved in the database.
     * @param {InquilinoCreateManyAndReturnArgs} args - Arguments to create many Inquilinos.
     * @example
     * // Create many Inquilinos
     * const inquilino = await prisma.inquilino.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Inquilinos and only return the `id`
     * const inquilinoWithIdOnly = await prisma.inquilino.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InquilinoCreateManyAndReturnArgs>(args?: SelectSubset<T, InquilinoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Inquilino.
     * @param {InquilinoDeleteArgs} args - Arguments to delete one Inquilino.
     * @example
     * // Delete one Inquilino
     * const Inquilino = await prisma.inquilino.delete({
     *   where: {
     *     // ... filter to delete one Inquilino
     *   }
     * })
     * 
     */
    delete<T extends InquilinoDeleteArgs>(args: SelectSubset<T, InquilinoDeleteArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Inquilino.
     * @param {InquilinoUpdateArgs} args - Arguments to update one Inquilino.
     * @example
     * // Update one Inquilino
     * const inquilino = await prisma.inquilino.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InquilinoUpdateArgs>(args: SelectSubset<T, InquilinoUpdateArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Inquilinos.
     * @param {InquilinoDeleteManyArgs} args - Arguments to filter Inquilinos to delete.
     * @example
     * // Delete a few Inquilinos
     * const { count } = await prisma.inquilino.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InquilinoDeleteManyArgs>(args?: SelectSubset<T, InquilinoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inquilinos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquilinoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Inquilinos
     * const inquilino = await prisma.inquilino.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InquilinoUpdateManyArgs>(args: SelectSubset<T, InquilinoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Inquilinos and returns the data updated in the database.
     * @param {InquilinoUpdateManyAndReturnArgs} args - Arguments to update many Inquilinos.
     * @example
     * // Update many Inquilinos
     * const inquilino = await prisma.inquilino.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Inquilinos and only return the `id`
     * const inquilinoWithIdOnly = await prisma.inquilino.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InquilinoUpdateManyAndReturnArgs>(args: SelectSubset<T, InquilinoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Inquilino.
     * @param {InquilinoUpsertArgs} args - Arguments to update or create a Inquilino.
     * @example
     * // Update or create a Inquilino
     * const inquilino = await prisma.inquilino.upsert({
     *   create: {
     *     // ... data to create a Inquilino
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Inquilino we want to update
     *   }
     * })
     */
    upsert<T extends InquilinoUpsertArgs>(args: SelectSubset<T, InquilinoUpsertArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Inquilinos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquilinoCountArgs} args - Arguments to filter Inquilinos to count.
     * @example
     * // Count the number of Inquilinos
     * const count = await prisma.inquilino.count({
     *   where: {
     *     // ... the filter for the Inquilinos we want to count
     *   }
     * })
    **/
    count<T extends InquilinoCountArgs>(
      args?: Subset<T, InquilinoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InquilinoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Inquilino.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquilinoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InquilinoAggregateArgs>(args: Subset<T, InquilinoAggregateArgs>): Prisma.PrismaPromise<GetInquilinoAggregateType<T>>

    /**
     * Group by Inquilino.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InquilinoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InquilinoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InquilinoGroupByArgs['orderBy'] }
        : { orderBy?: InquilinoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InquilinoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInquilinoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Inquilino model
   */
  readonly fields: InquilinoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Inquilino.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InquilinoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contratos<T extends Inquilino$contratosArgs<ExtArgs> = {}>(args?: Subset<T, Inquilino$contratosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Inquilino model
   */
  interface InquilinoFieldRefs {
    readonly id: FieldRef<"Inquilino", 'Int'>
    readonly nombre: FieldRef<"Inquilino", 'String'>
    readonly apellido: FieldRef<"Inquilino", 'String'>
    readonly email: FieldRef<"Inquilino", 'String'>
    readonly telefono: FieldRef<"Inquilino", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Inquilino findUnique
   */
  export type InquilinoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * Filter, which Inquilino to fetch.
     */
    where: InquilinoWhereUniqueInput
  }

  /**
   * Inquilino findUniqueOrThrow
   */
  export type InquilinoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * Filter, which Inquilino to fetch.
     */
    where: InquilinoWhereUniqueInput
  }

  /**
   * Inquilino findFirst
   */
  export type InquilinoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * Filter, which Inquilino to fetch.
     */
    where?: InquilinoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inquilinos to fetch.
     */
    orderBy?: InquilinoOrderByWithRelationInput | InquilinoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inquilinos.
     */
    cursor?: InquilinoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inquilinos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inquilinos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inquilinos.
     */
    distinct?: InquilinoScalarFieldEnum | InquilinoScalarFieldEnum[]
  }

  /**
   * Inquilino findFirstOrThrow
   */
  export type InquilinoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * Filter, which Inquilino to fetch.
     */
    where?: InquilinoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inquilinos to fetch.
     */
    orderBy?: InquilinoOrderByWithRelationInput | InquilinoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Inquilinos.
     */
    cursor?: InquilinoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inquilinos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inquilinos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Inquilinos.
     */
    distinct?: InquilinoScalarFieldEnum | InquilinoScalarFieldEnum[]
  }

  /**
   * Inquilino findMany
   */
  export type InquilinoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * Filter, which Inquilinos to fetch.
     */
    where?: InquilinoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Inquilinos to fetch.
     */
    orderBy?: InquilinoOrderByWithRelationInput | InquilinoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Inquilinos.
     */
    cursor?: InquilinoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Inquilinos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Inquilinos.
     */
    skip?: number
    distinct?: InquilinoScalarFieldEnum | InquilinoScalarFieldEnum[]
  }

  /**
   * Inquilino create
   */
  export type InquilinoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * The data needed to create a Inquilino.
     */
    data: XOR<InquilinoCreateInput, InquilinoUncheckedCreateInput>
  }

  /**
   * Inquilino createMany
   */
  export type InquilinoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Inquilinos.
     */
    data: InquilinoCreateManyInput | InquilinoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Inquilino createManyAndReturn
   */
  export type InquilinoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * The data used to create many Inquilinos.
     */
    data: InquilinoCreateManyInput | InquilinoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Inquilino update
   */
  export type InquilinoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * The data needed to update a Inquilino.
     */
    data: XOR<InquilinoUpdateInput, InquilinoUncheckedUpdateInput>
    /**
     * Choose, which Inquilino to update.
     */
    where: InquilinoWhereUniqueInput
  }

  /**
   * Inquilino updateMany
   */
  export type InquilinoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Inquilinos.
     */
    data: XOR<InquilinoUpdateManyMutationInput, InquilinoUncheckedUpdateManyInput>
    /**
     * Filter which Inquilinos to update
     */
    where?: InquilinoWhereInput
    /**
     * Limit how many Inquilinos to update.
     */
    limit?: number
  }

  /**
   * Inquilino updateManyAndReturn
   */
  export type InquilinoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * The data used to update Inquilinos.
     */
    data: XOR<InquilinoUpdateManyMutationInput, InquilinoUncheckedUpdateManyInput>
    /**
     * Filter which Inquilinos to update
     */
    where?: InquilinoWhereInput
    /**
     * Limit how many Inquilinos to update.
     */
    limit?: number
  }

  /**
   * Inquilino upsert
   */
  export type InquilinoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * The filter to search for the Inquilino to update in case it exists.
     */
    where: InquilinoWhereUniqueInput
    /**
     * In case the Inquilino found by the `where` argument doesn't exist, create a new Inquilino with this data.
     */
    create: XOR<InquilinoCreateInput, InquilinoUncheckedCreateInput>
    /**
     * In case the Inquilino was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InquilinoUpdateInput, InquilinoUncheckedUpdateInput>
  }

  /**
   * Inquilino delete
   */
  export type InquilinoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
    /**
     * Filter which Inquilino to delete.
     */
    where: InquilinoWhereUniqueInput
  }

  /**
   * Inquilino deleteMany
   */
  export type InquilinoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Inquilinos to delete
     */
    where?: InquilinoWhereInput
    /**
     * Limit how many Inquilinos to delete.
     */
    limit?: number
  }

  /**
   * Inquilino.contratos
   */
  export type Inquilino$contratosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    where?: ContratoWhereInput
    orderBy?: ContratoOrderByWithRelationInput | ContratoOrderByWithRelationInput[]
    cursor?: ContratoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ContratoScalarFieldEnum | ContratoScalarFieldEnum[]
  }

  /**
   * Inquilino without action
   */
  export type InquilinoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Inquilino
     */
    select?: InquilinoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Inquilino
     */
    omit?: InquilinoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InquilinoInclude<ExtArgs> | null
  }


  /**
   * Model Propiedad
   */

  export type AggregatePropiedad = {
    _count: PropiedadCountAggregateOutputType | null
    _avg: PropiedadAvgAggregateOutputType | null
    _sum: PropiedadSumAggregateOutputType | null
    _min: PropiedadMinAggregateOutputType | null
    _max: PropiedadMaxAggregateOutputType | null
  }

  export type PropiedadAvgAggregateOutputType = {
    id: number | null
    propietarioId: number | null
  }

  export type PropiedadSumAggregateOutputType = {
    id: number | null
    propietarioId: number | null
  }

  export type PropiedadMinAggregateOutputType = {
    id: number | null
    direccion: string | null
    ciudad: string | null
    propietarioId: number | null
  }

  export type PropiedadMaxAggregateOutputType = {
    id: number | null
    direccion: string | null
    ciudad: string | null
    propietarioId: number | null
  }

  export type PropiedadCountAggregateOutputType = {
    id: number
    direccion: number
    ciudad: number
    propietarioId: number
    _all: number
  }


  export type PropiedadAvgAggregateInputType = {
    id?: true
    propietarioId?: true
  }

  export type PropiedadSumAggregateInputType = {
    id?: true
    propietarioId?: true
  }

  export type PropiedadMinAggregateInputType = {
    id?: true
    direccion?: true
    ciudad?: true
    propietarioId?: true
  }

  export type PropiedadMaxAggregateInputType = {
    id?: true
    direccion?: true
    ciudad?: true
    propietarioId?: true
  }

  export type PropiedadCountAggregateInputType = {
    id?: true
    direccion?: true
    ciudad?: true
    propietarioId?: true
    _all?: true
  }

  export type PropiedadAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Propiedad to aggregate.
     */
    where?: PropiedadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Propiedads to fetch.
     */
    orderBy?: PropiedadOrderByWithRelationInput | PropiedadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PropiedadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Propiedads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Propiedads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Propiedads
    **/
    _count?: true | PropiedadCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PropiedadAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PropiedadSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PropiedadMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PropiedadMaxAggregateInputType
  }

  export type GetPropiedadAggregateType<T extends PropiedadAggregateArgs> = {
        [P in keyof T & keyof AggregatePropiedad]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePropiedad[P]>
      : GetScalarType<T[P], AggregatePropiedad[P]>
  }




  export type PropiedadGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PropiedadWhereInput
    orderBy?: PropiedadOrderByWithAggregationInput | PropiedadOrderByWithAggregationInput[]
    by: PropiedadScalarFieldEnum[] | PropiedadScalarFieldEnum
    having?: PropiedadScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PropiedadCountAggregateInputType | true
    _avg?: PropiedadAvgAggregateInputType
    _sum?: PropiedadSumAggregateInputType
    _min?: PropiedadMinAggregateInputType
    _max?: PropiedadMaxAggregateInputType
  }

  export type PropiedadGroupByOutputType = {
    id: number
    direccion: string
    ciudad: string
    propietarioId: number
    _count: PropiedadCountAggregateOutputType | null
    _avg: PropiedadAvgAggregateOutputType | null
    _sum: PropiedadSumAggregateOutputType | null
    _min: PropiedadMinAggregateOutputType | null
    _max: PropiedadMaxAggregateOutputType | null
  }

  type GetPropiedadGroupByPayload<T extends PropiedadGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PropiedadGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PropiedadGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PropiedadGroupByOutputType[P]>
            : GetScalarType<T[P], PropiedadGroupByOutputType[P]>
        }
      >
    >


  export type PropiedadSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    direccion?: boolean
    ciudad?: boolean
    propietarioId?: boolean
    propietario?: boolean | PropietarioDefaultArgs<ExtArgs>
    contratos?: boolean | Propiedad$contratosArgs<ExtArgs>
    servicios?: boolean | Propiedad$serviciosArgs<ExtArgs>
    _count?: boolean | PropiedadCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["propiedad"]>

  export type PropiedadSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    direccion?: boolean
    ciudad?: boolean
    propietarioId?: boolean
    propietario?: boolean | PropietarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["propiedad"]>

  export type PropiedadSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    direccion?: boolean
    ciudad?: boolean
    propietarioId?: boolean
    propietario?: boolean | PropietarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["propiedad"]>

  export type PropiedadSelectScalar = {
    id?: boolean
    direccion?: boolean
    ciudad?: boolean
    propietarioId?: boolean
  }

  export type PropiedadOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "direccion" | "ciudad" | "propietarioId", ExtArgs["result"]["propiedad"]>
  export type PropiedadInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propietario?: boolean | PropietarioDefaultArgs<ExtArgs>
    contratos?: boolean | Propiedad$contratosArgs<ExtArgs>
    servicios?: boolean | Propiedad$serviciosArgs<ExtArgs>
    _count?: boolean | PropiedadCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PropiedadIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propietario?: boolean | PropietarioDefaultArgs<ExtArgs>
  }
  export type PropiedadIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propietario?: boolean | PropietarioDefaultArgs<ExtArgs>
  }

  export type $PropiedadPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Propiedad"
    objects: {
      propietario: Prisma.$PropietarioPayload<ExtArgs>
      contratos: Prisma.$ContratoPayload<ExtArgs>[]
      servicios: Prisma.$ServicioPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      direccion: string
      ciudad: string
      propietarioId: number
    }, ExtArgs["result"]["propiedad"]>
    composites: {}
  }

  type PropiedadGetPayload<S extends boolean | null | undefined | PropiedadDefaultArgs> = $Result.GetResult<Prisma.$PropiedadPayload, S>

  type PropiedadCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PropiedadFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PropiedadCountAggregateInputType | true
    }

  export interface PropiedadDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Propiedad'], meta: { name: 'Propiedad' } }
    /**
     * Find zero or one Propiedad that matches the filter.
     * @param {PropiedadFindUniqueArgs} args - Arguments to find a Propiedad
     * @example
     * // Get one Propiedad
     * const propiedad = await prisma.propiedad.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PropiedadFindUniqueArgs>(args: SelectSubset<T, PropiedadFindUniqueArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Propiedad that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PropiedadFindUniqueOrThrowArgs} args - Arguments to find a Propiedad
     * @example
     * // Get one Propiedad
     * const propiedad = await prisma.propiedad.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PropiedadFindUniqueOrThrowArgs>(args: SelectSubset<T, PropiedadFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Propiedad that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropiedadFindFirstArgs} args - Arguments to find a Propiedad
     * @example
     * // Get one Propiedad
     * const propiedad = await prisma.propiedad.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PropiedadFindFirstArgs>(args?: SelectSubset<T, PropiedadFindFirstArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Propiedad that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropiedadFindFirstOrThrowArgs} args - Arguments to find a Propiedad
     * @example
     * // Get one Propiedad
     * const propiedad = await prisma.propiedad.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PropiedadFindFirstOrThrowArgs>(args?: SelectSubset<T, PropiedadFindFirstOrThrowArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Propiedads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropiedadFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Propiedads
     * const propiedads = await prisma.propiedad.findMany()
     * 
     * // Get first 10 Propiedads
     * const propiedads = await prisma.propiedad.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const propiedadWithIdOnly = await prisma.propiedad.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PropiedadFindManyArgs>(args?: SelectSubset<T, PropiedadFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Propiedad.
     * @param {PropiedadCreateArgs} args - Arguments to create a Propiedad.
     * @example
     * // Create one Propiedad
     * const Propiedad = await prisma.propiedad.create({
     *   data: {
     *     // ... data to create a Propiedad
     *   }
     * })
     * 
     */
    create<T extends PropiedadCreateArgs>(args: SelectSubset<T, PropiedadCreateArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Propiedads.
     * @param {PropiedadCreateManyArgs} args - Arguments to create many Propiedads.
     * @example
     * // Create many Propiedads
     * const propiedad = await prisma.propiedad.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PropiedadCreateManyArgs>(args?: SelectSubset<T, PropiedadCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Propiedads and returns the data saved in the database.
     * @param {PropiedadCreateManyAndReturnArgs} args - Arguments to create many Propiedads.
     * @example
     * // Create many Propiedads
     * const propiedad = await prisma.propiedad.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Propiedads and only return the `id`
     * const propiedadWithIdOnly = await prisma.propiedad.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PropiedadCreateManyAndReturnArgs>(args?: SelectSubset<T, PropiedadCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Propiedad.
     * @param {PropiedadDeleteArgs} args - Arguments to delete one Propiedad.
     * @example
     * // Delete one Propiedad
     * const Propiedad = await prisma.propiedad.delete({
     *   where: {
     *     // ... filter to delete one Propiedad
     *   }
     * })
     * 
     */
    delete<T extends PropiedadDeleteArgs>(args: SelectSubset<T, PropiedadDeleteArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Propiedad.
     * @param {PropiedadUpdateArgs} args - Arguments to update one Propiedad.
     * @example
     * // Update one Propiedad
     * const propiedad = await prisma.propiedad.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PropiedadUpdateArgs>(args: SelectSubset<T, PropiedadUpdateArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Propiedads.
     * @param {PropiedadDeleteManyArgs} args - Arguments to filter Propiedads to delete.
     * @example
     * // Delete a few Propiedads
     * const { count } = await prisma.propiedad.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PropiedadDeleteManyArgs>(args?: SelectSubset<T, PropiedadDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Propiedads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropiedadUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Propiedads
     * const propiedad = await prisma.propiedad.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PropiedadUpdateManyArgs>(args: SelectSubset<T, PropiedadUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Propiedads and returns the data updated in the database.
     * @param {PropiedadUpdateManyAndReturnArgs} args - Arguments to update many Propiedads.
     * @example
     * // Update many Propiedads
     * const propiedad = await prisma.propiedad.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Propiedads and only return the `id`
     * const propiedadWithIdOnly = await prisma.propiedad.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PropiedadUpdateManyAndReturnArgs>(args: SelectSubset<T, PropiedadUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Propiedad.
     * @param {PropiedadUpsertArgs} args - Arguments to update or create a Propiedad.
     * @example
     * // Update or create a Propiedad
     * const propiedad = await prisma.propiedad.upsert({
     *   create: {
     *     // ... data to create a Propiedad
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Propiedad we want to update
     *   }
     * })
     */
    upsert<T extends PropiedadUpsertArgs>(args: SelectSubset<T, PropiedadUpsertArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Propiedads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropiedadCountArgs} args - Arguments to filter Propiedads to count.
     * @example
     * // Count the number of Propiedads
     * const count = await prisma.propiedad.count({
     *   where: {
     *     // ... the filter for the Propiedads we want to count
     *   }
     * })
    **/
    count<T extends PropiedadCountArgs>(
      args?: Subset<T, PropiedadCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PropiedadCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Propiedad.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropiedadAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PropiedadAggregateArgs>(args: Subset<T, PropiedadAggregateArgs>): Prisma.PrismaPromise<GetPropiedadAggregateType<T>>

    /**
     * Group by Propiedad.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PropiedadGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PropiedadGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PropiedadGroupByArgs['orderBy'] }
        : { orderBy?: PropiedadGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PropiedadGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPropiedadGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Propiedad model
   */
  readonly fields: PropiedadFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Propiedad.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PropiedadClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    propietario<T extends PropietarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PropietarioDefaultArgs<ExtArgs>>): Prisma__PropietarioClient<$Result.GetResult<Prisma.$PropietarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    contratos<T extends Propiedad$contratosArgs<ExtArgs> = {}>(args?: Subset<T, Propiedad$contratosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    servicios<T extends Propiedad$serviciosArgs<ExtArgs> = {}>(args?: Subset<T, Propiedad$serviciosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Propiedad model
   */
  interface PropiedadFieldRefs {
    readonly id: FieldRef<"Propiedad", 'Int'>
    readonly direccion: FieldRef<"Propiedad", 'String'>
    readonly ciudad: FieldRef<"Propiedad", 'String'>
    readonly propietarioId: FieldRef<"Propiedad", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Propiedad findUnique
   */
  export type PropiedadFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * Filter, which Propiedad to fetch.
     */
    where: PropiedadWhereUniqueInput
  }

  /**
   * Propiedad findUniqueOrThrow
   */
  export type PropiedadFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * Filter, which Propiedad to fetch.
     */
    where: PropiedadWhereUniqueInput
  }

  /**
   * Propiedad findFirst
   */
  export type PropiedadFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * Filter, which Propiedad to fetch.
     */
    where?: PropiedadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Propiedads to fetch.
     */
    orderBy?: PropiedadOrderByWithRelationInput | PropiedadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Propiedads.
     */
    cursor?: PropiedadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Propiedads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Propiedads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Propiedads.
     */
    distinct?: PropiedadScalarFieldEnum | PropiedadScalarFieldEnum[]
  }

  /**
   * Propiedad findFirstOrThrow
   */
  export type PropiedadFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * Filter, which Propiedad to fetch.
     */
    where?: PropiedadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Propiedads to fetch.
     */
    orderBy?: PropiedadOrderByWithRelationInput | PropiedadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Propiedads.
     */
    cursor?: PropiedadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Propiedads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Propiedads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Propiedads.
     */
    distinct?: PropiedadScalarFieldEnum | PropiedadScalarFieldEnum[]
  }

  /**
   * Propiedad findMany
   */
  export type PropiedadFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * Filter, which Propiedads to fetch.
     */
    where?: PropiedadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Propiedads to fetch.
     */
    orderBy?: PropiedadOrderByWithRelationInput | PropiedadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Propiedads.
     */
    cursor?: PropiedadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Propiedads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Propiedads.
     */
    skip?: number
    distinct?: PropiedadScalarFieldEnum | PropiedadScalarFieldEnum[]
  }

  /**
   * Propiedad create
   */
  export type PropiedadCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * The data needed to create a Propiedad.
     */
    data: XOR<PropiedadCreateInput, PropiedadUncheckedCreateInput>
  }

  /**
   * Propiedad createMany
   */
  export type PropiedadCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Propiedads.
     */
    data: PropiedadCreateManyInput | PropiedadCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Propiedad createManyAndReturn
   */
  export type PropiedadCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * The data used to create many Propiedads.
     */
    data: PropiedadCreateManyInput | PropiedadCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Propiedad update
   */
  export type PropiedadUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * The data needed to update a Propiedad.
     */
    data: XOR<PropiedadUpdateInput, PropiedadUncheckedUpdateInput>
    /**
     * Choose, which Propiedad to update.
     */
    where: PropiedadWhereUniqueInput
  }

  /**
   * Propiedad updateMany
   */
  export type PropiedadUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Propiedads.
     */
    data: XOR<PropiedadUpdateManyMutationInput, PropiedadUncheckedUpdateManyInput>
    /**
     * Filter which Propiedads to update
     */
    where?: PropiedadWhereInput
    /**
     * Limit how many Propiedads to update.
     */
    limit?: number
  }

  /**
   * Propiedad updateManyAndReturn
   */
  export type PropiedadUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * The data used to update Propiedads.
     */
    data: XOR<PropiedadUpdateManyMutationInput, PropiedadUncheckedUpdateManyInput>
    /**
     * Filter which Propiedads to update
     */
    where?: PropiedadWhereInput
    /**
     * Limit how many Propiedads to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Propiedad upsert
   */
  export type PropiedadUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * The filter to search for the Propiedad to update in case it exists.
     */
    where: PropiedadWhereUniqueInput
    /**
     * In case the Propiedad found by the `where` argument doesn't exist, create a new Propiedad with this data.
     */
    create: XOR<PropiedadCreateInput, PropiedadUncheckedCreateInput>
    /**
     * In case the Propiedad was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PropiedadUpdateInput, PropiedadUncheckedUpdateInput>
  }

  /**
   * Propiedad delete
   */
  export type PropiedadDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
    /**
     * Filter which Propiedad to delete.
     */
    where: PropiedadWhereUniqueInput
  }

  /**
   * Propiedad deleteMany
   */
  export type PropiedadDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Propiedads to delete
     */
    where?: PropiedadWhereInput
    /**
     * Limit how many Propiedads to delete.
     */
    limit?: number
  }

  /**
   * Propiedad.contratos
   */
  export type Propiedad$contratosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    where?: ContratoWhereInput
    orderBy?: ContratoOrderByWithRelationInput | ContratoOrderByWithRelationInput[]
    cursor?: ContratoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ContratoScalarFieldEnum | ContratoScalarFieldEnum[]
  }

  /**
   * Propiedad.servicios
   */
  export type Propiedad$serviciosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    where?: ServicioWhereInput
    orderBy?: ServicioOrderByWithRelationInput | ServicioOrderByWithRelationInput[]
    cursor?: ServicioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ServicioScalarFieldEnum | ServicioScalarFieldEnum[]
  }

  /**
   * Propiedad without action
   */
  export type PropiedadDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Propiedad
     */
    select?: PropiedadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Propiedad
     */
    omit?: PropiedadOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PropiedadInclude<ExtArgs> | null
  }


  /**
   * Model Contrato
   */

  export type AggregateContrato = {
    _count: ContratoCountAggregateOutputType | null
    _avg: ContratoAvgAggregateOutputType | null
    _sum: ContratoSumAggregateOutputType | null
    _min: ContratoMinAggregateOutputType | null
    _max: ContratoMaxAggregateOutputType | null
  }

  export type ContratoAvgAggregateOutputType = {
    id: number | null
    propiedadId: number | null
    inquilinoId: number | null
  }

  export type ContratoSumAggregateOutputType = {
    id: number | null
    propiedadId: number | null
    inquilinoId: number | null
  }

  export type ContratoMinAggregateOutputType = {
    id: number | null
    fechaInicio: Date | null
    fechaFin: Date | null
    propiedadId: number | null
    inquilinoId: number | null
  }

  export type ContratoMaxAggregateOutputType = {
    id: number | null
    fechaInicio: Date | null
    fechaFin: Date | null
    propiedadId: number | null
    inquilinoId: number | null
  }

  export type ContratoCountAggregateOutputType = {
    id: number
    fechaInicio: number
    fechaFin: number
    propiedadId: number
    inquilinoId: number
    _all: number
  }


  export type ContratoAvgAggregateInputType = {
    id?: true
    propiedadId?: true
    inquilinoId?: true
  }

  export type ContratoSumAggregateInputType = {
    id?: true
    propiedadId?: true
    inquilinoId?: true
  }

  export type ContratoMinAggregateInputType = {
    id?: true
    fechaInicio?: true
    fechaFin?: true
    propiedadId?: true
    inquilinoId?: true
  }

  export type ContratoMaxAggregateInputType = {
    id?: true
    fechaInicio?: true
    fechaFin?: true
    propiedadId?: true
    inquilinoId?: true
  }

  export type ContratoCountAggregateInputType = {
    id?: true
    fechaInicio?: true
    fechaFin?: true
    propiedadId?: true
    inquilinoId?: true
    _all?: true
  }

  export type ContratoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contrato to aggregate.
     */
    where?: ContratoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contratoes to fetch.
     */
    orderBy?: ContratoOrderByWithRelationInput | ContratoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContratoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contratoes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contratoes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Contratoes
    **/
    _count?: true | ContratoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ContratoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ContratoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContratoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContratoMaxAggregateInputType
  }

  export type GetContratoAggregateType<T extends ContratoAggregateArgs> = {
        [P in keyof T & keyof AggregateContrato]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContrato[P]>
      : GetScalarType<T[P], AggregateContrato[P]>
  }




  export type ContratoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContratoWhereInput
    orderBy?: ContratoOrderByWithAggregationInput | ContratoOrderByWithAggregationInput[]
    by: ContratoScalarFieldEnum[] | ContratoScalarFieldEnum
    having?: ContratoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContratoCountAggregateInputType | true
    _avg?: ContratoAvgAggregateInputType
    _sum?: ContratoSumAggregateInputType
    _min?: ContratoMinAggregateInputType
    _max?: ContratoMaxAggregateInputType
  }

  export type ContratoGroupByOutputType = {
    id: number
    fechaInicio: Date
    fechaFin: Date
    propiedadId: number
    inquilinoId: number
    _count: ContratoCountAggregateOutputType | null
    _avg: ContratoAvgAggregateOutputType | null
    _sum: ContratoSumAggregateOutputType | null
    _min: ContratoMinAggregateOutputType | null
    _max: ContratoMaxAggregateOutputType | null
  }

  type GetContratoGroupByPayload<T extends ContratoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContratoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContratoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContratoGroupByOutputType[P]>
            : GetScalarType<T[P], ContratoGroupByOutputType[P]>
        }
      >
    >


  export type ContratoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fechaInicio?: boolean
    fechaFin?: boolean
    propiedadId?: boolean
    inquilinoId?: boolean
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
    inquilino?: boolean | InquilinoDefaultArgs<ExtArgs>
    pagos?: boolean | Contrato$pagosArgs<ExtArgs>
    _count?: boolean | ContratoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contrato"]>

  export type ContratoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fechaInicio?: boolean
    fechaFin?: boolean
    propiedadId?: boolean
    inquilinoId?: boolean
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
    inquilino?: boolean | InquilinoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contrato"]>

  export type ContratoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fechaInicio?: boolean
    fechaFin?: boolean
    propiedadId?: boolean
    inquilinoId?: boolean
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
    inquilino?: boolean | InquilinoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contrato"]>

  export type ContratoSelectScalar = {
    id?: boolean
    fechaInicio?: boolean
    fechaFin?: boolean
    propiedadId?: boolean
    inquilinoId?: boolean
  }

  export type ContratoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fechaInicio" | "fechaFin" | "propiedadId" | "inquilinoId", ExtArgs["result"]["contrato"]>
  export type ContratoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
    inquilino?: boolean | InquilinoDefaultArgs<ExtArgs>
    pagos?: boolean | Contrato$pagosArgs<ExtArgs>
    _count?: boolean | ContratoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ContratoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
    inquilino?: boolean | InquilinoDefaultArgs<ExtArgs>
  }
  export type ContratoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
    inquilino?: boolean | InquilinoDefaultArgs<ExtArgs>
  }

  export type $ContratoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Contrato"
    objects: {
      propiedad: Prisma.$PropiedadPayload<ExtArgs>
      inquilino: Prisma.$InquilinoPayload<ExtArgs>
      pagos: Prisma.$PagoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      fechaInicio: Date
      fechaFin: Date
      propiedadId: number
      inquilinoId: number
    }, ExtArgs["result"]["contrato"]>
    composites: {}
  }

  type ContratoGetPayload<S extends boolean | null | undefined | ContratoDefaultArgs> = $Result.GetResult<Prisma.$ContratoPayload, S>

  type ContratoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ContratoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ContratoCountAggregateInputType | true
    }

  export interface ContratoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Contrato'], meta: { name: 'Contrato' } }
    /**
     * Find zero or one Contrato that matches the filter.
     * @param {ContratoFindUniqueArgs} args - Arguments to find a Contrato
     * @example
     * // Get one Contrato
     * const contrato = await prisma.contrato.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContratoFindUniqueArgs>(args: SelectSubset<T, ContratoFindUniqueArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Contrato that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContratoFindUniqueOrThrowArgs} args - Arguments to find a Contrato
     * @example
     * // Get one Contrato
     * const contrato = await prisma.contrato.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContratoFindUniqueOrThrowArgs>(args: SelectSubset<T, ContratoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Contrato that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContratoFindFirstArgs} args - Arguments to find a Contrato
     * @example
     * // Get one Contrato
     * const contrato = await prisma.contrato.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContratoFindFirstArgs>(args?: SelectSubset<T, ContratoFindFirstArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Contrato that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContratoFindFirstOrThrowArgs} args - Arguments to find a Contrato
     * @example
     * // Get one Contrato
     * const contrato = await prisma.contrato.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContratoFindFirstOrThrowArgs>(args?: SelectSubset<T, ContratoFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Contratoes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContratoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Contratoes
     * const contratoes = await prisma.contrato.findMany()
     * 
     * // Get first 10 Contratoes
     * const contratoes = await prisma.contrato.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contratoWithIdOnly = await prisma.contrato.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContratoFindManyArgs>(args?: SelectSubset<T, ContratoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Contrato.
     * @param {ContratoCreateArgs} args - Arguments to create a Contrato.
     * @example
     * // Create one Contrato
     * const Contrato = await prisma.contrato.create({
     *   data: {
     *     // ... data to create a Contrato
     *   }
     * })
     * 
     */
    create<T extends ContratoCreateArgs>(args: SelectSubset<T, ContratoCreateArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Contratoes.
     * @param {ContratoCreateManyArgs} args - Arguments to create many Contratoes.
     * @example
     * // Create many Contratoes
     * const contrato = await prisma.contrato.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContratoCreateManyArgs>(args?: SelectSubset<T, ContratoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Contratoes and returns the data saved in the database.
     * @param {ContratoCreateManyAndReturnArgs} args - Arguments to create many Contratoes.
     * @example
     * // Create many Contratoes
     * const contrato = await prisma.contrato.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Contratoes and only return the `id`
     * const contratoWithIdOnly = await prisma.contrato.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ContratoCreateManyAndReturnArgs>(args?: SelectSubset<T, ContratoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Contrato.
     * @param {ContratoDeleteArgs} args - Arguments to delete one Contrato.
     * @example
     * // Delete one Contrato
     * const Contrato = await prisma.contrato.delete({
     *   where: {
     *     // ... filter to delete one Contrato
     *   }
     * })
     * 
     */
    delete<T extends ContratoDeleteArgs>(args: SelectSubset<T, ContratoDeleteArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Contrato.
     * @param {ContratoUpdateArgs} args - Arguments to update one Contrato.
     * @example
     * // Update one Contrato
     * const contrato = await prisma.contrato.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContratoUpdateArgs>(args: SelectSubset<T, ContratoUpdateArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Contratoes.
     * @param {ContratoDeleteManyArgs} args - Arguments to filter Contratoes to delete.
     * @example
     * // Delete a few Contratoes
     * const { count } = await prisma.contrato.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContratoDeleteManyArgs>(args?: SelectSubset<T, ContratoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contratoes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContratoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Contratoes
     * const contrato = await prisma.contrato.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContratoUpdateManyArgs>(args: SelectSubset<T, ContratoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contratoes and returns the data updated in the database.
     * @param {ContratoUpdateManyAndReturnArgs} args - Arguments to update many Contratoes.
     * @example
     * // Update many Contratoes
     * const contrato = await prisma.contrato.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Contratoes and only return the `id`
     * const contratoWithIdOnly = await prisma.contrato.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ContratoUpdateManyAndReturnArgs>(args: SelectSubset<T, ContratoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Contrato.
     * @param {ContratoUpsertArgs} args - Arguments to update or create a Contrato.
     * @example
     * // Update or create a Contrato
     * const contrato = await prisma.contrato.upsert({
     *   create: {
     *     // ... data to create a Contrato
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Contrato we want to update
     *   }
     * })
     */
    upsert<T extends ContratoUpsertArgs>(args: SelectSubset<T, ContratoUpsertArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Contratoes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContratoCountArgs} args - Arguments to filter Contratoes to count.
     * @example
     * // Count the number of Contratoes
     * const count = await prisma.contrato.count({
     *   where: {
     *     // ... the filter for the Contratoes we want to count
     *   }
     * })
    **/
    count<T extends ContratoCountArgs>(
      args?: Subset<T, ContratoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContratoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Contrato.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContratoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ContratoAggregateArgs>(args: Subset<T, ContratoAggregateArgs>): Prisma.PrismaPromise<GetContratoAggregateType<T>>

    /**
     * Group by Contrato.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContratoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ContratoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContratoGroupByArgs['orderBy'] }
        : { orderBy?: ContratoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ContratoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContratoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Contrato model
   */
  readonly fields: ContratoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Contrato.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContratoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    propiedad<T extends PropiedadDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PropiedadDefaultArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    inquilino<T extends InquilinoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InquilinoDefaultArgs<ExtArgs>>): Prisma__InquilinoClient<$Result.GetResult<Prisma.$InquilinoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    pagos<T extends Contrato$pagosArgs<ExtArgs> = {}>(args?: Subset<T, Contrato$pagosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Contrato model
   */
  interface ContratoFieldRefs {
    readonly id: FieldRef<"Contrato", 'Int'>
    readonly fechaInicio: FieldRef<"Contrato", 'DateTime'>
    readonly fechaFin: FieldRef<"Contrato", 'DateTime'>
    readonly propiedadId: FieldRef<"Contrato", 'Int'>
    readonly inquilinoId: FieldRef<"Contrato", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Contrato findUnique
   */
  export type ContratoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * Filter, which Contrato to fetch.
     */
    where: ContratoWhereUniqueInput
  }

  /**
   * Contrato findUniqueOrThrow
   */
  export type ContratoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * Filter, which Contrato to fetch.
     */
    where: ContratoWhereUniqueInput
  }

  /**
   * Contrato findFirst
   */
  export type ContratoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * Filter, which Contrato to fetch.
     */
    where?: ContratoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contratoes to fetch.
     */
    orderBy?: ContratoOrderByWithRelationInput | ContratoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contratoes.
     */
    cursor?: ContratoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contratoes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contratoes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contratoes.
     */
    distinct?: ContratoScalarFieldEnum | ContratoScalarFieldEnum[]
  }

  /**
   * Contrato findFirstOrThrow
   */
  export type ContratoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * Filter, which Contrato to fetch.
     */
    where?: ContratoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contratoes to fetch.
     */
    orderBy?: ContratoOrderByWithRelationInput | ContratoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contratoes.
     */
    cursor?: ContratoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contratoes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contratoes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contratoes.
     */
    distinct?: ContratoScalarFieldEnum | ContratoScalarFieldEnum[]
  }

  /**
   * Contrato findMany
   */
  export type ContratoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * Filter, which Contratoes to fetch.
     */
    where?: ContratoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contratoes to fetch.
     */
    orderBy?: ContratoOrderByWithRelationInput | ContratoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Contratoes.
     */
    cursor?: ContratoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contratoes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contratoes.
     */
    skip?: number
    distinct?: ContratoScalarFieldEnum | ContratoScalarFieldEnum[]
  }

  /**
   * Contrato create
   */
  export type ContratoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * The data needed to create a Contrato.
     */
    data: XOR<ContratoCreateInput, ContratoUncheckedCreateInput>
  }

  /**
   * Contrato createMany
   */
  export type ContratoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Contratoes.
     */
    data: ContratoCreateManyInput | ContratoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Contrato createManyAndReturn
   */
  export type ContratoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * The data used to create many Contratoes.
     */
    data: ContratoCreateManyInput | ContratoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Contrato update
   */
  export type ContratoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * The data needed to update a Contrato.
     */
    data: XOR<ContratoUpdateInput, ContratoUncheckedUpdateInput>
    /**
     * Choose, which Contrato to update.
     */
    where: ContratoWhereUniqueInput
  }

  /**
   * Contrato updateMany
   */
  export type ContratoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Contratoes.
     */
    data: XOR<ContratoUpdateManyMutationInput, ContratoUncheckedUpdateManyInput>
    /**
     * Filter which Contratoes to update
     */
    where?: ContratoWhereInput
    /**
     * Limit how many Contratoes to update.
     */
    limit?: number
  }

  /**
   * Contrato updateManyAndReturn
   */
  export type ContratoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * The data used to update Contratoes.
     */
    data: XOR<ContratoUpdateManyMutationInput, ContratoUncheckedUpdateManyInput>
    /**
     * Filter which Contratoes to update
     */
    where?: ContratoWhereInput
    /**
     * Limit how many Contratoes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Contrato upsert
   */
  export type ContratoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * The filter to search for the Contrato to update in case it exists.
     */
    where: ContratoWhereUniqueInput
    /**
     * In case the Contrato found by the `where` argument doesn't exist, create a new Contrato with this data.
     */
    create: XOR<ContratoCreateInput, ContratoUncheckedCreateInput>
    /**
     * In case the Contrato was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContratoUpdateInput, ContratoUncheckedUpdateInput>
  }

  /**
   * Contrato delete
   */
  export type ContratoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
    /**
     * Filter which Contrato to delete.
     */
    where: ContratoWhereUniqueInput
  }

  /**
   * Contrato deleteMany
   */
  export type ContratoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contratoes to delete
     */
    where?: ContratoWhereInput
    /**
     * Limit how many Contratoes to delete.
     */
    limit?: number
  }

  /**
   * Contrato.pagos
   */
  export type Contrato$pagosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    where?: PagoWhereInput
    orderBy?: PagoOrderByWithRelationInput | PagoOrderByWithRelationInput[]
    cursor?: PagoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PagoScalarFieldEnum | PagoScalarFieldEnum[]
  }

  /**
   * Contrato without action
   */
  export type ContratoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contrato
     */
    select?: ContratoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contrato
     */
    omit?: ContratoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContratoInclude<ExtArgs> | null
  }


  /**
   * Model Pago
   */

  export type AggregatePago = {
    _count: PagoCountAggregateOutputType | null
    _avg: PagoAvgAggregateOutputType | null
    _sum: PagoSumAggregateOutputType | null
    _min: PagoMinAggregateOutputType | null
    _max: PagoMaxAggregateOutputType | null
  }

  export type PagoAvgAggregateOutputType = {
    id: number | null
    monto: number | null
    contratoId: number | null
  }

  export type PagoSumAggregateOutputType = {
    id: number | null
    monto: number | null
    contratoId: number | null
  }

  export type PagoMinAggregateOutputType = {
    id: number | null
    fecha: Date | null
    monto: number | null
    contratoId: number | null
  }

  export type PagoMaxAggregateOutputType = {
    id: number | null
    fecha: Date | null
    monto: number | null
    contratoId: number | null
  }

  export type PagoCountAggregateOutputType = {
    id: number
    fecha: number
    monto: number
    contratoId: number
    _all: number
  }


  export type PagoAvgAggregateInputType = {
    id?: true
    monto?: true
    contratoId?: true
  }

  export type PagoSumAggregateInputType = {
    id?: true
    monto?: true
    contratoId?: true
  }

  export type PagoMinAggregateInputType = {
    id?: true
    fecha?: true
    monto?: true
    contratoId?: true
  }

  export type PagoMaxAggregateInputType = {
    id?: true
    fecha?: true
    monto?: true
    contratoId?: true
  }

  export type PagoCountAggregateInputType = {
    id?: true
    fecha?: true
    monto?: true
    contratoId?: true
    _all?: true
  }

  export type PagoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pago to aggregate.
     */
    where?: PagoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pagos to fetch.
     */
    orderBy?: PagoOrderByWithRelationInput | PagoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PagoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pagos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pagos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Pagos
    **/
    _count?: true | PagoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PagoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PagoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PagoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PagoMaxAggregateInputType
  }

  export type GetPagoAggregateType<T extends PagoAggregateArgs> = {
        [P in keyof T & keyof AggregatePago]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePago[P]>
      : GetScalarType<T[P], AggregatePago[P]>
  }




  export type PagoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PagoWhereInput
    orderBy?: PagoOrderByWithAggregationInput | PagoOrderByWithAggregationInput[]
    by: PagoScalarFieldEnum[] | PagoScalarFieldEnum
    having?: PagoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PagoCountAggregateInputType | true
    _avg?: PagoAvgAggregateInputType
    _sum?: PagoSumAggregateInputType
    _min?: PagoMinAggregateInputType
    _max?: PagoMaxAggregateInputType
  }

  export type PagoGroupByOutputType = {
    id: number
    fecha: Date
    monto: number
    contratoId: number
    _count: PagoCountAggregateOutputType | null
    _avg: PagoAvgAggregateOutputType | null
    _sum: PagoSumAggregateOutputType | null
    _min: PagoMinAggregateOutputType | null
    _max: PagoMaxAggregateOutputType | null
  }

  type GetPagoGroupByPayload<T extends PagoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PagoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PagoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PagoGroupByOutputType[P]>
            : GetScalarType<T[P], PagoGroupByOutputType[P]>
        }
      >
    >


  export type PagoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    monto?: boolean
    contratoId?: boolean
    contrato?: boolean | ContratoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pago"]>

  export type PagoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    monto?: boolean
    contratoId?: boolean
    contrato?: boolean | ContratoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pago"]>

  export type PagoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    monto?: boolean
    contratoId?: boolean
    contrato?: boolean | ContratoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pago"]>

  export type PagoSelectScalar = {
    id?: boolean
    fecha?: boolean
    monto?: boolean
    contratoId?: boolean
  }

  export type PagoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fecha" | "monto" | "contratoId", ExtArgs["result"]["pago"]>
  export type PagoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contrato?: boolean | ContratoDefaultArgs<ExtArgs>
  }
  export type PagoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contrato?: boolean | ContratoDefaultArgs<ExtArgs>
  }
  export type PagoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contrato?: boolean | ContratoDefaultArgs<ExtArgs>
  }

  export type $PagoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Pago"
    objects: {
      contrato: Prisma.$ContratoPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      fecha: Date
      monto: number
      contratoId: number
    }, ExtArgs["result"]["pago"]>
    composites: {}
  }

  type PagoGetPayload<S extends boolean | null | undefined | PagoDefaultArgs> = $Result.GetResult<Prisma.$PagoPayload, S>

  type PagoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PagoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PagoCountAggregateInputType | true
    }

  export interface PagoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Pago'], meta: { name: 'Pago' } }
    /**
     * Find zero or one Pago that matches the filter.
     * @param {PagoFindUniqueArgs} args - Arguments to find a Pago
     * @example
     * // Get one Pago
     * const pago = await prisma.pago.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PagoFindUniqueArgs>(args: SelectSubset<T, PagoFindUniqueArgs<ExtArgs>>): Prisma__PagoClient<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Pago that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PagoFindUniqueOrThrowArgs} args - Arguments to find a Pago
     * @example
     * // Get one Pago
     * const pago = await prisma.pago.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PagoFindUniqueOrThrowArgs>(args: SelectSubset<T, PagoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PagoClient<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pago that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PagoFindFirstArgs} args - Arguments to find a Pago
     * @example
     * // Get one Pago
     * const pago = await prisma.pago.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PagoFindFirstArgs>(args?: SelectSubset<T, PagoFindFirstArgs<ExtArgs>>): Prisma__PagoClient<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pago that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PagoFindFirstOrThrowArgs} args - Arguments to find a Pago
     * @example
     * // Get one Pago
     * const pago = await prisma.pago.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PagoFindFirstOrThrowArgs>(args?: SelectSubset<T, PagoFindFirstOrThrowArgs<ExtArgs>>): Prisma__PagoClient<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Pagos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PagoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Pagos
     * const pagos = await prisma.pago.findMany()
     * 
     * // Get first 10 Pagos
     * const pagos = await prisma.pago.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pagoWithIdOnly = await prisma.pago.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PagoFindManyArgs>(args?: SelectSubset<T, PagoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Pago.
     * @param {PagoCreateArgs} args - Arguments to create a Pago.
     * @example
     * // Create one Pago
     * const Pago = await prisma.pago.create({
     *   data: {
     *     // ... data to create a Pago
     *   }
     * })
     * 
     */
    create<T extends PagoCreateArgs>(args: SelectSubset<T, PagoCreateArgs<ExtArgs>>): Prisma__PagoClient<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Pagos.
     * @param {PagoCreateManyArgs} args - Arguments to create many Pagos.
     * @example
     * // Create many Pagos
     * const pago = await prisma.pago.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PagoCreateManyArgs>(args?: SelectSubset<T, PagoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Pagos and returns the data saved in the database.
     * @param {PagoCreateManyAndReturnArgs} args - Arguments to create many Pagos.
     * @example
     * // Create many Pagos
     * const pago = await prisma.pago.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Pagos and only return the `id`
     * const pagoWithIdOnly = await prisma.pago.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PagoCreateManyAndReturnArgs>(args?: SelectSubset<T, PagoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Pago.
     * @param {PagoDeleteArgs} args - Arguments to delete one Pago.
     * @example
     * // Delete one Pago
     * const Pago = await prisma.pago.delete({
     *   where: {
     *     // ... filter to delete one Pago
     *   }
     * })
     * 
     */
    delete<T extends PagoDeleteArgs>(args: SelectSubset<T, PagoDeleteArgs<ExtArgs>>): Prisma__PagoClient<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Pago.
     * @param {PagoUpdateArgs} args - Arguments to update one Pago.
     * @example
     * // Update one Pago
     * const pago = await prisma.pago.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PagoUpdateArgs>(args: SelectSubset<T, PagoUpdateArgs<ExtArgs>>): Prisma__PagoClient<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Pagos.
     * @param {PagoDeleteManyArgs} args - Arguments to filter Pagos to delete.
     * @example
     * // Delete a few Pagos
     * const { count } = await prisma.pago.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PagoDeleteManyArgs>(args?: SelectSubset<T, PagoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pagos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PagoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Pagos
     * const pago = await prisma.pago.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PagoUpdateManyArgs>(args: SelectSubset<T, PagoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pagos and returns the data updated in the database.
     * @param {PagoUpdateManyAndReturnArgs} args - Arguments to update many Pagos.
     * @example
     * // Update many Pagos
     * const pago = await prisma.pago.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Pagos and only return the `id`
     * const pagoWithIdOnly = await prisma.pago.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PagoUpdateManyAndReturnArgs>(args: SelectSubset<T, PagoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Pago.
     * @param {PagoUpsertArgs} args - Arguments to update or create a Pago.
     * @example
     * // Update or create a Pago
     * const pago = await prisma.pago.upsert({
     *   create: {
     *     // ... data to create a Pago
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Pago we want to update
     *   }
     * })
     */
    upsert<T extends PagoUpsertArgs>(args: SelectSubset<T, PagoUpsertArgs<ExtArgs>>): Prisma__PagoClient<$Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Pagos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PagoCountArgs} args - Arguments to filter Pagos to count.
     * @example
     * // Count the number of Pagos
     * const count = await prisma.pago.count({
     *   where: {
     *     // ... the filter for the Pagos we want to count
     *   }
     * })
    **/
    count<T extends PagoCountArgs>(
      args?: Subset<T, PagoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PagoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Pago.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PagoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PagoAggregateArgs>(args: Subset<T, PagoAggregateArgs>): Prisma.PrismaPromise<GetPagoAggregateType<T>>

    /**
     * Group by Pago.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PagoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PagoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PagoGroupByArgs['orderBy'] }
        : { orderBy?: PagoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PagoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPagoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Pago model
   */
  readonly fields: PagoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Pago.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PagoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contrato<T extends ContratoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ContratoDefaultArgs<ExtArgs>>): Prisma__ContratoClient<$Result.GetResult<Prisma.$ContratoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Pago model
   */
  interface PagoFieldRefs {
    readonly id: FieldRef<"Pago", 'Int'>
    readonly fecha: FieldRef<"Pago", 'DateTime'>
    readonly monto: FieldRef<"Pago", 'Float'>
    readonly contratoId: FieldRef<"Pago", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Pago findUnique
   */
  export type PagoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * Filter, which Pago to fetch.
     */
    where: PagoWhereUniqueInput
  }

  /**
   * Pago findUniqueOrThrow
   */
  export type PagoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * Filter, which Pago to fetch.
     */
    where: PagoWhereUniqueInput
  }

  /**
   * Pago findFirst
   */
  export type PagoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * Filter, which Pago to fetch.
     */
    where?: PagoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pagos to fetch.
     */
    orderBy?: PagoOrderByWithRelationInput | PagoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pagos.
     */
    cursor?: PagoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pagos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pagos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pagos.
     */
    distinct?: PagoScalarFieldEnum | PagoScalarFieldEnum[]
  }

  /**
   * Pago findFirstOrThrow
   */
  export type PagoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * Filter, which Pago to fetch.
     */
    where?: PagoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pagos to fetch.
     */
    orderBy?: PagoOrderByWithRelationInput | PagoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pagos.
     */
    cursor?: PagoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pagos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pagos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pagos.
     */
    distinct?: PagoScalarFieldEnum | PagoScalarFieldEnum[]
  }

  /**
   * Pago findMany
   */
  export type PagoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * Filter, which Pagos to fetch.
     */
    where?: PagoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pagos to fetch.
     */
    orderBy?: PagoOrderByWithRelationInput | PagoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Pagos.
     */
    cursor?: PagoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pagos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pagos.
     */
    skip?: number
    distinct?: PagoScalarFieldEnum | PagoScalarFieldEnum[]
  }

  /**
   * Pago create
   */
  export type PagoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * The data needed to create a Pago.
     */
    data: XOR<PagoCreateInput, PagoUncheckedCreateInput>
  }

  /**
   * Pago createMany
   */
  export type PagoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Pagos.
     */
    data: PagoCreateManyInput | PagoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Pago createManyAndReturn
   */
  export type PagoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * The data used to create many Pagos.
     */
    data: PagoCreateManyInput | PagoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Pago update
   */
  export type PagoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * The data needed to update a Pago.
     */
    data: XOR<PagoUpdateInput, PagoUncheckedUpdateInput>
    /**
     * Choose, which Pago to update.
     */
    where: PagoWhereUniqueInput
  }

  /**
   * Pago updateMany
   */
  export type PagoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Pagos.
     */
    data: XOR<PagoUpdateManyMutationInput, PagoUncheckedUpdateManyInput>
    /**
     * Filter which Pagos to update
     */
    where?: PagoWhereInput
    /**
     * Limit how many Pagos to update.
     */
    limit?: number
  }

  /**
   * Pago updateManyAndReturn
   */
  export type PagoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * The data used to update Pagos.
     */
    data: XOR<PagoUpdateManyMutationInput, PagoUncheckedUpdateManyInput>
    /**
     * Filter which Pagos to update
     */
    where?: PagoWhereInput
    /**
     * Limit how many Pagos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Pago upsert
   */
  export type PagoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * The filter to search for the Pago to update in case it exists.
     */
    where: PagoWhereUniqueInput
    /**
     * In case the Pago found by the `where` argument doesn't exist, create a new Pago with this data.
     */
    create: XOR<PagoCreateInput, PagoUncheckedCreateInput>
    /**
     * In case the Pago was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PagoUpdateInput, PagoUncheckedUpdateInput>
  }

  /**
   * Pago delete
   */
  export type PagoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
    /**
     * Filter which Pago to delete.
     */
    where: PagoWhereUniqueInput
  }

  /**
   * Pago deleteMany
   */
  export type PagoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pagos to delete
     */
    where?: PagoWhereInput
    /**
     * Limit how many Pagos to delete.
     */
    limit?: number
  }

  /**
   * Pago without action
   */
  export type PagoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pago
     */
    select?: PagoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pago
     */
    omit?: PagoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PagoInclude<ExtArgs> | null
  }


  /**
   * Model Servicio
   */

  export type AggregateServicio = {
    _count: ServicioCountAggregateOutputType | null
    _avg: ServicioAvgAggregateOutputType | null
    _sum: ServicioSumAggregateOutputType | null
    _min: ServicioMinAggregateOutputType | null
    _max: ServicioMaxAggregateOutputType | null
  }

  export type ServicioAvgAggregateOutputType = {
    id: number | null
    costo: number | null
    propiedadId: number | null
  }

  export type ServicioSumAggregateOutputType = {
    id: number | null
    costo: number | null
    propiedadId: number | null
  }

  export type ServicioMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    descripcion: string | null
    costo: number | null
    propiedadId: number | null
  }

  export type ServicioMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    descripcion: string | null
    costo: number | null
    propiedadId: number | null
  }

  export type ServicioCountAggregateOutputType = {
    id: number
    nombre: number
    descripcion: number
    costo: number
    propiedadId: number
    _all: number
  }


  export type ServicioAvgAggregateInputType = {
    id?: true
    costo?: true
    propiedadId?: true
  }

  export type ServicioSumAggregateInputType = {
    id?: true
    costo?: true
    propiedadId?: true
  }

  export type ServicioMinAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
    costo?: true
    propiedadId?: true
  }

  export type ServicioMaxAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
    costo?: true
    propiedadId?: true
  }

  export type ServicioCountAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
    costo?: true
    propiedadId?: true
    _all?: true
  }

  export type ServicioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Servicio to aggregate.
     */
    where?: ServicioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Servicios to fetch.
     */
    orderBy?: ServicioOrderByWithRelationInput | ServicioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ServicioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Servicios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Servicios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Servicios
    **/
    _count?: true | ServicioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ServicioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ServicioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ServicioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ServicioMaxAggregateInputType
  }

  export type GetServicioAggregateType<T extends ServicioAggregateArgs> = {
        [P in keyof T & keyof AggregateServicio]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateServicio[P]>
      : GetScalarType<T[P], AggregateServicio[P]>
  }




  export type ServicioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ServicioWhereInput
    orderBy?: ServicioOrderByWithAggregationInput | ServicioOrderByWithAggregationInput[]
    by: ServicioScalarFieldEnum[] | ServicioScalarFieldEnum
    having?: ServicioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ServicioCountAggregateInputType | true
    _avg?: ServicioAvgAggregateInputType
    _sum?: ServicioSumAggregateInputType
    _min?: ServicioMinAggregateInputType
    _max?: ServicioMaxAggregateInputType
  }

  export type ServicioGroupByOutputType = {
    id: number
    nombre: string
    descripcion: string | null
    costo: number
    propiedadId: number
    _count: ServicioCountAggregateOutputType | null
    _avg: ServicioAvgAggregateOutputType | null
    _sum: ServicioSumAggregateOutputType | null
    _min: ServicioMinAggregateOutputType | null
    _max: ServicioMaxAggregateOutputType | null
  }

  type GetServicioGroupByPayload<T extends ServicioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ServicioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ServicioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ServicioGroupByOutputType[P]>
            : GetScalarType<T[P], ServicioGroupByOutputType[P]>
        }
      >
    >


  export type ServicioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    costo?: boolean
    propiedadId?: boolean
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["servicio"]>

  export type ServicioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    costo?: boolean
    propiedadId?: boolean
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["servicio"]>

  export type ServicioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    costo?: boolean
    propiedadId?: boolean
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["servicio"]>

  export type ServicioSelectScalar = {
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    costo?: boolean
    propiedadId?: boolean
  }

  export type ServicioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombre" | "descripcion" | "costo" | "propiedadId", ExtArgs["result"]["servicio"]>
  export type ServicioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
  }
  export type ServicioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
  }
  export type ServicioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    propiedad?: boolean | PropiedadDefaultArgs<ExtArgs>
  }

  export type $ServicioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Servicio"
    objects: {
      propiedad: Prisma.$PropiedadPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      descripcion: string | null
      costo: number
      propiedadId: number
    }, ExtArgs["result"]["servicio"]>
    composites: {}
  }

  type ServicioGetPayload<S extends boolean | null | undefined | ServicioDefaultArgs> = $Result.GetResult<Prisma.$ServicioPayload, S>

  type ServicioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ServicioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ServicioCountAggregateInputType | true
    }

  export interface ServicioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Servicio'], meta: { name: 'Servicio' } }
    /**
     * Find zero or one Servicio that matches the filter.
     * @param {ServicioFindUniqueArgs} args - Arguments to find a Servicio
     * @example
     * // Get one Servicio
     * const servicio = await prisma.servicio.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ServicioFindUniqueArgs>(args: SelectSubset<T, ServicioFindUniqueArgs<ExtArgs>>): Prisma__ServicioClient<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Servicio that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ServicioFindUniqueOrThrowArgs} args - Arguments to find a Servicio
     * @example
     * // Get one Servicio
     * const servicio = await prisma.servicio.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ServicioFindUniqueOrThrowArgs>(args: SelectSubset<T, ServicioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ServicioClient<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Servicio that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServicioFindFirstArgs} args - Arguments to find a Servicio
     * @example
     * // Get one Servicio
     * const servicio = await prisma.servicio.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ServicioFindFirstArgs>(args?: SelectSubset<T, ServicioFindFirstArgs<ExtArgs>>): Prisma__ServicioClient<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Servicio that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServicioFindFirstOrThrowArgs} args - Arguments to find a Servicio
     * @example
     * // Get one Servicio
     * const servicio = await prisma.servicio.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ServicioFindFirstOrThrowArgs>(args?: SelectSubset<T, ServicioFindFirstOrThrowArgs<ExtArgs>>): Prisma__ServicioClient<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Servicios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServicioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Servicios
     * const servicios = await prisma.servicio.findMany()
     * 
     * // Get first 10 Servicios
     * const servicios = await prisma.servicio.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const servicioWithIdOnly = await prisma.servicio.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ServicioFindManyArgs>(args?: SelectSubset<T, ServicioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Servicio.
     * @param {ServicioCreateArgs} args - Arguments to create a Servicio.
     * @example
     * // Create one Servicio
     * const Servicio = await prisma.servicio.create({
     *   data: {
     *     // ... data to create a Servicio
     *   }
     * })
     * 
     */
    create<T extends ServicioCreateArgs>(args: SelectSubset<T, ServicioCreateArgs<ExtArgs>>): Prisma__ServicioClient<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Servicios.
     * @param {ServicioCreateManyArgs} args - Arguments to create many Servicios.
     * @example
     * // Create many Servicios
     * const servicio = await prisma.servicio.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ServicioCreateManyArgs>(args?: SelectSubset<T, ServicioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Servicios and returns the data saved in the database.
     * @param {ServicioCreateManyAndReturnArgs} args - Arguments to create many Servicios.
     * @example
     * // Create many Servicios
     * const servicio = await prisma.servicio.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Servicios and only return the `id`
     * const servicioWithIdOnly = await prisma.servicio.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ServicioCreateManyAndReturnArgs>(args?: SelectSubset<T, ServicioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Servicio.
     * @param {ServicioDeleteArgs} args - Arguments to delete one Servicio.
     * @example
     * // Delete one Servicio
     * const Servicio = await prisma.servicio.delete({
     *   where: {
     *     // ... filter to delete one Servicio
     *   }
     * })
     * 
     */
    delete<T extends ServicioDeleteArgs>(args: SelectSubset<T, ServicioDeleteArgs<ExtArgs>>): Prisma__ServicioClient<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Servicio.
     * @param {ServicioUpdateArgs} args - Arguments to update one Servicio.
     * @example
     * // Update one Servicio
     * const servicio = await prisma.servicio.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ServicioUpdateArgs>(args: SelectSubset<T, ServicioUpdateArgs<ExtArgs>>): Prisma__ServicioClient<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Servicios.
     * @param {ServicioDeleteManyArgs} args - Arguments to filter Servicios to delete.
     * @example
     * // Delete a few Servicios
     * const { count } = await prisma.servicio.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ServicioDeleteManyArgs>(args?: SelectSubset<T, ServicioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Servicios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServicioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Servicios
     * const servicio = await prisma.servicio.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ServicioUpdateManyArgs>(args: SelectSubset<T, ServicioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Servicios and returns the data updated in the database.
     * @param {ServicioUpdateManyAndReturnArgs} args - Arguments to update many Servicios.
     * @example
     * // Update many Servicios
     * const servicio = await prisma.servicio.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Servicios and only return the `id`
     * const servicioWithIdOnly = await prisma.servicio.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ServicioUpdateManyAndReturnArgs>(args: SelectSubset<T, ServicioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Servicio.
     * @param {ServicioUpsertArgs} args - Arguments to update or create a Servicio.
     * @example
     * // Update or create a Servicio
     * const servicio = await prisma.servicio.upsert({
     *   create: {
     *     // ... data to create a Servicio
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Servicio we want to update
     *   }
     * })
     */
    upsert<T extends ServicioUpsertArgs>(args: SelectSubset<T, ServicioUpsertArgs<ExtArgs>>): Prisma__ServicioClient<$Result.GetResult<Prisma.$ServicioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Servicios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServicioCountArgs} args - Arguments to filter Servicios to count.
     * @example
     * // Count the number of Servicios
     * const count = await prisma.servicio.count({
     *   where: {
     *     // ... the filter for the Servicios we want to count
     *   }
     * })
    **/
    count<T extends ServicioCountArgs>(
      args?: Subset<T, ServicioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ServicioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Servicio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServicioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ServicioAggregateArgs>(args: Subset<T, ServicioAggregateArgs>): Prisma.PrismaPromise<GetServicioAggregateType<T>>

    /**
     * Group by Servicio.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ServicioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ServicioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ServicioGroupByArgs['orderBy'] }
        : { orderBy?: ServicioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ServicioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetServicioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Servicio model
   */
  readonly fields: ServicioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Servicio.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ServicioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    propiedad<T extends PropiedadDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PropiedadDefaultArgs<ExtArgs>>): Prisma__PropiedadClient<$Result.GetResult<Prisma.$PropiedadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Servicio model
   */
  interface ServicioFieldRefs {
    readonly id: FieldRef<"Servicio", 'Int'>
    readonly nombre: FieldRef<"Servicio", 'String'>
    readonly descripcion: FieldRef<"Servicio", 'String'>
    readonly costo: FieldRef<"Servicio", 'Float'>
    readonly propiedadId: FieldRef<"Servicio", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Servicio findUnique
   */
  export type ServicioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * Filter, which Servicio to fetch.
     */
    where: ServicioWhereUniqueInput
  }

  /**
   * Servicio findUniqueOrThrow
   */
  export type ServicioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * Filter, which Servicio to fetch.
     */
    where: ServicioWhereUniqueInput
  }

  /**
   * Servicio findFirst
   */
  export type ServicioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * Filter, which Servicio to fetch.
     */
    where?: ServicioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Servicios to fetch.
     */
    orderBy?: ServicioOrderByWithRelationInput | ServicioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Servicios.
     */
    cursor?: ServicioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Servicios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Servicios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Servicios.
     */
    distinct?: ServicioScalarFieldEnum | ServicioScalarFieldEnum[]
  }

  /**
   * Servicio findFirstOrThrow
   */
  export type ServicioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * Filter, which Servicio to fetch.
     */
    where?: ServicioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Servicios to fetch.
     */
    orderBy?: ServicioOrderByWithRelationInput | ServicioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Servicios.
     */
    cursor?: ServicioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Servicios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Servicios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Servicios.
     */
    distinct?: ServicioScalarFieldEnum | ServicioScalarFieldEnum[]
  }

  /**
   * Servicio findMany
   */
  export type ServicioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * Filter, which Servicios to fetch.
     */
    where?: ServicioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Servicios to fetch.
     */
    orderBy?: ServicioOrderByWithRelationInput | ServicioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Servicios.
     */
    cursor?: ServicioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Servicios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Servicios.
     */
    skip?: number
    distinct?: ServicioScalarFieldEnum | ServicioScalarFieldEnum[]
  }

  /**
   * Servicio create
   */
  export type ServicioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * The data needed to create a Servicio.
     */
    data: XOR<ServicioCreateInput, ServicioUncheckedCreateInput>
  }

  /**
   * Servicio createMany
   */
  export type ServicioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Servicios.
     */
    data: ServicioCreateManyInput | ServicioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Servicio createManyAndReturn
   */
  export type ServicioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * The data used to create many Servicios.
     */
    data: ServicioCreateManyInput | ServicioCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Servicio update
   */
  export type ServicioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * The data needed to update a Servicio.
     */
    data: XOR<ServicioUpdateInput, ServicioUncheckedUpdateInput>
    /**
     * Choose, which Servicio to update.
     */
    where: ServicioWhereUniqueInput
  }

  /**
   * Servicio updateMany
   */
  export type ServicioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Servicios.
     */
    data: XOR<ServicioUpdateManyMutationInput, ServicioUncheckedUpdateManyInput>
    /**
     * Filter which Servicios to update
     */
    where?: ServicioWhereInput
    /**
     * Limit how many Servicios to update.
     */
    limit?: number
  }

  /**
   * Servicio updateManyAndReturn
   */
  export type ServicioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * The data used to update Servicios.
     */
    data: XOR<ServicioUpdateManyMutationInput, ServicioUncheckedUpdateManyInput>
    /**
     * Filter which Servicios to update
     */
    where?: ServicioWhereInput
    /**
     * Limit how many Servicios to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Servicio upsert
   */
  export type ServicioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * The filter to search for the Servicio to update in case it exists.
     */
    where: ServicioWhereUniqueInput
    /**
     * In case the Servicio found by the `where` argument doesn't exist, create a new Servicio with this data.
     */
    create: XOR<ServicioCreateInput, ServicioUncheckedCreateInput>
    /**
     * In case the Servicio was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ServicioUpdateInput, ServicioUncheckedUpdateInput>
  }

  /**
   * Servicio delete
   */
  export type ServicioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
    /**
     * Filter which Servicio to delete.
     */
    where: ServicioWhereUniqueInput
  }

  /**
   * Servicio deleteMany
   */
  export type ServicioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Servicios to delete
     */
    where?: ServicioWhereInput
    /**
     * Limit how many Servicios to delete.
     */
    limit?: number
  }

  /**
   * Servicio without action
   */
  export type ServicioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Servicio
     */
    select?: ServicioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Servicio
     */
    omit?: ServicioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ServicioInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PropietarioScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    apellido: 'apellido',
    email: 'email',
    telefono: 'telefono'
  };

  export type PropietarioScalarFieldEnum = (typeof PropietarioScalarFieldEnum)[keyof typeof PropietarioScalarFieldEnum]


  export const InquilinoScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    apellido: 'apellido',
    email: 'email',
    telefono: 'telefono'
  };

  export type InquilinoScalarFieldEnum = (typeof InquilinoScalarFieldEnum)[keyof typeof InquilinoScalarFieldEnum]


  export const PropiedadScalarFieldEnum: {
    id: 'id',
    direccion: 'direccion',
    ciudad: 'ciudad',
    propietarioId: 'propietarioId'
  };

  export type PropiedadScalarFieldEnum = (typeof PropiedadScalarFieldEnum)[keyof typeof PropiedadScalarFieldEnum]


  export const ContratoScalarFieldEnum: {
    id: 'id',
    fechaInicio: 'fechaInicio',
    fechaFin: 'fechaFin',
    propiedadId: 'propiedadId',
    inquilinoId: 'inquilinoId'
  };

  export type ContratoScalarFieldEnum = (typeof ContratoScalarFieldEnum)[keyof typeof ContratoScalarFieldEnum]


  export const PagoScalarFieldEnum: {
    id: 'id',
    fecha: 'fecha',
    monto: 'monto',
    contratoId: 'contratoId'
  };

  export type PagoScalarFieldEnum = (typeof PagoScalarFieldEnum)[keyof typeof PagoScalarFieldEnum]


  export const ServicioScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    descripcion: 'descripcion',
    costo: 'costo',
    propiedadId: 'propiedadId'
  };

  export type ServicioScalarFieldEnum = (typeof ServicioScalarFieldEnum)[keyof typeof ServicioScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type PropietarioWhereInput = {
    AND?: PropietarioWhereInput | PropietarioWhereInput[]
    OR?: PropietarioWhereInput[]
    NOT?: PropietarioWhereInput | PropietarioWhereInput[]
    id?: IntFilter<"Propietario"> | number
    nombre?: StringFilter<"Propietario"> | string
    apellido?: StringFilter<"Propietario"> | string
    email?: StringFilter<"Propietario"> | string
    telefono?: StringNullableFilter<"Propietario"> | string | null
    propiedades?: PropiedadListRelationFilter
  }

  export type PropietarioOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrderInput | SortOrder
    propiedades?: PropiedadOrderByRelationAggregateInput
  }

  export type PropietarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: PropietarioWhereInput | PropietarioWhereInput[]
    OR?: PropietarioWhereInput[]
    NOT?: PropietarioWhereInput | PropietarioWhereInput[]
    nombre?: StringFilter<"Propietario"> | string
    apellido?: StringFilter<"Propietario"> | string
    telefono?: StringNullableFilter<"Propietario"> | string | null
    propiedades?: PropiedadListRelationFilter
  }, "id" | "email">

  export type PropietarioOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrderInput | SortOrder
    _count?: PropietarioCountOrderByAggregateInput
    _avg?: PropietarioAvgOrderByAggregateInput
    _max?: PropietarioMaxOrderByAggregateInput
    _min?: PropietarioMinOrderByAggregateInput
    _sum?: PropietarioSumOrderByAggregateInput
  }

  export type PropietarioScalarWhereWithAggregatesInput = {
    AND?: PropietarioScalarWhereWithAggregatesInput | PropietarioScalarWhereWithAggregatesInput[]
    OR?: PropietarioScalarWhereWithAggregatesInput[]
    NOT?: PropietarioScalarWhereWithAggregatesInput | PropietarioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Propietario"> | number
    nombre?: StringWithAggregatesFilter<"Propietario"> | string
    apellido?: StringWithAggregatesFilter<"Propietario"> | string
    email?: StringWithAggregatesFilter<"Propietario"> | string
    telefono?: StringNullableWithAggregatesFilter<"Propietario"> | string | null
  }

  export type InquilinoWhereInput = {
    AND?: InquilinoWhereInput | InquilinoWhereInput[]
    OR?: InquilinoWhereInput[]
    NOT?: InquilinoWhereInput | InquilinoWhereInput[]
    id?: IntFilter<"Inquilino"> | number
    nombre?: StringFilter<"Inquilino"> | string
    apellido?: StringFilter<"Inquilino"> | string
    email?: StringFilter<"Inquilino"> | string
    telefono?: StringNullableFilter<"Inquilino"> | string | null
    contratos?: ContratoListRelationFilter
  }

  export type InquilinoOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrderInput | SortOrder
    contratos?: ContratoOrderByRelationAggregateInput
  }

  export type InquilinoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: InquilinoWhereInput | InquilinoWhereInput[]
    OR?: InquilinoWhereInput[]
    NOT?: InquilinoWhereInput | InquilinoWhereInput[]
    nombre?: StringFilter<"Inquilino"> | string
    apellido?: StringFilter<"Inquilino"> | string
    telefono?: StringNullableFilter<"Inquilino"> | string | null
    contratos?: ContratoListRelationFilter
  }, "id" | "email">

  export type InquilinoOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrderInput | SortOrder
    _count?: InquilinoCountOrderByAggregateInput
    _avg?: InquilinoAvgOrderByAggregateInput
    _max?: InquilinoMaxOrderByAggregateInput
    _min?: InquilinoMinOrderByAggregateInput
    _sum?: InquilinoSumOrderByAggregateInput
  }

  export type InquilinoScalarWhereWithAggregatesInput = {
    AND?: InquilinoScalarWhereWithAggregatesInput | InquilinoScalarWhereWithAggregatesInput[]
    OR?: InquilinoScalarWhereWithAggregatesInput[]
    NOT?: InquilinoScalarWhereWithAggregatesInput | InquilinoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Inquilino"> | number
    nombre?: StringWithAggregatesFilter<"Inquilino"> | string
    apellido?: StringWithAggregatesFilter<"Inquilino"> | string
    email?: StringWithAggregatesFilter<"Inquilino"> | string
    telefono?: StringNullableWithAggregatesFilter<"Inquilino"> | string | null
  }

  export type PropiedadWhereInput = {
    AND?: PropiedadWhereInput | PropiedadWhereInput[]
    OR?: PropiedadWhereInput[]
    NOT?: PropiedadWhereInput | PropiedadWhereInput[]
    id?: IntFilter<"Propiedad"> | number
    direccion?: StringFilter<"Propiedad"> | string
    ciudad?: StringFilter<"Propiedad"> | string
    propietarioId?: IntFilter<"Propiedad"> | number
    propietario?: XOR<PropietarioScalarRelationFilter, PropietarioWhereInput>
    contratos?: ContratoListRelationFilter
    servicios?: ServicioListRelationFilter
  }

  export type PropiedadOrderByWithRelationInput = {
    id?: SortOrder
    direccion?: SortOrder
    ciudad?: SortOrder
    propietarioId?: SortOrder
    propietario?: PropietarioOrderByWithRelationInput
    contratos?: ContratoOrderByRelationAggregateInput
    servicios?: ServicioOrderByRelationAggregateInput
  }

  export type PropiedadWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PropiedadWhereInput | PropiedadWhereInput[]
    OR?: PropiedadWhereInput[]
    NOT?: PropiedadWhereInput | PropiedadWhereInput[]
    direccion?: StringFilter<"Propiedad"> | string
    ciudad?: StringFilter<"Propiedad"> | string
    propietarioId?: IntFilter<"Propiedad"> | number
    propietario?: XOR<PropietarioScalarRelationFilter, PropietarioWhereInput>
    contratos?: ContratoListRelationFilter
    servicios?: ServicioListRelationFilter
  }, "id">

  export type PropiedadOrderByWithAggregationInput = {
    id?: SortOrder
    direccion?: SortOrder
    ciudad?: SortOrder
    propietarioId?: SortOrder
    _count?: PropiedadCountOrderByAggregateInput
    _avg?: PropiedadAvgOrderByAggregateInput
    _max?: PropiedadMaxOrderByAggregateInput
    _min?: PropiedadMinOrderByAggregateInput
    _sum?: PropiedadSumOrderByAggregateInput
  }

  export type PropiedadScalarWhereWithAggregatesInput = {
    AND?: PropiedadScalarWhereWithAggregatesInput | PropiedadScalarWhereWithAggregatesInput[]
    OR?: PropiedadScalarWhereWithAggregatesInput[]
    NOT?: PropiedadScalarWhereWithAggregatesInput | PropiedadScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Propiedad"> | number
    direccion?: StringWithAggregatesFilter<"Propiedad"> | string
    ciudad?: StringWithAggregatesFilter<"Propiedad"> | string
    propietarioId?: IntWithAggregatesFilter<"Propiedad"> | number
  }

  export type ContratoWhereInput = {
    AND?: ContratoWhereInput | ContratoWhereInput[]
    OR?: ContratoWhereInput[]
    NOT?: ContratoWhereInput | ContratoWhereInput[]
    id?: IntFilter<"Contrato"> | number
    fechaInicio?: DateTimeFilter<"Contrato"> | Date | string
    fechaFin?: DateTimeFilter<"Contrato"> | Date | string
    propiedadId?: IntFilter<"Contrato"> | number
    inquilinoId?: IntFilter<"Contrato"> | number
    propiedad?: XOR<PropiedadScalarRelationFilter, PropiedadWhereInput>
    inquilino?: XOR<InquilinoScalarRelationFilter, InquilinoWhereInput>
    pagos?: PagoListRelationFilter
  }

  export type ContratoOrderByWithRelationInput = {
    id?: SortOrder
    fechaInicio?: SortOrder
    fechaFin?: SortOrder
    propiedadId?: SortOrder
    inquilinoId?: SortOrder
    propiedad?: PropiedadOrderByWithRelationInput
    inquilino?: InquilinoOrderByWithRelationInput
    pagos?: PagoOrderByRelationAggregateInput
  }

  export type ContratoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ContratoWhereInput | ContratoWhereInput[]
    OR?: ContratoWhereInput[]
    NOT?: ContratoWhereInput | ContratoWhereInput[]
    fechaInicio?: DateTimeFilter<"Contrato"> | Date | string
    fechaFin?: DateTimeFilter<"Contrato"> | Date | string
    propiedadId?: IntFilter<"Contrato"> | number
    inquilinoId?: IntFilter<"Contrato"> | number
    propiedad?: XOR<PropiedadScalarRelationFilter, PropiedadWhereInput>
    inquilino?: XOR<InquilinoScalarRelationFilter, InquilinoWhereInput>
    pagos?: PagoListRelationFilter
  }, "id">

  export type ContratoOrderByWithAggregationInput = {
    id?: SortOrder
    fechaInicio?: SortOrder
    fechaFin?: SortOrder
    propiedadId?: SortOrder
    inquilinoId?: SortOrder
    _count?: ContratoCountOrderByAggregateInput
    _avg?: ContratoAvgOrderByAggregateInput
    _max?: ContratoMaxOrderByAggregateInput
    _min?: ContratoMinOrderByAggregateInput
    _sum?: ContratoSumOrderByAggregateInput
  }

  export type ContratoScalarWhereWithAggregatesInput = {
    AND?: ContratoScalarWhereWithAggregatesInput | ContratoScalarWhereWithAggregatesInput[]
    OR?: ContratoScalarWhereWithAggregatesInput[]
    NOT?: ContratoScalarWhereWithAggregatesInput | ContratoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Contrato"> | number
    fechaInicio?: DateTimeWithAggregatesFilter<"Contrato"> | Date | string
    fechaFin?: DateTimeWithAggregatesFilter<"Contrato"> | Date | string
    propiedadId?: IntWithAggregatesFilter<"Contrato"> | number
    inquilinoId?: IntWithAggregatesFilter<"Contrato"> | number
  }

  export type PagoWhereInput = {
    AND?: PagoWhereInput | PagoWhereInput[]
    OR?: PagoWhereInput[]
    NOT?: PagoWhereInput | PagoWhereInput[]
    id?: IntFilter<"Pago"> | number
    fecha?: DateTimeFilter<"Pago"> | Date | string
    monto?: FloatFilter<"Pago"> | number
    contratoId?: IntFilter<"Pago"> | number
    contrato?: XOR<ContratoScalarRelationFilter, ContratoWhereInput>
  }

  export type PagoOrderByWithRelationInput = {
    id?: SortOrder
    fecha?: SortOrder
    monto?: SortOrder
    contratoId?: SortOrder
    contrato?: ContratoOrderByWithRelationInput
  }

  export type PagoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PagoWhereInput | PagoWhereInput[]
    OR?: PagoWhereInput[]
    NOT?: PagoWhereInput | PagoWhereInput[]
    fecha?: DateTimeFilter<"Pago"> | Date | string
    monto?: FloatFilter<"Pago"> | number
    contratoId?: IntFilter<"Pago"> | number
    contrato?: XOR<ContratoScalarRelationFilter, ContratoWhereInput>
  }, "id">

  export type PagoOrderByWithAggregationInput = {
    id?: SortOrder
    fecha?: SortOrder
    monto?: SortOrder
    contratoId?: SortOrder
    _count?: PagoCountOrderByAggregateInput
    _avg?: PagoAvgOrderByAggregateInput
    _max?: PagoMaxOrderByAggregateInput
    _min?: PagoMinOrderByAggregateInput
    _sum?: PagoSumOrderByAggregateInput
  }

  export type PagoScalarWhereWithAggregatesInput = {
    AND?: PagoScalarWhereWithAggregatesInput | PagoScalarWhereWithAggregatesInput[]
    OR?: PagoScalarWhereWithAggregatesInput[]
    NOT?: PagoScalarWhereWithAggregatesInput | PagoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Pago"> | number
    fecha?: DateTimeWithAggregatesFilter<"Pago"> | Date | string
    monto?: FloatWithAggregatesFilter<"Pago"> | number
    contratoId?: IntWithAggregatesFilter<"Pago"> | number
  }

  export type ServicioWhereInput = {
    AND?: ServicioWhereInput | ServicioWhereInput[]
    OR?: ServicioWhereInput[]
    NOT?: ServicioWhereInput | ServicioWhereInput[]
    id?: IntFilter<"Servicio"> | number
    nombre?: StringFilter<"Servicio"> | string
    descripcion?: StringNullableFilter<"Servicio"> | string | null
    costo?: FloatFilter<"Servicio"> | number
    propiedadId?: IntFilter<"Servicio"> | number
    propiedad?: XOR<PropiedadScalarRelationFilter, PropiedadWhereInput>
  }

  export type ServicioOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    costo?: SortOrder
    propiedadId?: SortOrder
    propiedad?: PropiedadOrderByWithRelationInput
  }

  export type ServicioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ServicioWhereInput | ServicioWhereInput[]
    OR?: ServicioWhereInput[]
    NOT?: ServicioWhereInput | ServicioWhereInput[]
    nombre?: StringFilter<"Servicio"> | string
    descripcion?: StringNullableFilter<"Servicio"> | string | null
    costo?: FloatFilter<"Servicio"> | number
    propiedadId?: IntFilter<"Servicio"> | number
    propiedad?: XOR<PropiedadScalarRelationFilter, PropiedadWhereInput>
  }, "id">

  export type ServicioOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    costo?: SortOrder
    propiedadId?: SortOrder
    _count?: ServicioCountOrderByAggregateInput
    _avg?: ServicioAvgOrderByAggregateInput
    _max?: ServicioMaxOrderByAggregateInput
    _min?: ServicioMinOrderByAggregateInput
    _sum?: ServicioSumOrderByAggregateInput
  }

  export type ServicioScalarWhereWithAggregatesInput = {
    AND?: ServicioScalarWhereWithAggregatesInput | ServicioScalarWhereWithAggregatesInput[]
    OR?: ServicioScalarWhereWithAggregatesInput[]
    NOT?: ServicioScalarWhereWithAggregatesInput | ServicioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Servicio"> | number
    nombre?: StringWithAggregatesFilter<"Servicio"> | string
    descripcion?: StringNullableWithAggregatesFilter<"Servicio"> | string | null
    costo?: FloatWithAggregatesFilter<"Servicio"> | number
    propiedadId?: IntWithAggregatesFilter<"Servicio"> | number
  }

  export type PropietarioCreateInput = {
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
    propiedades?: PropiedadCreateNestedManyWithoutPropietarioInput
  }

  export type PropietarioUncheckedCreateInput = {
    id?: number
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
    propiedades?: PropiedadUncheckedCreateNestedManyWithoutPropietarioInput
  }

  export type PropietarioUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    propiedades?: PropiedadUpdateManyWithoutPropietarioNestedInput
  }

  export type PropietarioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    propiedades?: PropiedadUncheckedUpdateManyWithoutPropietarioNestedInput
  }

  export type PropietarioCreateManyInput = {
    id?: number
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
  }

  export type PropietarioUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PropietarioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquilinoCreateInput = {
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
    contratos?: ContratoCreateNestedManyWithoutInquilinoInput
  }

  export type InquilinoUncheckedCreateInput = {
    id?: number
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
    contratos?: ContratoUncheckedCreateNestedManyWithoutInquilinoInput
  }

  export type InquilinoUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    contratos?: ContratoUpdateManyWithoutInquilinoNestedInput
  }

  export type InquilinoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    contratos?: ContratoUncheckedUpdateManyWithoutInquilinoNestedInput
  }

  export type InquilinoCreateManyInput = {
    id?: number
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
  }

  export type InquilinoUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquilinoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PropiedadCreateInput = {
    direccion: string
    ciudad: string
    propietario: PropietarioCreateNestedOneWithoutPropiedadesInput
    contratos?: ContratoCreateNestedManyWithoutPropiedadInput
    servicios?: ServicioCreateNestedManyWithoutPropiedadInput
  }

  export type PropiedadUncheckedCreateInput = {
    id?: number
    direccion: string
    ciudad: string
    propietarioId: number
    contratos?: ContratoUncheckedCreateNestedManyWithoutPropiedadInput
    servicios?: ServicioUncheckedCreateNestedManyWithoutPropiedadInput
  }

  export type PropiedadUpdateInput = {
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    propietario?: PropietarioUpdateOneRequiredWithoutPropiedadesNestedInput
    contratos?: ContratoUpdateManyWithoutPropiedadNestedInput
    servicios?: ServicioUpdateManyWithoutPropiedadNestedInput
  }

  export type PropiedadUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    propietarioId?: IntFieldUpdateOperationsInput | number
    contratos?: ContratoUncheckedUpdateManyWithoutPropiedadNestedInput
    servicios?: ServicioUncheckedUpdateManyWithoutPropiedadNestedInput
  }

  export type PropiedadCreateManyInput = {
    id?: number
    direccion: string
    ciudad: string
    propietarioId: number
  }

  export type PropiedadUpdateManyMutationInput = {
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
  }

  export type PropiedadUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    propietarioId?: IntFieldUpdateOperationsInput | number
  }

  export type ContratoCreateInput = {
    fechaInicio: Date | string
    fechaFin: Date | string
    propiedad: PropiedadCreateNestedOneWithoutContratosInput
    inquilino: InquilinoCreateNestedOneWithoutContratosInput
    pagos?: PagoCreateNestedManyWithoutContratoInput
  }

  export type ContratoUncheckedCreateInput = {
    id?: number
    fechaInicio: Date | string
    fechaFin: Date | string
    propiedadId: number
    inquilinoId: number
    pagos?: PagoUncheckedCreateNestedManyWithoutContratoInput
  }

  export type ContratoUpdateInput = {
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    propiedad?: PropiedadUpdateOneRequiredWithoutContratosNestedInput
    inquilino?: InquilinoUpdateOneRequiredWithoutContratosNestedInput
    pagos?: PagoUpdateManyWithoutContratoNestedInput
  }

  export type ContratoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    propiedadId?: IntFieldUpdateOperationsInput | number
    inquilinoId?: IntFieldUpdateOperationsInput | number
    pagos?: PagoUncheckedUpdateManyWithoutContratoNestedInput
  }

  export type ContratoCreateManyInput = {
    id?: number
    fechaInicio: Date | string
    fechaFin: Date | string
    propiedadId: number
    inquilinoId: number
  }

  export type ContratoUpdateManyMutationInput = {
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContratoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    propiedadId?: IntFieldUpdateOperationsInput | number
    inquilinoId?: IntFieldUpdateOperationsInput | number
  }

  export type PagoCreateInput = {
    fecha: Date | string
    monto: number
    contrato: ContratoCreateNestedOneWithoutPagosInput
  }

  export type PagoUncheckedCreateInput = {
    id?: number
    fecha: Date | string
    monto: number
    contratoId: number
  }

  export type PagoUpdateInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    monto?: FloatFieldUpdateOperationsInput | number
    contrato?: ContratoUpdateOneRequiredWithoutPagosNestedInput
  }

  export type PagoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    monto?: FloatFieldUpdateOperationsInput | number
    contratoId?: IntFieldUpdateOperationsInput | number
  }

  export type PagoCreateManyInput = {
    id?: number
    fecha: Date | string
    monto: number
    contratoId: number
  }

  export type PagoUpdateManyMutationInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    monto?: FloatFieldUpdateOperationsInput | number
  }

  export type PagoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    monto?: FloatFieldUpdateOperationsInput | number
    contratoId?: IntFieldUpdateOperationsInput | number
  }

  export type ServicioCreateInput = {
    nombre: string
    descripcion?: string | null
    costo: number
    propiedad: PropiedadCreateNestedOneWithoutServiciosInput
  }

  export type ServicioUncheckedCreateInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    costo: number
    propiedadId: number
  }

  export type ServicioUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    costo?: FloatFieldUpdateOperationsInput | number
    propiedad?: PropiedadUpdateOneRequiredWithoutServiciosNestedInput
  }

  export type ServicioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    costo?: FloatFieldUpdateOperationsInput | number
    propiedadId?: IntFieldUpdateOperationsInput | number
  }

  export type ServicioCreateManyInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    costo: number
    propiedadId: number
  }

  export type ServicioUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    costo?: FloatFieldUpdateOperationsInput | number
  }

  export type ServicioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    costo?: FloatFieldUpdateOperationsInput | number
    propiedadId?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type PropiedadListRelationFilter = {
    every?: PropiedadWhereInput
    some?: PropiedadWhereInput
    none?: PropiedadWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PropiedadOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PropietarioCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrder
  }

  export type PropietarioAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PropietarioMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrder
  }

  export type PropietarioMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrder
  }

  export type PropietarioSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type ContratoListRelationFilter = {
    every?: ContratoWhereInput
    some?: ContratoWhereInput
    none?: ContratoWhereInput
  }

  export type ContratoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InquilinoCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrder
  }

  export type InquilinoAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type InquilinoMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrder
  }

  export type InquilinoMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    email?: SortOrder
    telefono?: SortOrder
  }

  export type InquilinoSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PropietarioScalarRelationFilter = {
    is?: PropietarioWhereInput
    isNot?: PropietarioWhereInput
  }

  export type ServicioListRelationFilter = {
    every?: ServicioWhereInput
    some?: ServicioWhereInput
    none?: ServicioWhereInput
  }

  export type ServicioOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PropiedadCountOrderByAggregateInput = {
    id?: SortOrder
    direccion?: SortOrder
    ciudad?: SortOrder
    propietarioId?: SortOrder
  }

  export type PropiedadAvgOrderByAggregateInput = {
    id?: SortOrder
    propietarioId?: SortOrder
  }

  export type PropiedadMaxOrderByAggregateInput = {
    id?: SortOrder
    direccion?: SortOrder
    ciudad?: SortOrder
    propietarioId?: SortOrder
  }

  export type PropiedadMinOrderByAggregateInput = {
    id?: SortOrder
    direccion?: SortOrder
    ciudad?: SortOrder
    propietarioId?: SortOrder
  }

  export type PropiedadSumOrderByAggregateInput = {
    id?: SortOrder
    propietarioId?: SortOrder
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type PropiedadScalarRelationFilter = {
    is?: PropiedadWhereInput
    isNot?: PropiedadWhereInput
  }

  export type InquilinoScalarRelationFilter = {
    is?: InquilinoWhereInput
    isNot?: InquilinoWhereInput
  }

  export type PagoListRelationFilter = {
    every?: PagoWhereInput
    some?: PagoWhereInput
    none?: PagoWhereInput
  }

  export type PagoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ContratoCountOrderByAggregateInput = {
    id?: SortOrder
    fechaInicio?: SortOrder
    fechaFin?: SortOrder
    propiedadId?: SortOrder
    inquilinoId?: SortOrder
  }

  export type ContratoAvgOrderByAggregateInput = {
    id?: SortOrder
    propiedadId?: SortOrder
    inquilinoId?: SortOrder
  }

  export type ContratoMaxOrderByAggregateInput = {
    id?: SortOrder
    fechaInicio?: SortOrder
    fechaFin?: SortOrder
    propiedadId?: SortOrder
    inquilinoId?: SortOrder
  }

  export type ContratoMinOrderByAggregateInput = {
    id?: SortOrder
    fechaInicio?: SortOrder
    fechaFin?: SortOrder
    propiedadId?: SortOrder
    inquilinoId?: SortOrder
  }

  export type ContratoSumOrderByAggregateInput = {
    id?: SortOrder
    propiedadId?: SortOrder
    inquilinoId?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type ContratoScalarRelationFilter = {
    is?: ContratoWhereInput
    isNot?: ContratoWhereInput
  }

  export type PagoCountOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    monto?: SortOrder
    contratoId?: SortOrder
  }

  export type PagoAvgOrderByAggregateInput = {
    id?: SortOrder
    monto?: SortOrder
    contratoId?: SortOrder
  }

  export type PagoMaxOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    monto?: SortOrder
    contratoId?: SortOrder
  }

  export type PagoMinOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    monto?: SortOrder
    contratoId?: SortOrder
  }

  export type PagoSumOrderByAggregateInput = {
    id?: SortOrder
    monto?: SortOrder
    contratoId?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ServicioCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    costo?: SortOrder
    propiedadId?: SortOrder
  }

  export type ServicioAvgOrderByAggregateInput = {
    id?: SortOrder
    costo?: SortOrder
    propiedadId?: SortOrder
  }

  export type ServicioMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    costo?: SortOrder
    propiedadId?: SortOrder
  }

  export type ServicioMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    costo?: SortOrder
    propiedadId?: SortOrder
  }

  export type ServicioSumOrderByAggregateInput = {
    id?: SortOrder
    costo?: SortOrder
    propiedadId?: SortOrder
  }

  export type PropiedadCreateNestedManyWithoutPropietarioInput = {
    create?: XOR<PropiedadCreateWithoutPropietarioInput, PropiedadUncheckedCreateWithoutPropietarioInput> | PropiedadCreateWithoutPropietarioInput[] | PropiedadUncheckedCreateWithoutPropietarioInput[]
    connectOrCreate?: PropiedadCreateOrConnectWithoutPropietarioInput | PropiedadCreateOrConnectWithoutPropietarioInput[]
    createMany?: PropiedadCreateManyPropietarioInputEnvelope
    connect?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
  }

  export type PropiedadUncheckedCreateNestedManyWithoutPropietarioInput = {
    create?: XOR<PropiedadCreateWithoutPropietarioInput, PropiedadUncheckedCreateWithoutPropietarioInput> | PropiedadCreateWithoutPropietarioInput[] | PropiedadUncheckedCreateWithoutPropietarioInput[]
    connectOrCreate?: PropiedadCreateOrConnectWithoutPropietarioInput | PropiedadCreateOrConnectWithoutPropietarioInput[]
    createMany?: PropiedadCreateManyPropietarioInputEnvelope
    connect?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type PropiedadUpdateManyWithoutPropietarioNestedInput = {
    create?: XOR<PropiedadCreateWithoutPropietarioInput, PropiedadUncheckedCreateWithoutPropietarioInput> | PropiedadCreateWithoutPropietarioInput[] | PropiedadUncheckedCreateWithoutPropietarioInput[]
    connectOrCreate?: PropiedadCreateOrConnectWithoutPropietarioInput | PropiedadCreateOrConnectWithoutPropietarioInput[]
    upsert?: PropiedadUpsertWithWhereUniqueWithoutPropietarioInput | PropiedadUpsertWithWhereUniqueWithoutPropietarioInput[]
    createMany?: PropiedadCreateManyPropietarioInputEnvelope
    set?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
    disconnect?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
    delete?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
    connect?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
    update?: PropiedadUpdateWithWhereUniqueWithoutPropietarioInput | PropiedadUpdateWithWhereUniqueWithoutPropietarioInput[]
    updateMany?: PropiedadUpdateManyWithWhereWithoutPropietarioInput | PropiedadUpdateManyWithWhereWithoutPropietarioInput[]
    deleteMany?: PropiedadScalarWhereInput | PropiedadScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PropiedadUncheckedUpdateManyWithoutPropietarioNestedInput = {
    create?: XOR<PropiedadCreateWithoutPropietarioInput, PropiedadUncheckedCreateWithoutPropietarioInput> | PropiedadCreateWithoutPropietarioInput[] | PropiedadUncheckedCreateWithoutPropietarioInput[]
    connectOrCreate?: PropiedadCreateOrConnectWithoutPropietarioInput | PropiedadCreateOrConnectWithoutPropietarioInput[]
    upsert?: PropiedadUpsertWithWhereUniqueWithoutPropietarioInput | PropiedadUpsertWithWhereUniqueWithoutPropietarioInput[]
    createMany?: PropiedadCreateManyPropietarioInputEnvelope
    set?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
    disconnect?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
    delete?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
    connect?: PropiedadWhereUniqueInput | PropiedadWhereUniqueInput[]
    update?: PropiedadUpdateWithWhereUniqueWithoutPropietarioInput | PropiedadUpdateWithWhereUniqueWithoutPropietarioInput[]
    updateMany?: PropiedadUpdateManyWithWhereWithoutPropietarioInput | PropiedadUpdateManyWithWhereWithoutPropietarioInput[]
    deleteMany?: PropiedadScalarWhereInput | PropiedadScalarWhereInput[]
  }

  export type ContratoCreateNestedManyWithoutInquilinoInput = {
    create?: XOR<ContratoCreateWithoutInquilinoInput, ContratoUncheckedCreateWithoutInquilinoInput> | ContratoCreateWithoutInquilinoInput[] | ContratoUncheckedCreateWithoutInquilinoInput[]
    connectOrCreate?: ContratoCreateOrConnectWithoutInquilinoInput | ContratoCreateOrConnectWithoutInquilinoInput[]
    createMany?: ContratoCreateManyInquilinoInputEnvelope
    connect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
  }

  export type ContratoUncheckedCreateNestedManyWithoutInquilinoInput = {
    create?: XOR<ContratoCreateWithoutInquilinoInput, ContratoUncheckedCreateWithoutInquilinoInput> | ContratoCreateWithoutInquilinoInput[] | ContratoUncheckedCreateWithoutInquilinoInput[]
    connectOrCreate?: ContratoCreateOrConnectWithoutInquilinoInput | ContratoCreateOrConnectWithoutInquilinoInput[]
    createMany?: ContratoCreateManyInquilinoInputEnvelope
    connect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
  }

  export type ContratoUpdateManyWithoutInquilinoNestedInput = {
    create?: XOR<ContratoCreateWithoutInquilinoInput, ContratoUncheckedCreateWithoutInquilinoInput> | ContratoCreateWithoutInquilinoInput[] | ContratoUncheckedCreateWithoutInquilinoInput[]
    connectOrCreate?: ContratoCreateOrConnectWithoutInquilinoInput | ContratoCreateOrConnectWithoutInquilinoInput[]
    upsert?: ContratoUpsertWithWhereUniqueWithoutInquilinoInput | ContratoUpsertWithWhereUniqueWithoutInquilinoInput[]
    createMany?: ContratoCreateManyInquilinoInputEnvelope
    set?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    disconnect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    delete?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    connect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    update?: ContratoUpdateWithWhereUniqueWithoutInquilinoInput | ContratoUpdateWithWhereUniqueWithoutInquilinoInput[]
    updateMany?: ContratoUpdateManyWithWhereWithoutInquilinoInput | ContratoUpdateManyWithWhereWithoutInquilinoInput[]
    deleteMany?: ContratoScalarWhereInput | ContratoScalarWhereInput[]
  }

  export type ContratoUncheckedUpdateManyWithoutInquilinoNestedInput = {
    create?: XOR<ContratoCreateWithoutInquilinoInput, ContratoUncheckedCreateWithoutInquilinoInput> | ContratoCreateWithoutInquilinoInput[] | ContratoUncheckedCreateWithoutInquilinoInput[]
    connectOrCreate?: ContratoCreateOrConnectWithoutInquilinoInput | ContratoCreateOrConnectWithoutInquilinoInput[]
    upsert?: ContratoUpsertWithWhereUniqueWithoutInquilinoInput | ContratoUpsertWithWhereUniqueWithoutInquilinoInput[]
    createMany?: ContratoCreateManyInquilinoInputEnvelope
    set?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    disconnect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    delete?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    connect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    update?: ContratoUpdateWithWhereUniqueWithoutInquilinoInput | ContratoUpdateWithWhereUniqueWithoutInquilinoInput[]
    updateMany?: ContratoUpdateManyWithWhereWithoutInquilinoInput | ContratoUpdateManyWithWhereWithoutInquilinoInput[]
    deleteMany?: ContratoScalarWhereInput | ContratoScalarWhereInput[]
  }

  export type PropietarioCreateNestedOneWithoutPropiedadesInput = {
    create?: XOR<PropietarioCreateWithoutPropiedadesInput, PropietarioUncheckedCreateWithoutPropiedadesInput>
    connectOrCreate?: PropietarioCreateOrConnectWithoutPropiedadesInput
    connect?: PropietarioWhereUniqueInput
  }

  export type ContratoCreateNestedManyWithoutPropiedadInput = {
    create?: XOR<ContratoCreateWithoutPropiedadInput, ContratoUncheckedCreateWithoutPropiedadInput> | ContratoCreateWithoutPropiedadInput[] | ContratoUncheckedCreateWithoutPropiedadInput[]
    connectOrCreate?: ContratoCreateOrConnectWithoutPropiedadInput | ContratoCreateOrConnectWithoutPropiedadInput[]
    createMany?: ContratoCreateManyPropiedadInputEnvelope
    connect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
  }

  export type ServicioCreateNestedManyWithoutPropiedadInput = {
    create?: XOR<ServicioCreateWithoutPropiedadInput, ServicioUncheckedCreateWithoutPropiedadInput> | ServicioCreateWithoutPropiedadInput[] | ServicioUncheckedCreateWithoutPropiedadInput[]
    connectOrCreate?: ServicioCreateOrConnectWithoutPropiedadInput | ServicioCreateOrConnectWithoutPropiedadInput[]
    createMany?: ServicioCreateManyPropiedadInputEnvelope
    connect?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
  }

  export type ContratoUncheckedCreateNestedManyWithoutPropiedadInput = {
    create?: XOR<ContratoCreateWithoutPropiedadInput, ContratoUncheckedCreateWithoutPropiedadInput> | ContratoCreateWithoutPropiedadInput[] | ContratoUncheckedCreateWithoutPropiedadInput[]
    connectOrCreate?: ContratoCreateOrConnectWithoutPropiedadInput | ContratoCreateOrConnectWithoutPropiedadInput[]
    createMany?: ContratoCreateManyPropiedadInputEnvelope
    connect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
  }

  export type ServicioUncheckedCreateNestedManyWithoutPropiedadInput = {
    create?: XOR<ServicioCreateWithoutPropiedadInput, ServicioUncheckedCreateWithoutPropiedadInput> | ServicioCreateWithoutPropiedadInput[] | ServicioUncheckedCreateWithoutPropiedadInput[]
    connectOrCreate?: ServicioCreateOrConnectWithoutPropiedadInput | ServicioCreateOrConnectWithoutPropiedadInput[]
    createMany?: ServicioCreateManyPropiedadInputEnvelope
    connect?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
  }

  export type PropietarioUpdateOneRequiredWithoutPropiedadesNestedInput = {
    create?: XOR<PropietarioCreateWithoutPropiedadesInput, PropietarioUncheckedCreateWithoutPropiedadesInput>
    connectOrCreate?: PropietarioCreateOrConnectWithoutPropiedadesInput
    upsert?: PropietarioUpsertWithoutPropiedadesInput
    connect?: PropietarioWhereUniqueInput
    update?: XOR<XOR<PropietarioUpdateToOneWithWhereWithoutPropiedadesInput, PropietarioUpdateWithoutPropiedadesInput>, PropietarioUncheckedUpdateWithoutPropiedadesInput>
  }

  export type ContratoUpdateManyWithoutPropiedadNestedInput = {
    create?: XOR<ContratoCreateWithoutPropiedadInput, ContratoUncheckedCreateWithoutPropiedadInput> | ContratoCreateWithoutPropiedadInput[] | ContratoUncheckedCreateWithoutPropiedadInput[]
    connectOrCreate?: ContratoCreateOrConnectWithoutPropiedadInput | ContratoCreateOrConnectWithoutPropiedadInput[]
    upsert?: ContratoUpsertWithWhereUniqueWithoutPropiedadInput | ContratoUpsertWithWhereUniqueWithoutPropiedadInput[]
    createMany?: ContratoCreateManyPropiedadInputEnvelope
    set?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    disconnect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    delete?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    connect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    update?: ContratoUpdateWithWhereUniqueWithoutPropiedadInput | ContratoUpdateWithWhereUniqueWithoutPropiedadInput[]
    updateMany?: ContratoUpdateManyWithWhereWithoutPropiedadInput | ContratoUpdateManyWithWhereWithoutPropiedadInput[]
    deleteMany?: ContratoScalarWhereInput | ContratoScalarWhereInput[]
  }

  export type ServicioUpdateManyWithoutPropiedadNestedInput = {
    create?: XOR<ServicioCreateWithoutPropiedadInput, ServicioUncheckedCreateWithoutPropiedadInput> | ServicioCreateWithoutPropiedadInput[] | ServicioUncheckedCreateWithoutPropiedadInput[]
    connectOrCreate?: ServicioCreateOrConnectWithoutPropiedadInput | ServicioCreateOrConnectWithoutPropiedadInput[]
    upsert?: ServicioUpsertWithWhereUniqueWithoutPropiedadInput | ServicioUpsertWithWhereUniqueWithoutPropiedadInput[]
    createMany?: ServicioCreateManyPropiedadInputEnvelope
    set?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
    disconnect?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
    delete?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
    connect?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
    update?: ServicioUpdateWithWhereUniqueWithoutPropiedadInput | ServicioUpdateWithWhereUniqueWithoutPropiedadInput[]
    updateMany?: ServicioUpdateManyWithWhereWithoutPropiedadInput | ServicioUpdateManyWithWhereWithoutPropiedadInput[]
    deleteMany?: ServicioScalarWhereInput | ServicioScalarWhereInput[]
  }

  export type ContratoUncheckedUpdateManyWithoutPropiedadNestedInput = {
    create?: XOR<ContratoCreateWithoutPropiedadInput, ContratoUncheckedCreateWithoutPropiedadInput> | ContratoCreateWithoutPropiedadInput[] | ContratoUncheckedCreateWithoutPropiedadInput[]
    connectOrCreate?: ContratoCreateOrConnectWithoutPropiedadInput | ContratoCreateOrConnectWithoutPropiedadInput[]
    upsert?: ContratoUpsertWithWhereUniqueWithoutPropiedadInput | ContratoUpsertWithWhereUniqueWithoutPropiedadInput[]
    createMany?: ContratoCreateManyPropiedadInputEnvelope
    set?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    disconnect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    delete?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    connect?: ContratoWhereUniqueInput | ContratoWhereUniqueInput[]
    update?: ContratoUpdateWithWhereUniqueWithoutPropiedadInput | ContratoUpdateWithWhereUniqueWithoutPropiedadInput[]
    updateMany?: ContratoUpdateManyWithWhereWithoutPropiedadInput | ContratoUpdateManyWithWhereWithoutPropiedadInput[]
    deleteMany?: ContratoScalarWhereInput | ContratoScalarWhereInput[]
  }

  export type ServicioUncheckedUpdateManyWithoutPropiedadNestedInput = {
    create?: XOR<ServicioCreateWithoutPropiedadInput, ServicioUncheckedCreateWithoutPropiedadInput> | ServicioCreateWithoutPropiedadInput[] | ServicioUncheckedCreateWithoutPropiedadInput[]
    connectOrCreate?: ServicioCreateOrConnectWithoutPropiedadInput | ServicioCreateOrConnectWithoutPropiedadInput[]
    upsert?: ServicioUpsertWithWhereUniqueWithoutPropiedadInput | ServicioUpsertWithWhereUniqueWithoutPropiedadInput[]
    createMany?: ServicioCreateManyPropiedadInputEnvelope
    set?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
    disconnect?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
    delete?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
    connect?: ServicioWhereUniqueInput | ServicioWhereUniqueInput[]
    update?: ServicioUpdateWithWhereUniqueWithoutPropiedadInput | ServicioUpdateWithWhereUniqueWithoutPropiedadInput[]
    updateMany?: ServicioUpdateManyWithWhereWithoutPropiedadInput | ServicioUpdateManyWithWhereWithoutPropiedadInput[]
    deleteMany?: ServicioScalarWhereInput | ServicioScalarWhereInput[]
  }

  export type PropiedadCreateNestedOneWithoutContratosInput = {
    create?: XOR<PropiedadCreateWithoutContratosInput, PropiedadUncheckedCreateWithoutContratosInput>
    connectOrCreate?: PropiedadCreateOrConnectWithoutContratosInput
    connect?: PropiedadWhereUniqueInput
  }

  export type InquilinoCreateNestedOneWithoutContratosInput = {
    create?: XOR<InquilinoCreateWithoutContratosInput, InquilinoUncheckedCreateWithoutContratosInput>
    connectOrCreate?: InquilinoCreateOrConnectWithoutContratosInput
    connect?: InquilinoWhereUniqueInput
  }

  export type PagoCreateNestedManyWithoutContratoInput = {
    create?: XOR<PagoCreateWithoutContratoInput, PagoUncheckedCreateWithoutContratoInput> | PagoCreateWithoutContratoInput[] | PagoUncheckedCreateWithoutContratoInput[]
    connectOrCreate?: PagoCreateOrConnectWithoutContratoInput | PagoCreateOrConnectWithoutContratoInput[]
    createMany?: PagoCreateManyContratoInputEnvelope
    connect?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
  }

  export type PagoUncheckedCreateNestedManyWithoutContratoInput = {
    create?: XOR<PagoCreateWithoutContratoInput, PagoUncheckedCreateWithoutContratoInput> | PagoCreateWithoutContratoInput[] | PagoUncheckedCreateWithoutContratoInput[]
    connectOrCreate?: PagoCreateOrConnectWithoutContratoInput | PagoCreateOrConnectWithoutContratoInput[]
    createMany?: PagoCreateManyContratoInputEnvelope
    connect?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PropiedadUpdateOneRequiredWithoutContratosNestedInput = {
    create?: XOR<PropiedadCreateWithoutContratosInput, PropiedadUncheckedCreateWithoutContratosInput>
    connectOrCreate?: PropiedadCreateOrConnectWithoutContratosInput
    upsert?: PropiedadUpsertWithoutContratosInput
    connect?: PropiedadWhereUniqueInput
    update?: XOR<XOR<PropiedadUpdateToOneWithWhereWithoutContratosInput, PropiedadUpdateWithoutContratosInput>, PropiedadUncheckedUpdateWithoutContratosInput>
  }

  export type InquilinoUpdateOneRequiredWithoutContratosNestedInput = {
    create?: XOR<InquilinoCreateWithoutContratosInput, InquilinoUncheckedCreateWithoutContratosInput>
    connectOrCreate?: InquilinoCreateOrConnectWithoutContratosInput
    upsert?: InquilinoUpsertWithoutContratosInput
    connect?: InquilinoWhereUniqueInput
    update?: XOR<XOR<InquilinoUpdateToOneWithWhereWithoutContratosInput, InquilinoUpdateWithoutContratosInput>, InquilinoUncheckedUpdateWithoutContratosInput>
  }

  export type PagoUpdateManyWithoutContratoNestedInput = {
    create?: XOR<PagoCreateWithoutContratoInput, PagoUncheckedCreateWithoutContratoInput> | PagoCreateWithoutContratoInput[] | PagoUncheckedCreateWithoutContratoInput[]
    connectOrCreate?: PagoCreateOrConnectWithoutContratoInput | PagoCreateOrConnectWithoutContratoInput[]
    upsert?: PagoUpsertWithWhereUniqueWithoutContratoInput | PagoUpsertWithWhereUniqueWithoutContratoInput[]
    createMany?: PagoCreateManyContratoInputEnvelope
    set?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
    disconnect?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
    delete?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
    connect?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
    update?: PagoUpdateWithWhereUniqueWithoutContratoInput | PagoUpdateWithWhereUniqueWithoutContratoInput[]
    updateMany?: PagoUpdateManyWithWhereWithoutContratoInput | PagoUpdateManyWithWhereWithoutContratoInput[]
    deleteMany?: PagoScalarWhereInput | PagoScalarWhereInput[]
  }

  export type PagoUncheckedUpdateManyWithoutContratoNestedInput = {
    create?: XOR<PagoCreateWithoutContratoInput, PagoUncheckedCreateWithoutContratoInput> | PagoCreateWithoutContratoInput[] | PagoUncheckedCreateWithoutContratoInput[]
    connectOrCreate?: PagoCreateOrConnectWithoutContratoInput | PagoCreateOrConnectWithoutContratoInput[]
    upsert?: PagoUpsertWithWhereUniqueWithoutContratoInput | PagoUpsertWithWhereUniqueWithoutContratoInput[]
    createMany?: PagoCreateManyContratoInputEnvelope
    set?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
    disconnect?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
    delete?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
    connect?: PagoWhereUniqueInput | PagoWhereUniqueInput[]
    update?: PagoUpdateWithWhereUniqueWithoutContratoInput | PagoUpdateWithWhereUniqueWithoutContratoInput[]
    updateMany?: PagoUpdateManyWithWhereWithoutContratoInput | PagoUpdateManyWithWhereWithoutContratoInput[]
    deleteMany?: PagoScalarWhereInput | PagoScalarWhereInput[]
  }

  export type ContratoCreateNestedOneWithoutPagosInput = {
    create?: XOR<ContratoCreateWithoutPagosInput, ContratoUncheckedCreateWithoutPagosInput>
    connectOrCreate?: ContratoCreateOrConnectWithoutPagosInput
    connect?: ContratoWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ContratoUpdateOneRequiredWithoutPagosNestedInput = {
    create?: XOR<ContratoCreateWithoutPagosInput, ContratoUncheckedCreateWithoutPagosInput>
    connectOrCreate?: ContratoCreateOrConnectWithoutPagosInput
    upsert?: ContratoUpsertWithoutPagosInput
    connect?: ContratoWhereUniqueInput
    update?: XOR<XOR<ContratoUpdateToOneWithWhereWithoutPagosInput, ContratoUpdateWithoutPagosInput>, ContratoUncheckedUpdateWithoutPagosInput>
  }

  export type PropiedadCreateNestedOneWithoutServiciosInput = {
    create?: XOR<PropiedadCreateWithoutServiciosInput, PropiedadUncheckedCreateWithoutServiciosInput>
    connectOrCreate?: PropiedadCreateOrConnectWithoutServiciosInput
    connect?: PropiedadWhereUniqueInput
  }

  export type PropiedadUpdateOneRequiredWithoutServiciosNestedInput = {
    create?: XOR<PropiedadCreateWithoutServiciosInput, PropiedadUncheckedCreateWithoutServiciosInput>
    connectOrCreate?: PropiedadCreateOrConnectWithoutServiciosInput
    upsert?: PropiedadUpsertWithoutServiciosInput
    connect?: PropiedadWhereUniqueInput
    update?: XOR<XOR<PropiedadUpdateToOneWithWhereWithoutServiciosInput, PropiedadUpdateWithoutServiciosInput>, PropiedadUncheckedUpdateWithoutServiciosInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type PropiedadCreateWithoutPropietarioInput = {
    direccion: string
    ciudad: string
    contratos?: ContratoCreateNestedManyWithoutPropiedadInput
    servicios?: ServicioCreateNestedManyWithoutPropiedadInput
  }

  export type PropiedadUncheckedCreateWithoutPropietarioInput = {
    id?: number
    direccion: string
    ciudad: string
    contratos?: ContratoUncheckedCreateNestedManyWithoutPropiedadInput
    servicios?: ServicioUncheckedCreateNestedManyWithoutPropiedadInput
  }

  export type PropiedadCreateOrConnectWithoutPropietarioInput = {
    where: PropiedadWhereUniqueInput
    create: XOR<PropiedadCreateWithoutPropietarioInput, PropiedadUncheckedCreateWithoutPropietarioInput>
  }

  export type PropiedadCreateManyPropietarioInputEnvelope = {
    data: PropiedadCreateManyPropietarioInput | PropiedadCreateManyPropietarioInput[]
    skipDuplicates?: boolean
  }

  export type PropiedadUpsertWithWhereUniqueWithoutPropietarioInput = {
    where: PropiedadWhereUniqueInput
    update: XOR<PropiedadUpdateWithoutPropietarioInput, PropiedadUncheckedUpdateWithoutPropietarioInput>
    create: XOR<PropiedadCreateWithoutPropietarioInput, PropiedadUncheckedCreateWithoutPropietarioInput>
  }

  export type PropiedadUpdateWithWhereUniqueWithoutPropietarioInput = {
    where: PropiedadWhereUniqueInput
    data: XOR<PropiedadUpdateWithoutPropietarioInput, PropiedadUncheckedUpdateWithoutPropietarioInput>
  }

  export type PropiedadUpdateManyWithWhereWithoutPropietarioInput = {
    where: PropiedadScalarWhereInput
    data: XOR<PropiedadUpdateManyMutationInput, PropiedadUncheckedUpdateManyWithoutPropietarioInput>
  }

  export type PropiedadScalarWhereInput = {
    AND?: PropiedadScalarWhereInput | PropiedadScalarWhereInput[]
    OR?: PropiedadScalarWhereInput[]
    NOT?: PropiedadScalarWhereInput | PropiedadScalarWhereInput[]
    id?: IntFilter<"Propiedad"> | number
    direccion?: StringFilter<"Propiedad"> | string
    ciudad?: StringFilter<"Propiedad"> | string
    propietarioId?: IntFilter<"Propiedad"> | number
  }

  export type ContratoCreateWithoutInquilinoInput = {
    fechaInicio: Date | string
    fechaFin: Date | string
    propiedad: PropiedadCreateNestedOneWithoutContratosInput
    pagos?: PagoCreateNestedManyWithoutContratoInput
  }

  export type ContratoUncheckedCreateWithoutInquilinoInput = {
    id?: number
    fechaInicio: Date | string
    fechaFin: Date | string
    propiedadId: number
    pagos?: PagoUncheckedCreateNestedManyWithoutContratoInput
  }

  export type ContratoCreateOrConnectWithoutInquilinoInput = {
    where: ContratoWhereUniqueInput
    create: XOR<ContratoCreateWithoutInquilinoInput, ContratoUncheckedCreateWithoutInquilinoInput>
  }

  export type ContratoCreateManyInquilinoInputEnvelope = {
    data: ContratoCreateManyInquilinoInput | ContratoCreateManyInquilinoInput[]
    skipDuplicates?: boolean
  }

  export type ContratoUpsertWithWhereUniqueWithoutInquilinoInput = {
    where: ContratoWhereUniqueInput
    update: XOR<ContratoUpdateWithoutInquilinoInput, ContratoUncheckedUpdateWithoutInquilinoInput>
    create: XOR<ContratoCreateWithoutInquilinoInput, ContratoUncheckedCreateWithoutInquilinoInput>
  }

  export type ContratoUpdateWithWhereUniqueWithoutInquilinoInput = {
    where: ContratoWhereUniqueInput
    data: XOR<ContratoUpdateWithoutInquilinoInput, ContratoUncheckedUpdateWithoutInquilinoInput>
  }

  export type ContratoUpdateManyWithWhereWithoutInquilinoInput = {
    where: ContratoScalarWhereInput
    data: XOR<ContratoUpdateManyMutationInput, ContratoUncheckedUpdateManyWithoutInquilinoInput>
  }

  export type ContratoScalarWhereInput = {
    AND?: ContratoScalarWhereInput | ContratoScalarWhereInput[]
    OR?: ContratoScalarWhereInput[]
    NOT?: ContratoScalarWhereInput | ContratoScalarWhereInput[]
    id?: IntFilter<"Contrato"> | number
    fechaInicio?: DateTimeFilter<"Contrato"> | Date | string
    fechaFin?: DateTimeFilter<"Contrato"> | Date | string
    propiedadId?: IntFilter<"Contrato"> | number
    inquilinoId?: IntFilter<"Contrato"> | number
  }

  export type PropietarioCreateWithoutPropiedadesInput = {
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
  }

  export type PropietarioUncheckedCreateWithoutPropiedadesInput = {
    id?: number
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
  }

  export type PropietarioCreateOrConnectWithoutPropiedadesInput = {
    where: PropietarioWhereUniqueInput
    create: XOR<PropietarioCreateWithoutPropiedadesInput, PropietarioUncheckedCreateWithoutPropiedadesInput>
  }

  export type ContratoCreateWithoutPropiedadInput = {
    fechaInicio: Date | string
    fechaFin: Date | string
    inquilino: InquilinoCreateNestedOneWithoutContratosInput
    pagos?: PagoCreateNestedManyWithoutContratoInput
  }

  export type ContratoUncheckedCreateWithoutPropiedadInput = {
    id?: number
    fechaInicio: Date | string
    fechaFin: Date | string
    inquilinoId: number
    pagos?: PagoUncheckedCreateNestedManyWithoutContratoInput
  }

  export type ContratoCreateOrConnectWithoutPropiedadInput = {
    where: ContratoWhereUniqueInput
    create: XOR<ContratoCreateWithoutPropiedadInput, ContratoUncheckedCreateWithoutPropiedadInput>
  }

  export type ContratoCreateManyPropiedadInputEnvelope = {
    data: ContratoCreateManyPropiedadInput | ContratoCreateManyPropiedadInput[]
    skipDuplicates?: boolean
  }

  export type ServicioCreateWithoutPropiedadInput = {
    nombre: string
    descripcion?: string | null
    costo: number
  }

  export type ServicioUncheckedCreateWithoutPropiedadInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    costo: number
  }

  export type ServicioCreateOrConnectWithoutPropiedadInput = {
    where: ServicioWhereUniqueInput
    create: XOR<ServicioCreateWithoutPropiedadInput, ServicioUncheckedCreateWithoutPropiedadInput>
  }

  export type ServicioCreateManyPropiedadInputEnvelope = {
    data: ServicioCreateManyPropiedadInput | ServicioCreateManyPropiedadInput[]
    skipDuplicates?: boolean
  }

  export type PropietarioUpsertWithoutPropiedadesInput = {
    update: XOR<PropietarioUpdateWithoutPropiedadesInput, PropietarioUncheckedUpdateWithoutPropiedadesInput>
    create: XOR<PropietarioCreateWithoutPropiedadesInput, PropietarioUncheckedCreateWithoutPropiedadesInput>
    where?: PropietarioWhereInput
  }

  export type PropietarioUpdateToOneWithWhereWithoutPropiedadesInput = {
    where?: PropietarioWhereInput
    data: XOR<PropietarioUpdateWithoutPropiedadesInput, PropietarioUncheckedUpdateWithoutPropiedadesInput>
  }

  export type PropietarioUpdateWithoutPropiedadesInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PropietarioUncheckedUpdateWithoutPropiedadesInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ContratoUpsertWithWhereUniqueWithoutPropiedadInput = {
    where: ContratoWhereUniqueInput
    update: XOR<ContratoUpdateWithoutPropiedadInput, ContratoUncheckedUpdateWithoutPropiedadInput>
    create: XOR<ContratoCreateWithoutPropiedadInput, ContratoUncheckedCreateWithoutPropiedadInput>
  }

  export type ContratoUpdateWithWhereUniqueWithoutPropiedadInput = {
    where: ContratoWhereUniqueInput
    data: XOR<ContratoUpdateWithoutPropiedadInput, ContratoUncheckedUpdateWithoutPropiedadInput>
  }

  export type ContratoUpdateManyWithWhereWithoutPropiedadInput = {
    where: ContratoScalarWhereInput
    data: XOR<ContratoUpdateManyMutationInput, ContratoUncheckedUpdateManyWithoutPropiedadInput>
  }

  export type ServicioUpsertWithWhereUniqueWithoutPropiedadInput = {
    where: ServicioWhereUniqueInput
    update: XOR<ServicioUpdateWithoutPropiedadInput, ServicioUncheckedUpdateWithoutPropiedadInput>
    create: XOR<ServicioCreateWithoutPropiedadInput, ServicioUncheckedCreateWithoutPropiedadInput>
  }

  export type ServicioUpdateWithWhereUniqueWithoutPropiedadInput = {
    where: ServicioWhereUniqueInput
    data: XOR<ServicioUpdateWithoutPropiedadInput, ServicioUncheckedUpdateWithoutPropiedadInput>
  }

  export type ServicioUpdateManyWithWhereWithoutPropiedadInput = {
    where: ServicioScalarWhereInput
    data: XOR<ServicioUpdateManyMutationInput, ServicioUncheckedUpdateManyWithoutPropiedadInput>
  }

  export type ServicioScalarWhereInput = {
    AND?: ServicioScalarWhereInput | ServicioScalarWhereInput[]
    OR?: ServicioScalarWhereInput[]
    NOT?: ServicioScalarWhereInput | ServicioScalarWhereInput[]
    id?: IntFilter<"Servicio"> | number
    nombre?: StringFilter<"Servicio"> | string
    descripcion?: StringNullableFilter<"Servicio"> | string | null
    costo?: FloatFilter<"Servicio"> | number
    propiedadId?: IntFilter<"Servicio"> | number
  }

  export type PropiedadCreateWithoutContratosInput = {
    direccion: string
    ciudad: string
    propietario: PropietarioCreateNestedOneWithoutPropiedadesInput
    servicios?: ServicioCreateNestedManyWithoutPropiedadInput
  }

  export type PropiedadUncheckedCreateWithoutContratosInput = {
    id?: number
    direccion: string
    ciudad: string
    propietarioId: number
    servicios?: ServicioUncheckedCreateNestedManyWithoutPropiedadInput
  }

  export type PropiedadCreateOrConnectWithoutContratosInput = {
    where: PropiedadWhereUniqueInput
    create: XOR<PropiedadCreateWithoutContratosInput, PropiedadUncheckedCreateWithoutContratosInput>
  }

  export type InquilinoCreateWithoutContratosInput = {
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
  }

  export type InquilinoUncheckedCreateWithoutContratosInput = {
    id?: number
    nombre: string
    apellido: string
    email: string
    telefono?: string | null
  }

  export type InquilinoCreateOrConnectWithoutContratosInput = {
    where: InquilinoWhereUniqueInput
    create: XOR<InquilinoCreateWithoutContratosInput, InquilinoUncheckedCreateWithoutContratosInput>
  }

  export type PagoCreateWithoutContratoInput = {
    fecha: Date | string
    monto: number
  }

  export type PagoUncheckedCreateWithoutContratoInput = {
    id?: number
    fecha: Date | string
    monto: number
  }

  export type PagoCreateOrConnectWithoutContratoInput = {
    where: PagoWhereUniqueInput
    create: XOR<PagoCreateWithoutContratoInput, PagoUncheckedCreateWithoutContratoInput>
  }

  export type PagoCreateManyContratoInputEnvelope = {
    data: PagoCreateManyContratoInput | PagoCreateManyContratoInput[]
    skipDuplicates?: boolean
  }

  export type PropiedadUpsertWithoutContratosInput = {
    update: XOR<PropiedadUpdateWithoutContratosInput, PropiedadUncheckedUpdateWithoutContratosInput>
    create: XOR<PropiedadCreateWithoutContratosInput, PropiedadUncheckedCreateWithoutContratosInput>
    where?: PropiedadWhereInput
  }

  export type PropiedadUpdateToOneWithWhereWithoutContratosInput = {
    where?: PropiedadWhereInput
    data: XOR<PropiedadUpdateWithoutContratosInput, PropiedadUncheckedUpdateWithoutContratosInput>
  }

  export type PropiedadUpdateWithoutContratosInput = {
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    propietario?: PropietarioUpdateOneRequiredWithoutPropiedadesNestedInput
    servicios?: ServicioUpdateManyWithoutPropiedadNestedInput
  }

  export type PropiedadUncheckedUpdateWithoutContratosInput = {
    id?: IntFieldUpdateOperationsInput | number
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    propietarioId?: IntFieldUpdateOperationsInput | number
    servicios?: ServicioUncheckedUpdateManyWithoutPropiedadNestedInput
  }

  export type InquilinoUpsertWithoutContratosInput = {
    update: XOR<InquilinoUpdateWithoutContratosInput, InquilinoUncheckedUpdateWithoutContratosInput>
    create: XOR<InquilinoCreateWithoutContratosInput, InquilinoUncheckedCreateWithoutContratosInput>
    where?: InquilinoWhereInput
  }

  export type InquilinoUpdateToOneWithWhereWithoutContratosInput = {
    where?: InquilinoWhereInput
    data: XOR<InquilinoUpdateWithoutContratosInput, InquilinoUncheckedUpdateWithoutContratosInput>
  }

  export type InquilinoUpdateWithoutContratosInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InquilinoUncheckedUpdateWithoutContratosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PagoUpsertWithWhereUniqueWithoutContratoInput = {
    where: PagoWhereUniqueInput
    update: XOR<PagoUpdateWithoutContratoInput, PagoUncheckedUpdateWithoutContratoInput>
    create: XOR<PagoCreateWithoutContratoInput, PagoUncheckedCreateWithoutContratoInput>
  }

  export type PagoUpdateWithWhereUniqueWithoutContratoInput = {
    where: PagoWhereUniqueInput
    data: XOR<PagoUpdateWithoutContratoInput, PagoUncheckedUpdateWithoutContratoInput>
  }

  export type PagoUpdateManyWithWhereWithoutContratoInput = {
    where: PagoScalarWhereInput
    data: XOR<PagoUpdateManyMutationInput, PagoUncheckedUpdateManyWithoutContratoInput>
  }

  export type PagoScalarWhereInput = {
    AND?: PagoScalarWhereInput | PagoScalarWhereInput[]
    OR?: PagoScalarWhereInput[]
    NOT?: PagoScalarWhereInput | PagoScalarWhereInput[]
    id?: IntFilter<"Pago"> | number
    fecha?: DateTimeFilter<"Pago"> | Date | string
    monto?: FloatFilter<"Pago"> | number
    contratoId?: IntFilter<"Pago"> | number
  }

  export type ContratoCreateWithoutPagosInput = {
    fechaInicio: Date | string
    fechaFin: Date | string
    propiedad: PropiedadCreateNestedOneWithoutContratosInput
    inquilino: InquilinoCreateNestedOneWithoutContratosInput
  }

  export type ContratoUncheckedCreateWithoutPagosInput = {
    id?: number
    fechaInicio: Date | string
    fechaFin: Date | string
    propiedadId: number
    inquilinoId: number
  }

  export type ContratoCreateOrConnectWithoutPagosInput = {
    where: ContratoWhereUniqueInput
    create: XOR<ContratoCreateWithoutPagosInput, ContratoUncheckedCreateWithoutPagosInput>
  }

  export type ContratoUpsertWithoutPagosInput = {
    update: XOR<ContratoUpdateWithoutPagosInput, ContratoUncheckedUpdateWithoutPagosInput>
    create: XOR<ContratoCreateWithoutPagosInput, ContratoUncheckedCreateWithoutPagosInput>
    where?: ContratoWhereInput
  }

  export type ContratoUpdateToOneWithWhereWithoutPagosInput = {
    where?: ContratoWhereInput
    data: XOR<ContratoUpdateWithoutPagosInput, ContratoUncheckedUpdateWithoutPagosInput>
  }

  export type ContratoUpdateWithoutPagosInput = {
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    propiedad?: PropiedadUpdateOneRequiredWithoutContratosNestedInput
    inquilino?: InquilinoUpdateOneRequiredWithoutContratosNestedInput
  }

  export type ContratoUncheckedUpdateWithoutPagosInput = {
    id?: IntFieldUpdateOperationsInput | number
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    propiedadId?: IntFieldUpdateOperationsInput | number
    inquilinoId?: IntFieldUpdateOperationsInput | number
  }

  export type PropiedadCreateWithoutServiciosInput = {
    direccion: string
    ciudad: string
    propietario: PropietarioCreateNestedOneWithoutPropiedadesInput
    contratos?: ContratoCreateNestedManyWithoutPropiedadInput
  }

  export type PropiedadUncheckedCreateWithoutServiciosInput = {
    id?: number
    direccion: string
    ciudad: string
    propietarioId: number
    contratos?: ContratoUncheckedCreateNestedManyWithoutPropiedadInput
  }

  export type PropiedadCreateOrConnectWithoutServiciosInput = {
    where: PropiedadWhereUniqueInput
    create: XOR<PropiedadCreateWithoutServiciosInput, PropiedadUncheckedCreateWithoutServiciosInput>
  }

  export type PropiedadUpsertWithoutServiciosInput = {
    update: XOR<PropiedadUpdateWithoutServiciosInput, PropiedadUncheckedUpdateWithoutServiciosInput>
    create: XOR<PropiedadCreateWithoutServiciosInput, PropiedadUncheckedCreateWithoutServiciosInput>
    where?: PropiedadWhereInput
  }

  export type PropiedadUpdateToOneWithWhereWithoutServiciosInput = {
    where?: PropiedadWhereInput
    data: XOR<PropiedadUpdateWithoutServiciosInput, PropiedadUncheckedUpdateWithoutServiciosInput>
  }

  export type PropiedadUpdateWithoutServiciosInput = {
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    propietario?: PropietarioUpdateOneRequiredWithoutPropiedadesNestedInput
    contratos?: ContratoUpdateManyWithoutPropiedadNestedInput
  }

  export type PropiedadUncheckedUpdateWithoutServiciosInput = {
    id?: IntFieldUpdateOperationsInput | number
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    propietarioId?: IntFieldUpdateOperationsInput | number
    contratos?: ContratoUncheckedUpdateManyWithoutPropiedadNestedInput
  }

  export type PropiedadCreateManyPropietarioInput = {
    id?: number
    direccion: string
    ciudad: string
  }

  export type PropiedadUpdateWithoutPropietarioInput = {
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    contratos?: ContratoUpdateManyWithoutPropiedadNestedInput
    servicios?: ServicioUpdateManyWithoutPropiedadNestedInput
  }

  export type PropiedadUncheckedUpdateWithoutPropietarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
    contratos?: ContratoUncheckedUpdateManyWithoutPropiedadNestedInput
    servicios?: ServicioUncheckedUpdateManyWithoutPropiedadNestedInput
  }

  export type PropiedadUncheckedUpdateManyWithoutPropietarioInput = {
    id?: IntFieldUpdateOperationsInput | number
    direccion?: StringFieldUpdateOperationsInput | string
    ciudad?: StringFieldUpdateOperationsInput | string
  }

  export type ContratoCreateManyInquilinoInput = {
    id?: number
    fechaInicio: Date | string
    fechaFin: Date | string
    propiedadId: number
  }

  export type ContratoUpdateWithoutInquilinoInput = {
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    propiedad?: PropiedadUpdateOneRequiredWithoutContratosNestedInput
    pagos?: PagoUpdateManyWithoutContratoNestedInput
  }

  export type ContratoUncheckedUpdateWithoutInquilinoInput = {
    id?: IntFieldUpdateOperationsInput | number
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    propiedadId?: IntFieldUpdateOperationsInput | number
    pagos?: PagoUncheckedUpdateManyWithoutContratoNestedInput
  }

  export type ContratoUncheckedUpdateManyWithoutInquilinoInput = {
    id?: IntFieldUpdateOperationsInput | number
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    propiedadId?: IntFieldUpdateOperationsInput | number
  }

  export type ContratoCreateManyPropiedadInput = {
    id?: number
    fechaInicio: Date | string
    fechaFin: Date | string
    inquilinoId: number
  }

  export type ServicioCreateManyPropiedadInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    costo: number
  }

  export type ContratoUpdateWithoutPropiedadInput = {
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    inquilino?: InquilinoUpdateOneRequiredWithoutContratosNestedInput
    pagos?: PagoUpdateManyWithoutContratoNestedInput
  }

  export type ContratoUncheckedUpdateWithoutPropiedadInput = {
    id?: IntFieldUpdateOperationsInput | number
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    inquilinoId?: IntFieldUpdateOperationsInput | number
    pagos?: PagoUncheckedUpdateManyWithoutContratoNestedInput
  }

  export type ContratoUncheckedUpdateManyWithoutPropiedadInput = {
    id?: IntFieldUpdateOperationsInput | number
    fechaInicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechaFin?: DateTimeFieldUpdateOperationsInput | Date | string
    inquilinoId?: IntFieldUpdateOperationsInput | number
  }

  export type ServicioUpdateWithoutPropiedadInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    costo?: FloatFieldUpdateOperationsInput | number
  }

  export type ServicioUncheckedUpdateWithoutPropiedadInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    costo?: FloatFieldUpdateOperationsInput | number
  }

  export type ServicioUncheckedUpdateManyWithoutPropiedadInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    costo?: FloatFieldUpdateOperationsInput | number
  }

  export type PagoCreateManyContratoInput = {
    id?: number
    fecha: Date | string
    monto: number
  }

  export type PagoUpdateWithoutContratoInput = {
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    monto?: FloatFieldUpdateOperationsInput | number
  }

  export type PagoUncheckedUpdateWithoutContratoInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    monto?: FloatFieldUpdateOperationsInput | number
  }

  export type PagoUncheckedUpdateManyWithoutContratoInput = {
    id?: IntFieldUpdateOperationsInput | number
    fecha?: DateTimeFieldUpdateOperationsInput | Date | string
    monto?: FloatFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}