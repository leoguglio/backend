import { Module } from '@nestjs/common';
import { PropiedadService } from './propiedad.service';
import { PropiedadResolver } from './propiedad.resolver';

@Module({
  providers: [PropiedadService, PropiedadResolver],
  exports: [PropiedadService],
})
export class PropiedadModule {}
