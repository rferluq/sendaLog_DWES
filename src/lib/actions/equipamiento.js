"use server";

import prisma from "@/lib/prisma";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function createEquipamiento(_prevState, formData) {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim() || null;
  const descripcion = String(formData.get("descripcion") ?? "").trim() || null;

  if (!nombre) {
    return {
      type: "error",
      message: "El nombre del equipamiento es obligatorio.",
    };
  }

  try {
    await prisma.equipamiento.create({
      data: { nombre, categoria, descripcion },
    });

    updateTag("equipamiento");
    updateTag("rutas");

    return { type: "success", message: "Equipamiento creado correctamente." };
  } catch (error) {
    console.error("Error al crear equipamiento:", error);
    return { type: "error", message: "No se pudo crear el equipamiento." };
  }
}

export async function updateEquipamiento(_prevState, formData) {
  const id = Number(formData.get("id"));
  const nombre = String(formData.get("nombre") ?? "").trim();
  const categoria = String(formData.get("categoria") ?? "").trim() || null;
  const descripcion = String(formData.get("descripcion") ?? "").trim() || null;

  if (!Number.isInteger(id) || id <= 0) {
    return { type: "error", message: "Identificador no válido." };
  }
  if (!nombre) {
    return {
      type: "error",
      message: "El nombre del equipamiento es obligatorio.",
    };
  }

  try {
    await prisma.equipamiento.update({
      where: { id },
      data: { nombre, categoria, descripcion },
    });

    updateTag("equipamiento");
    updateTag(`equipamiento:${id}`);
    updateTag("rutas");

    return {
      type: "success",
      message: "Equipamiento actualizado correctamente.",
    };
  } catch (error) {
    console.error("Error al actualizar equipamiento:", error);
    return { type: "error", message: "No se pudo actualizar el equipamiento." };
  }
}

export async function deleteEquipamiento(_prevState, formData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return { type: "error", message: "Identificador no válido." };
  }

  try {
    await prisma.equipamiento.delete({
      where: { id },
    });

    updateTag("equipamiento");
    updateTag("rutas");
  } catch (error) {
    console.error("Error al eliminar equipamiento:", error);
    return { type: "error", message: "No se pudo eliminar el equipamiento." };
  }

  redirect("/equipamiento");
}
