import { Suspense } from "react";
import { getRutas } from "@/lib/data/rutas";
import { getZonasIdNombre } from "@/lib/data/zonas";
import { getEquipamientosIdNombre } from "@/lib/data/equipamiento";
import { CardsGridSkeleton } from "@/components/ui/Skeletons";
import { RutasCatalogo } from "@/components/rutas/RutasCatalogo";

export default function RutasPage() {
  return (
    <div className="space-y-8">
      <Suspense fallback={<CardsGridSkeleton />}>
        <ContenidoRutas />
      </Suspense>
    </div>
  );
}

async function ContenidoRutas() {
  const [rutas, zonas, equipamientos] = await Promise.all([
    getRutas(),
    getZonasIdNombre(),
    getEquipamientosIdNombre(),
  ]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Rutas de senderismo
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Consulta, filtra y organiza todas tus rutas registradas.
          </p>
        </div>

        <span className="rounded-full bg-emerald-50 px-3.5 py-1.5 text-sm font-semibold text-emerald-700 tabular-nums dark:bg-emerald-950/70 dark:text-emerald-300">
          {rutas.length}{" "}
          {rutas.length === 1 ? "ruta registrada" : "rutas registradas"}
        </span>
      </div>

      <RutasCatalogo
        rutas={rutas}
        zonas={zonas}
        equipamientos={equipamientos}
      />
    </>
  );
}
