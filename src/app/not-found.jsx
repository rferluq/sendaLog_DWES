import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
        <Compass className="h-8 w-8" />
      </div>

      <p className="text-sm font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
        Error 404
      </p>
      <h1 className="mt-1 text-3xl font-bold text-slate-900 dark:text-slate-100">
        Sendero no encontrado
      </h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
        El registro o la página que buscas no existe o ha sido eliminada.
      </p>

      <Link
        href="/"
        className="mt-6 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
      >
        Volver al inicio
      </Link>
    </section>
  );
}
