import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Backpack, MapPin, Route } from "lucide-react";
import {
  getEquipamiento,
  getEquipamientosIdNombre,
} from "@/lib/data/equipamiento";
import { CategoryBadge, DificultadBadge } from "@/components/ui/Badge";
import { DetailPageSkeleton } from "@/components/ui/Skeletons";
import {
  DeleteEquipamientoModal,
  UpdateEquipamientoModal,
} from "@/components/equipamiento/EquipamientoModals";

export async function generateStaticParams() {
  const equipamientos = await getEquipamientosIdNombre();
  return equipamientos.map((item) => ({ id: String(item.id) }));
}

export default function EquipamientoDetallePage({ params }) {
  return (
    <Suspense fallback={<DetailPageSkeleton />}>
      <EquipamientoDetalleContent params={params} />
    </Suspense>
  );
}

async function EquipamientoDetalleContent({ params }) {
  const { id } = await params;
  const item = await getEquipamiento(Number(id));

  if (!item) notFound();

  const formData = {
    id: item.id,
    nombre: item.nombre,
    categoria: item.categoria,
    descripcion: item.descripcion,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/equipamiento"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a equipamiento
        </Link>

        <div className="flex items-center gap-2">
          <UpdateEquipamientoModal initialData={formData} />
          <DeleteEquipamientoModal initialData={formData} />
        </div>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400">
            <Backpack className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {item.nombre}
            </h1>
            {item.categoria && (
              <div className="mt-2">
                <CategoryBadge>{item.categoria}</CategoryBadge>
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300">
          {item.descripcion || "Sin descripción detallada para este elemento."}
        </p>

        <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Rutas que utilizan este equipamiento ({item.rutas.length})
          </h2>

          {item.rutas.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Ninguna ruta tiene asociado este equipamiento todavía.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {item.rutas.map((ruta) => (
                <Link
                  key={ruta.id}
                  href={`/rutas/${ruta.id}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 transition hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-slate-800 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/20"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {ruta.titulo}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Route className="h-3.5 w-3.5 text-emerald-600" />
                        {ruta.distanciaKm} km
                      </span>
                      {ruta.zona && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-sky-600" />
                          {ruta.zona.nombre}
                        </span>
                      )}
                    </div>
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
