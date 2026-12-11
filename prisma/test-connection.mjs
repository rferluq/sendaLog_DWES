import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const [totalZonas, totalRutas, totalEquipamiento, rutas] = await Promise.all([
    prisma.zona.count(),
    prisma.ruta.count(),
    prisma.equipamiento.count(),
    prisma.ruta.findMany({
      include: {
        zona: true,
        equipamiento: true,
      },
      orderBy: { id: "asc" },
    }),
  ]);

  console.log("Conexión a Neon + Prisma 7 verificada:");
  console.log(`- Zonas: ${totalZonas}`);
  console.log(`- Rutas: ${totalRutas}`);
  console.log(`- Equipamiento: ${totalEquipamiento}`);

  for (const ruta of rutas) {
    const zonaNombre = ruta.zona ? ruta.zona.nombre : "Sin zona";
    const equipo = ruta.equipamiento.map((e) => e.nombre).join(", ");
    console.log(
      `  • ${ruta.titulo} (${ruta.distanciaKm} km) | Zona: ${zonaNombre} | Equipo: [${equipo}]`,
    );
  }
}

main()
  .catch((error) => {
    console.error("Error de conexión con la base de datos:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
