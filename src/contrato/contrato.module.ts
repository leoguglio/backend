import { Module } from '@nestjs/common';
import { ContratoService } from './contrato.service';
import { ContratoResolver } from './contrato.resolver';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [ContratoService, ContratoResolver, PrismaService],
  exports: [ContratoService],
})
export class ContratoModule {}
