import { Module } from '@nestjs/common';
import { InquilinoService } from './inquilino.service';
import { InquilinoResolver } from './inquilino.resolver';

@Module({
  providers: [InquilinoService, InquilinoResolver],
  exports: [InquilinoService],
})
export class InquilinoModule {}
