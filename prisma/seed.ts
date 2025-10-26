import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed de la base de datos...');

  // Limpiar datos existentes
  await prisma.jugador.deleteMany();
  await prisma.seleccion.deleteMany();

  // Crear selecciones
  const brasil = await prisma.seleccion.create({
    data: {
      pais: 'Brasil',
      confederacion: 'CONMEBOL',
      campeonatosMundiales: 5,
      escudoUrl: 'https://example.com/escudos/brasil.png',
    },
  });

  const argentina = await prisma.seleccion.create({
    data: {
      pais: 'Argentina',
      confederacion: 'CONMEBOL',
      campeonatosMundiales: 3,
      escudoUrl: 'https://example.com/escudos/argentina.png',
    },
  });

  const alemania = await prisma.seleccion.create({
    data: {
      pais: 'Alemania',
      confederacion: 'UEFA',
      campeonatosMundiales: 4,
      escudoUrl: 'https://example.com/escudos/alemania.png',
    },
  });

  const espana = await prisma.seleccion.create({
    data: {
      pais: 'España',
      confederacion: 'UEFA',
      campeonatosMundiales: 1,
      escudoUrl: 'https://example.com/escudos/espana.png',
    },
  });

  const mexico = await prisma.seleccion.create({
    data: {
      pais: 'México',
      confederacion: 'CONCACAF',
      campeonatosMundiales: 0,
      escudoUrl: 'https://example.com/escudos/mexico.png',
    },
  });

  // Crear jugadores para Brasil
  await prisma.jugador.createMany({
    data: [
      {
        nombre: 'Neymar Jr',
        edad: 32,
        seleccionId: brasil.id,
        imagenUrl: 'https://example.com/jugadores/neymar.png',
        dribbling: 92,
        velocidad: 89,
        regate: 94,
        fisico: 78,
        defensa: 36,
        pase: 85,
      },
      {
        nombre: 'Vinícius Jr',
        edad: 23,
        seleccionId: brasil.id,
        imagenUrl: 'https://example.com/jugadores/vinicius.png',
        dribbling: 90,
        velocidad: 95,
        regate: 88,
        fisico: 72,
        defensa: 32,
        pase: 79,
      },
      {
        nombre: 'Alisson Becker',
        edad: 31,
        seleccionId: brasil.id,
        imagenUrl: 'https://example.com/jugadores/alisson.png',
        dribbling: 45,
        velocidad: 58,
        regate: 40,
        fisico: 82,
        defensa: 88,
        pase: 75,
      },
    ],
  });

  // Crear jugadores para Argentina
  await prisma.jugador.createMany({
    data: [
      {
        nombre: 'Lionel Messi',
        edad: 37,
        seleccionId: argentina.id,
        imagenUrl: 'https://example.com/jugadores/messi.png',
        dribbling: 95,
        velocidad: 85,
        regate: 96,
        fisico: 70,
        defensa: 38,
        pase: 92,
      },
      {
        nombre: 'Julián Álvarez',
        edad: 24,
        seleccionId: argentina.id,
        imagenUrl: 'https://example.com/jugadores/julian.png',
        dribbling: 82,
        velocidad: 88,
        regate: 81,
        fisico: 75,
        defensa: 45,
        pase: 78,
      },
      {
        nombre: 'Emiliano Martínez',
        edad: 32,
        seleccionId: argentina.id,
        imagenUrl: 'https://example.com/jugadores/dibu.png',
        dribbling: 40,
        velocidad: 55,
        regate: 38,
        fisico: 85,
        defensa: 92,
        pase: 72,
      },
    ],
  });

  // Crear jugadores para Alemania
  await prisma.jugador.createMany({
    data: [
      {
        nombre: 'Jamal Musiala',
        edad: 21,
        seleccionId: alemania.id,
        imagenUrl: 'https://example.com/jugadores/musiala.png',
        dribbling: 88,
        velocidad: 84,
        regate: 86,
        fisico: 72,
        defensa: 42,
        pase: 83,
      },
      {
        nombre: 'Joshua Kimmich',
        edad: 29,
        seleccionId: alemania.id,
        imagenUrl: 'https://example.com/jugadores/kimmich.png',
        dribbling: 78,
        velocidad: 72,
        regate: 75,
        fisico: 77,
        defensa: 82,
        pase: 88,
      },
    ],
  });

  // Crear jugadores para España
  await prisma.jugador.createMany({
    data: [
      {
        nombre: 'Lamine Yamal',
        edad: 17,
        seleccionId: espana.id,
        imagenUrl: 'https://example.com/jugadores/yamal.png',
        dribbling: 89,
        velocidad: 91,
        regate: 87,
        fisico: 68,
        defensa: 35,
        pase: 80,
      },
      {
        nombre: 'Pedri',
        edad: 22,
        seleccionId: espana.id,
        imagenUrl: 'https://example.com/jugadores/pedri.png',
        dribbling: 85,
        velocidad: 78,
        regate: 84,
        fisico: 70,
        defensa: 65,
        pase: 90,
      },
    ],
  });

  // Crear jugadores para México
  await prisma.jugador.createMany({
    data: [
      {
        nombre: 'Hirving Lozano',
        edad: 29,
        seleccionId: mexico.id,
        imagenUrl: 'https://example.com/jugadores/lozano.png',
        dribbling: 82,
        velocidad: 90,
        regate: 80,
        fisico: 75,
        defensa: 40,
        pase: 76,
      },
      {
        nombre: 'Guillermo Ochoa',
        edad: 39,
        seleccionId: mexico.id,
        imagenUrl: 'https://example.com/jugadores/ochoa.png',
        dribbling: 38,
        velocidad: 52,
        regate: 35,
        fisico: 78,
        defensa: 85,
        pase: 68,
      },
    ],
  });

  console.log('Seed completado exitosamente!');
  console.log('Se crearon 5 selecciones y 12 jugadores');
}

main()
  .catch((e) => {
    console.error('Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
