import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Route } from "lucide-react";
import { getZona, getZonasIdNombre } from "@/lib/data/zonas";
import { DetailPageSkeleton } from "@/components/ui/Skeletons";
import { DificultadBadge } from "@/components/ui/Badge";
import {
  DeleteZonaModal,
  UpdateZonaModal,
} from "@/components/zonas/ZonaModals";

export async function generateStaticParams() {
  const zonas = await getZonasIdNombre();
  return zonas.map((zona) => ({ id: String(zona.id) }));
}

export default function ZonaDetallePage({ params }) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <ZonaDetalleContent params={params} />
    </Suspense>
  );
}

async function ZonaDetalleContent({ params }) {
  const { id } = await params;
  const zona = await getZona(Number(id));

  if (!zona) notFound();

  const formData = {
    id: zona.id,
    nombre: zona.nombre,
    provincia: zona.provincia,
    descripcion: zona.descripcion,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/zonas"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a zonas
        </Link>

        <div className="flex items-center gap-2">
          <UpdateZonaModal initialData={formData} />
          <DeleteZonaModal initialData={formData} />
        </div>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {zona.nombre}
            </h1>
            {zona.provincia && (
              <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                {zona.provincia}
              </p>
            )}
          </div>
        </div>

        <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300">
          {zona.descripcion || "Sin descripción detallada para esta zona."}
        </p>

        <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Rutas en esta zona ({zona.rutas.length})
          </h2>

          {zona.rutas.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              No hay rutas asociadas a esta zona todavía.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {zona.rutas.map((ruta) => (
                <Link
                  key={ruta.id}
                  href={`/rutas/${ruta.id}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 transition hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-slate-800 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/20"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {ruta.titulo}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      <Route className="h-3.5 w-3.5 text-emerald-600" />
                      {ruta.distanciaKm} km
                      {ruta.desnivelM !== null && ` · +${ruta.desnivelM} m`}
                    </p>
                  </div>
                  <DificultadBadge dificultad={ruta.dificultad} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
