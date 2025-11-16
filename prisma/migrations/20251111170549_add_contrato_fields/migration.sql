/*
  Warnings:

  - Added the required column `montoMensual` to the `Contrato` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Contrato` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Contrato" ADD COLUMN     "activo" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "diaVencimiento" INTEGER NOT NULL DEFAULT 10,
ADD COLUMN     "incrementoAnual" DOUBLE PRECISION,
ADD COLUMN     "montoMensual" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "observaciones" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Pago" ADD COLUMN     "comprobante" TEXT,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "metodoPago" TEXT,
ADD COLUMN     "observaciones" TEXT;

-- AlterTable
ALTER TABLE "Servicio" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "ContratoServicio" (
    "id" SERIAL NOT NULL,
    "contratoId" INTEGER NOT NULL,
    "servicioId" INTEGER NOT NULL,
    "incluido" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContratoServicio_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ContratoServicio" ADD CONSTRAINT "ContratoServicio_contratoId_fkey" FOREIGN KEY ("contratoId") REFERENCES "Contrato"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ContratoServicio" ADD CONSTRAINT "ContratoServicio_servicioId_fkey" FOREIGN KEY ("servicioId") REFERENCES "Servicio"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
