import prisma from "@/lib/prisma";
import { cacheTag } from "next/cache";

export async function getRutas() {
  "use cache";
  cacheTag("rutas");

  return prisma.ruta.findMany({
    include: {
      zona: true,
      equipamiento: {
        orderBy: { nombre: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getRuta(id) {
  "use cache";
  cacheTag("rutas", `ruta:${id}`);

  if (Number.isNaN(id)) return null;

  return prisma.ruta.findUnique({
    where: { id },
    include: {
      zona: true,
      equipamiento: {
        orderBy: { nombre: "asc" },
      },
    },
  });
}

export async function getRutasIdTitulo() {
  "use cache";
  cacheTag("rutas", "rutas:id-titulo");

  return prisma.ruta.findMany({
    select: {
      id: true,
      titulo: true,
    },
    orderBy: { titulo: "asc" },
  });
}

export async function getUltimasRutas() {
  "use cache";
  cacheTag("rutas");

  return prisma.ruta.findMany({
    take: 3,
    orderBy: { createdAt: "desc" },
    include: {
      zona: true,
      equipamiento: true,
    },
  });
}
