/*
  Warnings:

  - Added the required column `updatedAt` to the `Pago` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TipoPago" AS ENUM ('ALQUILER', 'SERVICIO', 'OTRO');

-- CreateEnum
CREATE TYPE "EstadoPago" AS ENUM ('PENDIENTE', 'PAGADO', 'VENCIDO');

-- CreateEnum
CREATE TYPE "EstadoRendicion" AS ENUM ('BORRADOR', 'GENERADA', 'ENVIADA', 'PAGADA');

-- AlterTable
ALTER TABLE "ContratoServicio" ADD COLUMN     "pagadoPor" TEXT NOT NULL DEFAULT 'inmobiliaria';

-- AlterTable
ALTER TABLE "Pago" ADD COLUMN     "concepto" TEXT,
ADD COLUMN     "estado" "EstadoPago" NOT NULL DEFAULT 'PENDIENTE',
ADD COLUMN     "servicioId" INTEGER,
ADD COLUMN     "tipo" "TipoPago" NOT NULL DEFAULT 'ALQUILER',
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "Rendicion" (
    "id" SERIAL NOT NULL,
    "periodo" TIMESTAMP(3) NOT NULL,
    "mesAnio" TEXT NOT NULL,
    "montoAlquiler" DOUBLE PRECISION NOT NULL,
    "montoServicios" DOUBLE PRECISION NOT NULL,
    "comision" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "montoTotal" DOUBLE PRECISION NOT NULL,
    "estado" "EstadoRendicion" NOT NULL DEFAULT 'BORRADOR',
    "fechaGeneracion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fechaPago" TIMESTAMP(3),
    "observaciones" TEXT,
    "contratoId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Rendicion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DetalleServicioRendicion" (
    "id" SERIAL NOT NULL,
    "rendicionId" INTEGER NOT NULL,
    "nombreServicio" TEXT NOT NULL,
    "monto" DOUBLE PRECISION NOT NULL,
    "comprobante" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DetalleServicioRendicion_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Rendicion_contratoId_periodo_key" ON "Rendicion"("contratoId", "periodo");

-- AddForeignKey
ALTER TABLE "Rendicion" ADD CONSTRAINT "Rendicion_contratoId_fkey" FOREIGN KEY ("contratoId") REFERENCES "Contrato"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DetalleServicioRendicion" ADD CONSTRAINT "DetalleServicioRendicion_rendicionId_fkey" FOREIGN KEY ("rendicionId") REFERENCES "Rendicion"("id") ON DELETE CASCADE ON UPDATE CASCADE;
