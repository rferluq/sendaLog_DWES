import prisma from "@/lib/prisma";
import { cacheTag } from "next/cache";

export async function getZonas() {
  "use cache";
  cacheTag("zonas");

  return prisma.zona.findMany({
    include: {
      _count: {
        select: { rutas: true },
      },
      rutas: {
        select: { id: true, titulo: true },
      },
    },
    orderBy: { nombre: "asc" },
  });
}

export async function getZona(id) {
  "use cache";
  cacheTag("zonas", `zona:${id}`);

  if (Number.isNaN(id)) return null;

  return prisma.zona.findUnique({
    where: { id },
    include: {
      rutas: {
        include: {
          equipamiento: true,
        },
        orderBy: { titulo: "asc" },
      },
    },
  });
}

export async function getZonasIdNombre() {
  "use cache";
  cacheTag("zonas", "zonas:id-nombre");

  return prisma.zona.findMany({
    select: {
      id: true,
      nombre: true,
      provincia: true,
    },
    orderBy: { nombre: "asc" },
  });
}
