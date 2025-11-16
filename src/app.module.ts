import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { PrismaModule } from './prisma/prisma.module';
import { PropietarioModule } from './propietario/propietario.module';
import { InquilinoModule } from './inquilino/inquilino.module';
import { PropiedadModule } from './propiedad/propiedad.module';
import { ServicioModule } from './servicio/servicio.module';
import { ContratoModule } from './contrato/contrato.module';
import { RendicionModule } from './rendicion/rendicion.module';
import { PagoModule } from './pago/pago.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
    }),
    PrismaModule,
    PropietarioModule,
    InquilinoModule,
    PropiedadModule,
    ServicioModule,
    ContratoModule,
    RendicionModule,
    PagoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
