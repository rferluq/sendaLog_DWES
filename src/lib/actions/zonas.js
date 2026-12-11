"use server";

import prisma from "@/lib/prisma";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function createZona(_prevState, formData) {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const provincia = String(formData.get("provincia") ?? "").trim() || null;
  const descripcion = String(formData.get("descripcion") ?? "").trim() || null;

  if (!nombre) {
    return { type: "error", message: "El nombre de la zona es obligatorio." };
  }

  try {
    await prisma.zona.create({
      data: { nombre, provincia, descripcion },
    });

    updateTag("zonas");
    updateTag("rutas");

    return { type: "success", message: "Zona creada correctamente." };
  } catch (error) {
    console.error("Error al crear zona:", error);
    return { type: "error", message: "No se pudo crear la zona." };
  }
}

export async function updateZona(_prevState, formData) {
  const id = Number(formData.get("id"));
  const nombre = String(formData.get("nombre") ?? "").trim();
  const provincia = String(formData.get("provincia") ?? "").trim() || null;
  const descripcion = String(formData.get("descripcion") ?? "").trim() || null;

  if (!Number.isInteger(id) || id <= 0) {
    return { type: "error", message: "Identificador de zona no válido." };
  }
  if (!nombre) {
    return { type: "error", message: "El nombre de la zona es obligatorio." };
  }

  try {
    await prisma.zona.update({
      where: { id },
      data: { nombre, provincia, descripcion },
    });

    updateTag("zonas");
    updateTag(`zona:${id}`);
    updateTag("rutas");

    return { type: "success", message: "Zona actualizada correctamente." };
  } catch (error) {
    console.error("Error al actualizar zona:", error);
    return { type: "error", message: "No se pudo actualizar la zona." };
  }
}

export async function deleteZona(_prevState, formData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return { type: "error", message: "Identificador de zona no válido." };
  }

  try {
    await prisma.zona.delete({
      where: { id },
    });

    updateTag("zonas");
    updateTag("rutas");
  } catch (error) {
    console.error("Error al eliminar zona:", error);
    return { type: "error", message: "No se pudo eliminar la zona." };
  }

  redirect("/zonas");
}
