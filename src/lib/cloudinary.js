import { v2 as cloudinary } from "cloudinary";

function configureCloudinary() {
  const url = process.env.CLOUDINARY_URL?.trim();
  if (!url || !url.startsWith("cloudinary://")) {
    throw new Error(
      "CLOUDINARY_URL no está configurada o no empieza por 'cloudinary://'. Revisa tu archivo .env.",
    );
  }
  cloudinary.config(url);
}

export async function subirImagenRuta(file) {
  configureCloudinary();

  const buffer = Buffer.from(await file.arrayBuffer());
  const uniqueId = `ruta-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "sendalog/rutas",
        public_id: uniqueId,
        width: 1200,
        height: 675,
        crop: "fill",
        gravity: "auto",
        resource_type: "image",
      },
      (error, result) => {
        if (error || !result) {
          reject(
            error ?? new Error("Error desconocido al subir a Cloudinary."),
          );
          return;
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      },
    );

    stream.end(buffer);
  });
}

export async function eliminarImagenCloudinary(publicId) {
  if (!publicId || !process.env.CLOUDINARY_URL?.startsWith("cloudinary://")) {
    return;
  }

  try {
    configureCloudinary();
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error("Error al eliminar imagen en Cloudinary:", error);
  }
}

export default cloudinary;
