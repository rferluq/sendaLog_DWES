import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Backpack, Mountain, ShieldCheck, Sun } from "lucide-react";
import { getUltimasRutas } from "@/lib/data/rutas";
import { Spinner } from "@/components/ui/Spinner";
import { RutasCarrusel } from "@/components/rutas/RutasCarrusel";

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero estático */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 px-6 py-12 text-white shadow-lg sm:px-10 sm:py-14">
        <div className="max-w-2xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-100 backdrop-blur-xs">
            <Mountain className="h-3.5 w-3.5 text-amber-300" />
            Cuaderno digital de montaña
          </span>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Planifica y recuerda cada sendero con{" "}
            <span className="text-amber-300">SendaLog</span>
          </h1>

          <p className="text-base leading-relaxed text-emerald-50/90 sm:text-lg">
            Registra tus rutas de senderismo con fotografías reales, organiza
            los parques y sierras que visitas y ten siempre controlado el
            equipamiento necesario para cada salida.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/rutas"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Explorar rutas
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/zonas"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Ver zonas naturales
            </Link>
          </div>
        </div>
      </section>

      {/* Últimas rutas añadidas con carrusel CSS + desplazamiento manual */}
      <Suspense fallback={<Spinner text="Cargando últimas rutas..." />}>
        <UltimasRutasCarrusel />
      </Suspense>

      {/* Contenido estático informativo */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Consejos esenciales antes de salir
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Buenas prácticas básicas para preparar cualquier ruta con seguridad.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
              <Sun className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Revisa la previsión y horas de luz
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Calcula el tiempo según la distancia y el desnivel para regresar
              siempre antes del anochecer.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400">
              <Backpack className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Adapta el equipamiento a la ruta
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Calzado adecuado, agua suficiente y capa cortavientos marcan la
              diferencia ante cambios bruscos de clima.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              Comparte tu itinerario
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Informa siempre a alguien de la zona que vas a recorrer y guarda
              los detalles de la ruta antes de perder cobertura.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

async function UltimasRutasCarrusel() {
  const recientes = await getUltimasRutas();

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Últimas rutas añadidas
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Arrastra horizontalmente o pasa el cursor para pausar y explorar
            cada ruta.
          </p>
        </div>
        <Link
          href="/rutas"
          className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
        >
          Ver todas
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {recientes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          Todavía no hay rutas registradas en la base de datos.
        </div>
      ) : (
        <RutasCarrusel rutas={recientes} />
      )}
    </section>
  );
}
