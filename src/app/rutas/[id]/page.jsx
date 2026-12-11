import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Backpack,
  Calendar,
  MapPin,
  Mountain,
  Route,
} from "lucide-react";
import { getRuta, getRutasIdTitulo } from "@/lib/data/rutas";
import { getZonasIdNombre } from "@/lib/data/zonas";
import { getEquipamientosIdNombre } from "@/lib/data/equipamiento";
import { DEFAULT_RUTA_IMAGE } from "@/lib/constants";
import { DificultadBadge } from "@/components/ui/Badge";
import { DetailPageSkeleton } from "@/components/ui/Skeletons";
import {
  DeleteRutaModal,
  UpdateRutaModal,
} from "@/components/rutas/RutaModals";

export async function generateStaticParams() {
  const rutas = await getRutasIdTitulo();
  return rutas.map((ruta) => ({ id: String(ruta.id) }));
}

export default function RutaDetallePage({ params }) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <RutaDetalleContent params={params} />
    </Suspense>
  );
}

async function RutaDetalleContent({ params }) {
  const { id } = await params;
  const rutaId = Number(id);

  const [ruta, zonas, equipamientos] = await Promise.all([
    getRuta(rutaId),
    getZonasIdNombre(),
    getEquipamientosIdNombre(),
  ]);

  if (!ruta) notFound();

  const fechaFormateada = ruta.fecha
    ? new Intl.DateTimeFormat("es-ES", {
        dateStyle: "full",
        timeZone: "Europe/Madrid",
      }).format(new Date(ruta.fecha))
    : null;

  const formData = {
    id: ruta.id,
    titulo: ruta.titulo,
    distanciaKm: ruta.distanciaKm,
    desnivelM: ruta.desnivelM,
    dificultad: ruta.dificultad,
    fecha: ruta.fecha ? new Date(ruta.fecha).toISOString().split("T")[0] : "",
    descripcion: ruta.descripcion,
    fotoUrl: ruta.fotoUrl,
    zonaId: ruta.zonaId,
    equipamientoIds: ruta.equipamiento.map((e) => e.id),
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/rutas"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a rutas
        </Link>

        <div className="flex items-center gap-2">
          <UpdateRutaModal
            zonas={zonas}
            equipamientos={equipamientos}
            initialData={formData}
          />
          <DeleteRutaModal
            zonas={zonas}
            equipamientos={equipamientos}
            initialData={formData}
          />
        </div>
      </div>

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="relative h-64 w-full bg-slate-100 sm:h-80 dark:bg-slate-800">
          <Image
            src={ruta.fotoUrl || DEFAULT_RUTA_IMAGE}
            alt={ruta.titulo}
            fill
            priority
            unoptimized={!ruta.fotoUrl}
            className="object-cover"
          />
          <div className="absolute top-4 left-4">
            <DificultadBadge dificultad={ruta.dificultad} />
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {ruta.titulo}
            </h1>
            {fechaFormateada && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <Calendar className="h-4 w-4" />
                {fechaFormateada}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Route className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Distancia
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {ruta.distanciaKm} km
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Mountain className="h-4 w-4 text-amber-500" />
                Desnivel positivo
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {ruta.desnivelM !== null
                  ? `+${ruta.desnivelM} m`
                  : "No indicado"}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                Zona natural
              </p>
              <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                {ruta.zona ? (
                  <Link
                    href={`/zonas/${ruta.zona.id}`}
                    className="text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    {ruta.zona.nombre}
                  </Link>
                ) : (
                  <span className="text-slate-500">Sin zona asignada</span>
                )}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Descripción del recorrido
            </h2>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
              {ruta.descripcion ||
                "No hay descripción detallada para esta ruta."}
            </p>
          </div>

          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100">
              <Backpack className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              Equipamiento recomendado
            </h2>
            {ruta.equipamiento.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                No hay equipamiento asociado a esta ruta.
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {ruta.equipamiento.map((item) => (
                  <Link
                    key={item.id}
                    href={`/equipamiento/${item.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-medium text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
                  >
                    {item.nombre}
                    {item.categoria && (
                      <span className="text-xs opacity-75">
                        ({item.categoria})
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
