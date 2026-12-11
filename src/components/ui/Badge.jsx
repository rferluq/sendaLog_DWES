import { DIFICULTAD_LABELS, DIFICULTAD_STYLES } from "@/lib/constants";

export function DificultadBadge({ dificultad }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${DIFICULTAD_STYLES[dificultad]}`}
    >
      {DIFICULTAD_LABELS[dificultad]}
    </span>
  );
}

export function CategoryBadge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
      {children}
    </span>
  );
}
