import { Module } from '@nestjs/common';
import { RendicionService } from './rendicion.service';
import { RendicionResolver } from './rendicion.resolver';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [RendicionService, RendicionResolver],
  exports: [RendicionService],
})
export class RendicionModule {}
