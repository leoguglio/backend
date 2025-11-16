import { Module } from '@nestjs/common';
import { PagoService } from './pago.service';
import { PagoResolver } from './pago.resolver';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [PagoService, PagoResolver],
  exports: [PagoService],
})
export class PagoModule {}
