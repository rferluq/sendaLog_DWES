"use server";

import prisma from "@/lib/prisma";
import { eliminarImagenCloudinary, subirImagenRuta } from "@/lib/cloudinary";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

const DIFICULTADES_VALIDAS = ["FACIL", "MODERADA", "DIFICIL"];

function parseRutaForm(formData) {
  const titulo = String(formData.get("titulo") ?? "").trim();
  const descripcion = String(formData.get("descripcion") ?? "").trim() || null;
  const distanciaKm = Number(formData.get("distanciaKm"));
  const desnivelRaw = String(formData.get("desnivelM") ?? "").trim();
  const desnivelM = desnivelRaw ? Number(desnivelRaw) : null;
  const dificultadRaw = String(formData.get("dificultad") ?? "MODERADA");
  const dificultad = DIFICULTADES_VALIDAS.includes(dificultadRaw)
    ? dificultadRaw
    : "MODERADA";
  const fechaRaw = String(formData.get("fecha") ?? "").trim();
  const fecha = fechaRaw ? new Date(`${fechaRaw}T00:00:00.000Z`) : null;
  const zonaId = Number(formData.get("zonaId"));

  const equipamiento = formData
    .getAll("equipamiento")
    .map((id) => Number(id))
    .filter((id) => Number.isInteger(id) && id > 0)
    .map((id) => ({ id }));

  return {
    titulo,
    descripcion,
    distanciaKm,
    desnivelM,
    dificultad,
    fecha,
    zonaId,
    equipamiento,
  };
}

export async function createRuta(_prevState, formData) {
  const data = parseRutaForm(formData);
  const fotoFile = formData.get("foto");

  if (!data.titulo) {
    return { type: "error", message: "El título de la ruta es obligatorio." };
  }
  if (!Number.isFinite(data.distanciaKm) || data.distanciaKm <= 0) {
    return { type: "error", message: "La distancia debe ser mayor que 0." };
  }
  if (!Number.isInteger(data.zonaId) || data.zonaId <= 0) {
    return { type: "error", message: "Debes seleccionar una zona natural." };
  }
  if (data.equipamiento.length === 0) {
    return {
      type: "error",
      message: "Selecciona al menos un elemento de equipamiento.",
    };
  }

  let fotoUrl = null;
  let fotoPublicId = null;

  if (fotoFile instanceof File && fotoFile.size > 0) {
    try {
      const uploaded = await subirImagenRuta(fotoFile);
      fotoUrl = uploaded.url;
      fotoPublicId = uploaded.publicId;
    } catch (error) {
      console.error("Error al subir imagen en createRuta:", error);
      return {
        type: "error",
        message:
          "No se pudo subir la imagen a Cloudinary. Verifica tu CLOUDINARY_URL.",
      };
    }
  }

  try {
    await prisma.ruta.create({
      data: {
        titulo: data.titulo,
        descripcion: data.descripcion,
        distanciaKm: data.distanciaKm,
        desnivelM: data.desnivelM,
        dificultad: data.dificultad,
        fecha: data.fecha,
        fotoUrl,
        fotoPublicId,
        zonaId: data.zonaId,
        equipamiento: { connect: data.equipamiento },
      },
    });

    updateTag("rutas");
    updateTag("zonas");
    updateTag("equipamiento");

    return { type: "success", message: "Ruta creada correctamente." };
  } catch (error) {
    await eliminarImagenCloudinary(fotoPublicId);
    console.error("Error al crear ruta:", error);
    return {
      type: "error",
      message: "No se pudo crear la ruta en la base de datos.",
    };
  }
}

export async function updateRuta(_prevState, formData) {
  const id = Number(formData.get("id"));
  const data = parseRutaForm(formData);
  const fotoFile = formData.get("foto");
  const removeFoto = formData.get("removeFoto") === "1";

  if (!Number.isInteger(id) || id <= 0) {
    return { type: "error", message: "Identificador de ruta no válido." };
  }
  if (!data.titulo) {
    return { type: "error", message: "El título de la ruta es obligatorio." };
  }
  if (!Number.isFinite(data.distanciaKm) || data.distanciaKm <= 0) {
    return { type: "error", message: "La distancia debe ser mayor que 0." };
  }
  if (!Number.isInteger(data.zonaId) || data.zonaId <= 0) {
    return { type: "error", message: "Debes seleccionar una zona natural." };
  }
  if (data.equipamiento.length === 0) {
    return {
      type: "error",
      message: "Selecciona al menos un elemento de equipamiento.",
    };
  }

  try {
    const rutaActual = await prisma.ruta.findUnique({
      where: { id },
      select: { fotoPublicId: true },
    });

    let nuevaFotoUrl;
    let nuevoPublicId;

    if (fotoFile instanceof File && fotoFile.size > 0) {
      try {
        const uploaded = await subirImagenRuta(fotoFile);
        nuevaFotoUrl = uploaded.url;
        nuevoPublicId = uploaded.publicId;
      } catch (error) {
        console.error("Error al subir imagen en updateRuta:", error);
        return {
          type: "error",
          message:
            "No se pudo subir la nueva imagen a Cloudinary. Verifica tu CLOUDINARY_URL.",
        };
      }
    } else if (removeFoto) {
      nuevaFotoUrl = null;
      nuevoPublicId = null;
    }

    await prisma.ruta.update({
      where: { id },
      data: {
        titulo: data.titulo,
        descripcion: data.descripcion,
        distanciaKm: data.distanciaKm,
        desnivelM: data.desnivelM,
        dificultad: data.dificultad,
        fecha: data.fecha,
        zonaId: data.zonaId,
        equipamiento: { set: data.equipamiento },
        ...(nuevaFotoUrl !== undefined && { fotoUrl: nuevaFotoUrl }),
        ...(nuevoPublicId !== undefined && { fotoPublicId: nuevoPublicId }),
      },
    });

    if (
      (nuevaFotoUrl !== undefined || removeFoto) &&
      rutaActual?.fotoPublicId
    ) {
      await eliminarImagenCloudinary(rutaActual.fotoPublicId);
    }

    updateTag("rutas");
    updateTag(`ruta:${id}`);
    updateTag("zonas");
    updateTag("equipamiento");

    return { type: "success", message: "Ruta actualizada correctamente." };
  } catch (error) {
    console.error("Error al actualizar ruta:", error);
    return {
      type: "error",
      message: "No se pudo actualizar la ruta en la base de datos.",
    };
  }
}

export async function deleteRuta(_prevState, formData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return { type: "error", message: "Identificador de ruta no válido." };
  }

  try {
    const ruta = await prisma.ruta.delete({
      where: { id },
      select: { fotoPublicId: true },
    });

    await eliminarImagenCloudinary(ruta.fotoPublicId);

    updateTag("rutas");
    updateTag("zonas");
    updateTag("equipamiento");
  } catch (error) {
    console.error("Error al eliminar ruta:", error);
    return {
      type: "error",
      message: "No se pudo eliminar la ruta de la base de datos.",
    };
  }

  redirect("/rutas");
}
