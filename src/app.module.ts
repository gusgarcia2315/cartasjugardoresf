import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma.module';
import { SeleccionesModule } from './selecciones/selecciones.module';
import { JugadoresModule } from './jugadores/jugadores.module';

@Module({
  imports: [PrismaModule, SeleccionesModule, JugadoresModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
