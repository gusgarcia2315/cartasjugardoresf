import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SeleccionesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.seleccion.findMany({
      include: {
        jugadores: true,
      },
    });
  }

  async findOne(id: number) {
    const seleccion = await this.prisma.seleccion.findUnique({
      where: { id },
      include: {
        jugadores: true,
      },
    });

    if (!seleccion) {
      throw new NotFoundException(`Selección con ID ${id} no encontrada`);
    }

    return seleccion;
  }

  async findJugadores(id: number) {
    const seleccion = await this.prisma.seleccion.findUnique({
      where: { id },
      include: {
        jugadores: true,
      },
    });

    if (!seleccion) {
      throw new NotFoundException(`Selección con ID ${id} no encontrada`);
    }

    return seleccion.jugadores;
  }
}
