import prisma from "@/lib/prisma";
import { cacheTag } from "next/cache";

export async function getEquipamientos() {
  "use cache";
  cacheTag("equipamiento");

  return prisma.equipamiento.findMany({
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

export async function getEquipamiento(id) {
  "use cache";
  cacheTag("equipamiento", `equipamiento:${id}`);

  if (Number.isNaN(id)) return null;

  return prisma.equipamiento.findUnique({
    where: { id },
    include: {
      rutas: {
        include: {
          zona: true,
        },
        orderBy: { titulo: "asc" },
      },
    },
  });
}

export async function getEquipamientosIdNombre() {
  "use cache";
  cacheTag("equipamiento", "equipamiento:id-nombre");

  return prisma.equipamiento.findMany({
    select: {
      id: true,
      nombre: true,
      categoria: true,
    },
    orderBy: { nombre: "asc" },
  });
}
