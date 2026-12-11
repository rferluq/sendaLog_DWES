import Link from "next/link";
import { Mountain } from "lucide-react";

export async function Footer() {
  "use cache";

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <Mountain className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>
            <strong className="font-semibold text-slate-700 dark:text-slate-200">
              SendaLog
            </strong>{" "}
            — Proyecto 2.º DAW ({year})
          </span>
        </div>

        <div className="flex items-center gap-5">
          <Link href="/rutas" className="transition hover:text-emerald-600">
            Rutas
          </Link>
          <Link href="/zonas" className="transition hover:text-emerald-600">
            Zonas
          </Link>
          <Link
            href="/equipamiento"
            className="transition hover:text-emerald-600"
          >
            Equipamiento
          </Link>
        </div>
      </div>
    </footer>
  );
}
