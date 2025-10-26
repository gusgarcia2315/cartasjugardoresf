"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando nuevo seed de la base de datos...");

  await prisma.jugador.deleteMany();
  await prisma.seleccion.deleteMany();

  const brasil = await prisma.seleccion.create({
    data: {
      pais: "Brasil",
      confederacion: "CONMEBOL",
      campeonatosMundiales: 5,
      escudoUrl: "https://example.com/escudos/brasil.png",
    },
  });

  const argentina = await prisma.seleccion.create({
    data: {
      pais: "Argentina",
      confederacion: "CONMEBOL",
      campeonatosMundiales: 3,
      escudoUrl: "https://example.com/escudos/argentina.png",
    },
  });

  const alemania = await prisma.seleccion.create({
    data: {
      pais: "Alemania",
      confederacion: "UEFA",
      campeonatosMundiales: 4,
      escudoUrl: "https://example.com/escudos/alemania.png",
    },
  });

  const espana = await prisma.seleccion.create({
    data: {
      pais: "España",
      confederacion: "UEFA",
      campeonatosMundiales: 1,
      escudoUrl: "https://example.com/escudos/espana.png",
    },
  });

  const mexico = await prisma.seleccion.create({
    data: {
      pais: "México",
      confederacion: "CONCACAF",
      campeonatosMundiales: 0,
      escudoUrl: "https://example.com/escudos/mexico.png",
    },
  });

  // Jugadores de Brasil
  await prisma.jugador.createMany({
    data: [
      {
        nombre: "Rodrygo Goes",
        edad: 23,
        seleccionId: brasil.id,
        imagenUrl: "https://example.com/jugadores/rodrygo.png",
        dribbling: 88,
        velocidad: 91,
        regate: 87,
        fisico: 70,
        defensa: 38,
        pase: 83,
      },
      {
        nombre: "Casemiro",
        edad: 32,
        seleccionId: brasil.id,
        imagenUrl: "https://example.com/jugadores/casemiro.png",
        dribbling: 70,
        velocidad: 68,
        regate: 72,
        fisico: 85,
        defensa: 86,
        pase: 78,
      },
      {
        nombre: "Marquinhos",
        edad: 30,
        seleccionId: brasil.id,
        imagenUrl: "https://example.com/jugadores/marquinhos.png",
        dribbling: 60,
        velocidad: 73,
        regate: 58,
        fisico: 80,
        defensa: 88,
        pase: 75,
      },
    ],
  });

  // Jugadores de Argentina
  await prisma.jugador.createMany({
    data: [
      {
        nombre: "Ángel Di María",
        edad: 36,
        seleccionId: argentina.id,
        imagenUrl: "https://example.com/jugadores/dimaria.png",
        dribbling: 87,
        velocidad: 84,
        regate: 88,
        fisico: 69,
        defensa: 42,
        pase: 85,
      },
      {
        nombre: "Enzo Fernández",
        edad: 23,
        seleccionId: argentina.id,
        imagenUrl: "https://example.com/jugadores/enzo.png",
        dribbling: 78,
        velocidad: 75,
        regate: 80,
        fisico: 76,
        defensa: 70,
        pase: 84,
      },
      {
        nombre: "Cristian Romero",
        edad: 26,
        seleccionId: argentina.id,
        imagenUrl: "https://example.com/jugadores/romero.png",
        dribbling: 55,
        velocidad: 70,
        regate: 60,
        fisico: 82,
        defensa: 88,
        pase: 72,
      },
    ],
  });

  // Jugadores de Alemania
  await prisma.jugador.createMany({
    data: [
      {
        nombre: "Florian Wirtz",
        edad: 21,
        seleccionId: alemania.id,
        imagenUrl: "https://example.com/jugadores/wirtz.png",
        dribbling: 86,
        velocidad: 82,
        regate: 88,
        fisico: 70,
        defensa: 40,
        pase: 85,
      },
      {
        nombre: "Ilkay Gündogan",
        edad: 34,
        seleccionId: alemania.id,
        imagenUrl: "https://example.com/jugadores/gundogan.png",
        dribbling: 80,
        velocidad: 72,
        regate: 79,
        fisico: 75,
        defensa: 70,
        pase: 87,
      },
    ],
  });

  // Jugadores de España
  await prisma.jugador.createMany({
    data: [
      {
        nombre: "Gavi",
        edad: 21,
        seleccionId: espana.id,
        imagenUrl: "https://example.com/jugadores/gavi.png",
        dribbling: 82,
        velocidad: 78,
        regate: 80,
        fisico: 72,
        defensa: 68,
        pase: 83,
      },
      {
        nombre: "Fabián Ruiz",
        edad: 29,
        seleccionId: espana.id,
        imagenUrl: "https://example.com/jugadores/fabian.png",
        dribbling: 79,
        velocidad: 73,
        regate: 78,
        fisico: 74,
        defensa: 66,
        pase: 86,
      },
    ],
  });

  // Jugadores de México
  await prisma.jugador.createMany({
    data: [
      {
        nombre: "Edson Álvarez",
        edad: 27,
        seleccionId: mexico.id,
        imagenUrl: "https://example.com/jugadores/edson.png",
        dribbling: 70,
        velocidad: 73,
        regate: 72,
        fisico: 84,
        defensa: 82,
        pase: 76,
      },
      {
        nombre: "Santiago Giménez",
        edad: 24,
        seleccionId: mexico.id,
        imagenUrl: "https://example.com/jugadores/gimenez.png",
        dribbling: 77,
        velocidad: 82,
        regate: 75,
        fisico: 80,
        defensa: 45,
        pase: 74,
      },
    ],
  });

  console.log("Seed completado exitosamente!");
  console.log("Se crearon 5 selecciones y 12 jugadores (actualizados)");
}

main()
  .catch((e) => {
    console.error("Error durante el seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

