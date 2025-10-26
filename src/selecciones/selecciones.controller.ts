import { Controller, Get, Param } from '@nestjs/common';
import { SeleccionesService } from './selecciones.service';

@Controller('selecciones')
export class SeleccionesController {
  constructor(private readonly seleccionesService: SeleccionesService) {}

  @Get()
  findAll() {
    return this.seleccionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.seleccionesService.findOne(+id);
  }

  @Get(':id/jugadores')
  findJugadores(@Param('id') id: string) {
    return this.seleccionesService.findJugadores(+id);
  }
}
