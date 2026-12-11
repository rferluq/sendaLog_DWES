import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, Backpack } from "lucide-react";
import { getEquipamientos } from "@/lib/data/equipamiento";
import { CategoryBadge } from "@/components/ui/Badge";
import { CardsGridSkeleton } from "@/components/ui/Skeletons";
import {
  CreateEquipamientoModal,
  DeleteEquipamientoModal,
  UpdateEquipamientoModal,
} from "@/components/equipamiento/EquipamientoModals";

export default function EquipamientoPage() {
  return (
    <div className="space-y-8">
      <Suspense fallback={<CardsGridSkeleton />}>
        <ContenidoEquipamiento />
      </Suspense>
    </div>
  );
}

async function ContenidoEquipamiento() {
  const equipamientos = await getEquipamientos();

  return (
    <>
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Equipamiento
            </h1>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 tabular-nums dark:bg-amber-950/70 dark:text-amber-300">
              {equipamientos.length}{" "}
              {equipamientos.length === 1 ? "pieza" : "piezas"}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Material técnico y accesorios recomendados para preparar tus
            salidas.
          </p>
        </div>

        <CreateEquipamientoModal />
      </div>

      {equipamientos.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          Todavía no hay equipamiento registrado.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {equipamientos.map((item) => {
            const formData = {
              id: item.id,
              nombre: item.nombre,
              categoria: item.categoria,
              descripcion: item.descripcion,
            };

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/equipamiento/${item.id}`}
                      className="flex items-start gap-2 text-lg font-bold text-slate-900 hover:text-emerald-700 dark:text-slate-100 dark:hover:text-emerald-400"
                    >
                      <Backpack className="mt-1 h-5 w-5 shrink-0 text-amber-500" />
                      <span>{item.nombre}</span>
                    </Link>

                    <Link
                      href={`/equipamiento/${item.id}`}
                      aria-label={`Ver detalle de ${item.nombre}`}
                      className="rounded-lg p-1 text-slate-400 hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  {item.categoria && (
                    <div className="mt-2">
                      <CategoryBadge>{item.categoria}</CategoryBadge>
                    </div>
                  )}

                  <p className="mt-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">
                    {item.descripcion || "Sin descripción registrada."}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 tabular-nums dark:bg-slate-800 dark:text-slate-300">
                    {item._count.rutas}{" "}
                    {item._count.rutas === 1 ? "ruta" : "rutas"}
                  </span>

                  <div className="flex items-center gap-2">
                    <UpdateEquipamientoModal initialData={formData} />
                    <DeleteEquipamientoModal initialData={formData} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
