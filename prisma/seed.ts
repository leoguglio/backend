import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Crear propietarios
  const propietario1 = await prisma.propietario.create({
    data: {
      nombre: 'Juan',
      apellido: 'Pérez',
      email: 'juan.perez@example.com',
      telefono: '123456789',
    },
  });

  const propietario2 = await prisma.propietario.create({
    data: {
      nombre: 'Ana',
      apellido: 'Gómez',
      email: 'ana.gomez@example.com',
      telefono: '987654321',
    },
  });

  // Crear propiedades
  const propiedad1 = await prisma.propiedad.create({
    data: {
      direccion: 'Calle Falsa 123',
      ciudad: 'Ciudad Ejemplo',
      propietarioId: propietario1.id,
    },
  });

  await prisma.propiedad.create({
    data: {
      direccion: 'Avenida Siempre Viva 742',
      ciudad: 'Ciudad Ejemplo',
      propietarioId: propietario2.id,
    },
  });

  // Crear inquilinos
  const inquilino1 = await prisma.inquilino.create({
    data: {
      nombre: 'Carlos',
      apellido: 'López',
      email: 'carlos.lopez@example.com',
      telefono: '111222333',
    },
  });

  // Crear contratos
  const contrato1 = await prisma.contrato.create({
    data: {
      fechaInicio: new Date('2025-01-01'),
      fechaFin: new Date('2025-12-31'),
      montoMensual: 50000,
      diaVencimiento: 10,
      incrementoAnual: 25,
      observaciones: 'Contrato de prueba',
      activo: true,
      propiedad: {
        connect: { id: propiedad1.id },
      },
      inquilino: {
        connect: { id: inquilino1.id },
      },
    },
  });

  // Crear pagos
  await prisma.pago.create({
    data: {
      fecha: new Date('2025-02-01'),
      monto: 500,
      contratoId: contrato1.id,
    },
  });

  console.log('Datos de prueba insertados correctamente.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
