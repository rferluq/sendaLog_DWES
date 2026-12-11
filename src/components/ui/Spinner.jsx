import { Loader2 } from "lucide-react";

export function Spinner({ text = "Cargando..." }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-500 dark:text-slate-400">
      <Loader2 className="h-5 w-5 animate-spin text-emerald-600 dark:text-emerald-400" />
      <span>{text}</span>
    </div>
  );
}
