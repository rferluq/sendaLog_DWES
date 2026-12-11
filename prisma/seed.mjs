import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Limpieza previa en orden seguro para poder re-ejecutar el seed en desarrollo
  await prisma.ruta.deleteMany();
  await prisma.zona.deleteMany();
  await prisma.equipamiento.deleteMany();

  // 1. Zonas naturales
  const subbetica = await prisma.zona.create({
    data: {
      nombre: "Parque Natural Sierras Subbéticas",
      provincia: "Córdoba",
      descripcion:
        "Macizo calizo con cañones, senderos entre encinares y miradores panorámicos.",
    },
  });

  const picos = await prisma.zona.create({
    data: {
      nombre: "Picos de Europa",
      provincia: "Asturias / Cantabria",
      descripcion:
        "Alta montaña cantábrica con desfiladeros, lagos glaciares y cumbres escarpadas.",
    },
  });

  const cazola = await prisma.zona.create({
    data: {
      nombre: "Sierra de Cazorla, Segura y Las Villas",
      provincia: "Jaén",
      descripcion:
        "El mayor espacio protegido de España, rico en nacimientos de ríos y pinares.",
    },
  });

  // 2. Equipamiento
  const botas = await prisma.equipamiento.create({
    data: {
      nombre: "Botas de montaña",
      categoria: "Calzado",
      descripcion:
        "Suela con buen agarre y sujeción de tobillo para terreno irregular.",
    },
  });

  const bastones = await prisma.equipamiento.create({
    data: {
      nombre: "Bastones de trekking",
      categoria: "Apoyo",
      descripcion:
        "Ayudan a repartir el esfuerzo en subidas y protegen las rodillas al bajar.",
    },
  });

  const hidratacion = await prisma.equipamiento.create({
    data: {
      nombre: "Mochila con 2 L de agua",
      categoria: "Hidratación",
      descripcion:
        "Reserva mínima recomendada para jornadas de media o larga duración.",
    },
  });

  const chubasquero = await prisma.equipamiento.create({
    data: {
      nombre: "Chubasquero cortavientos",
      categoria: "Ropa técnica",
      descripcion:
        "Protección ligera frente a lluvia repentina y viento en collados.",
    },
  });

  const frontal = await prisma.equipamiento.create({
    data: {
      nombre: "Linterna frontal",
      categoria: "Seguridad",
      descripcion:
        "Imprescindible si la ruta se alarga al atardecer o atraviesa túneles.",
    },
  });

  const proteccionSolar = await prisma.equipamiento.create({
    data: {
      nombre: "Gorra y protección solar",
      categoria: "Protección",
      descripcion: "Recomendada en tramos expuestos sin sombra.",
    },
  });

  // 3. Rutas con relaciones 1:N (zona) y N:M (equipamiento)
  await prisma.ruta.create({
    data: {
      titulo: "Sendero del Río Bailón",
      distanciaKm: 13.4,
      desnivelM: 420,
      dificultad: "MODERADA",
      fecha: new Date("2026-04-12T00:00:00.000Z"),
      descripcion:
        "Travesía clásica entre Zuheros y Cabra pasando por Las Chorreras y cañones kársticos.",
      zonaId: subbetica.id,
      equipamiento: {
        connect: [
          { id: botas.id },
          { id: hidratacion.id },
          { id: proteccionSolar.id },
        ],
      },
    },
  });

  await prisma.ruta.create({
    data: {
      titulo: "Ruta del Cares",
      distanciaKm: 21.8,
      desnivelM: 580,
      dificultad: "MODERADA",
      fecha: new Date("2026-06-20T00:00:00.000Z"),
      descripcion:
        "Impresionante garganta excavada en la roca entre Caín y Poncebos con pasos y túneles.",
      zonaId: picos.id,
      equipamiento: {
        connect: [
          { id: botas.id },
          { id: hidratacion.id },
          { id: chubasquero.id },
          { id: frontal.id },
        ],
      },
    },
  });

  await prisma.ruta.create({
    data: {
      titulo: "Ascensión al Pico Tiñosa",
      distanciaKm: 16.2,
      desnivelM: 960,
      dificultad: "DIFICIL",
      fecha: new Date("2026-05-03T00:00:00.000Z"),
      descripcion:
        "Subida exigente al techo de la provincia de Córdoba con vistas de 360 grados.",
      zonaId: subbetica.id,
      equipamiento: {
        connect: [
          { id: botas.id },
          { id: bastones.id },
          { id: hidratacion.id },
          { id: chubasquero.id },
        ],
      },
    },
  });

  await prisma.ruta.create({
    data: {
      titulo: "Sendero del Río Borosa",
      distanciaKm: 11.5,
      desnivelM: 290,
      dificultad: "FACIL",
      fecha: new Date("2026-03-18T00:00:00.000Z"),
      descripcion:
        "Paseo junto a aguas cristalinas, pasarelas de madera y saltos de agua hasta la Cerrada de Elías.",
      zonaId: cazola.id,
      equipamiento: {
        connect: [{ id: botas.id }, { id: hidratacion.id }],
      },
    },
  });

  console.log("Datos iniciales de SendaLog cargados correctamente.");
}

main()
  .catch((error) => {
    console.error("Error al ejecutar el seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
