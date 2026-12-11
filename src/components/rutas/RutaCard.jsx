import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Mountain, Route } from "lucide-react";

import { DEFAULT_RUTA_IMAGE } from "@/lib/constants";
import { DificultadBadge } from "@/components/ui/Badge";

export function RutaCard({ ruta, actions }) {
  const fechaFormateada = ruta.fecha
    ? new Intl.DateTimeFormat("es-ES", {
        dateStyle: "medium",
        timeZone: "Europe/Madrid",
      }).format(new Date(ruta.fecha))
    : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700">
      <Link
        href={`/rutas/${ruta.id}`}
        className="relative block aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800"
      >
        <Image
          src={ruta.fotoUrl || DEFAULT_RUTA_IMAGE}
          alt={ruta.titulo}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized={!ruta.fotoUrl}
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <DificultadBadge dificultad={ruta.dificultad} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/rutas/${ruta.id}`}
            className="text-lg font-bold text-slate-900 transition group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400"
          >
            {ruta.titulo}
          </Link>
          <Link
            href={`/rutas/${ruta.id}`}
            aria-label={`Ver detalle de ${ruta.titulo}`}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950 dark:hover:text-emerald-300"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
          {ruta.descripcion || "Sin descripción registrada."}
        </p>

        <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 tabular-nums dark:bg-slate-800">
            <Route className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            {ruta.distanciaKm} km
          </span>

          {ruta.desnivelM !== null && (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 tabular-nums dark:bg-slate-800">
              <Mountain className="h-3.5 w-3.5 text-amber-500" />+
              {ruta.desnivelM} m
            </span>
          )}

          {fechaFormateada && (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 dark:bg-slate-800">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              {fechaFormateada}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          {ruta.zona ? (
            <Link
              href={`/zonas/${ruta.zona.id}`}
              className="truncate font-medium hover:text-emerald-600 hover:underline"
            >
              {ruta.zona.nombre}
            </Link>
          ) : (
            <span>Sin zona asignada</span>
          )}
        </div>

        {ruta.equipamiento.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {ruta.equipamiento.slice(0, 3).map((item) => (
              <span
                key={item.id}
                className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                {item.nombre}
              </span>
            ))}
            {ruta.equipamiento.length > 3 && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                +{ruta.equipamiento.length - 3}
              </span>
            )}
          </div>
        )}

        {actions && (
          <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            {actions}
          </div>
        )}
      </div>
    </article>
  );
}
