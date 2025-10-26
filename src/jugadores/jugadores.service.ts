import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class JugadoresService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.jugador.findMany({
      include: {
        seleccion: true,
      },
    });
  }

  async findOne(id: number) {
    const jugador = await this.prisma.jugador.findUnique({
      where: { id },
      include: {
        seleccion: true,
      },
    });

    if (!jugador) {
      throw new NotFoundException(`Jugador con ID ${id} no encontrado`);
    }

    return jugador;
  }
}
