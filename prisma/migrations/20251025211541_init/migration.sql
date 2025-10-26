-- CreateTable
CREATE TABLE "Seleccion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "pais" TEXT NOT NULL,
    "confederacion" TEXT NOT NULL,
    "campeonatosMundiales" INTEGER NOT NULL DEFAULT 0,
    "escudoUrl" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Jugador" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "edad" INTEGER NOT NULL,
    "seleccionId" INTEGER NOT NULL,
    "imagenUrl" TEXT NOT NULL,
    "dribbling" INTEGER NOT NULL DEFAULT 0,
    "velocidad" INTEGER NOT NULL DEFAULT 0,
    "regate" INTEGER NOT NULL DEFAULT 0,
    "fisico" INTEGER NOT NULL DEFAULT 0,
    "defensa" INTEGER NOT NULL DEFAULT 0,
    "pase" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Jugador_seleccionId_fkey" FOREIGN KEY ("seleccionId") REFERENCES "Seleccion" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Seleccion_pais_key" ON "Seleccion"("pais");
