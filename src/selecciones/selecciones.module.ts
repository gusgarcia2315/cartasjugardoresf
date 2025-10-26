import { Module } from '@nestjs/common';
import { SeleccionesService } from './selecciones.service';
import { SeleccionesController } from './selecciones.controller';

@Module({
  controllers: [SeleccionesController],
  providers: [SeleccionesService],
})
export class SeleccionesModule {}
