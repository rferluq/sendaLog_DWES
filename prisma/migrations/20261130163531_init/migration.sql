-- CreateEnum
CREATE TYPE "Dificultad" AS ENUM ('FACIL', 'MODERADA', 'DIFICIL');

-- CreateTable
CREATE TABLE "zonas" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "provincia" TEXT,
    "descripcion" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "zonas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rutas" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "distanciaKm" DOUBLE PRECISION NOT NULL,
    "desnivelM" INTEGER,
    "dificultad" "Dificultad" NOT NULL DEFAULT 'MODERADA',
    "fecha" TIMESTAMP(3),
    "descripcion" TEXT,
    "fotoUrl" TEXT,
    "fotoPublicId" TEXT,
    "zonaId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "rutas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "equipamiento" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "categoria" TEXT,
    "descripcion" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "equipamiento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_EquipamientoToRuta" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_EquipamientoToRuta_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_EquipamientoToRuta_B_index" ON "_EquipamientoToRuta"("B");

-- AddForeignKey
ALTER TABLE "rutas" ADD CONSTRAINT "rutas_zonaId_fkey" FOREIGN KEY ("zonaId") REFERENCES "zonas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EquipamientoToRuta" ADD CONSTRAINT "_EquipamientoToRuta_A_fkey" FOREIGN KEY ("A") REFERENCES "equipamiento"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_EquipamientoToRuta" ADD CONSTRAINT "_EquipamientoToRuta_B_fkey" FOREIGN KEY ("B") REFERENCES "rutas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
