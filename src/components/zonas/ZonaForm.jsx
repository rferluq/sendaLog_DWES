"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { createZona, deleteZona, updateZona } from "@/lib/actions/zonas";

const inputBaseClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:disabled:bg-slate-800/60";

export function ZonaForm({ mode, initialData, onClose }) {
  const isDelete = mode === "delete";

  const actionFn =
    mode === "create" ? createZona : mode === "edit" ? updateZona : deleteZona;

  const [state, formAction, isPending] = useActionState(actionFn, null);

  useEffect(() => {
    if (!state) return;
    if (state.type === "success") {
      toast.success(state.message);
      onClose?.();
    } else {
      toast.error(state.message);
    }
  }, [state, onClose]);

  const submitLabel = isPending
    ? mode === "delete"
      ? "Eliminando..."
      : "Guardando..."
    : mode === "create"
      ? "Crear zona"
      : mode === "edit"
        ? "Guardar cambios"
        : "Eliminar zona";

  const submitColor =
    mode === "create"
      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
      : mode === "edit"
        ? "bg-amber-600 hover:bg-amber-700 text-white"
        : "bg-rose-600 hover:bg-rose-700 text-white";

  return (
    <form action={formAction} className="space-y-4">
      {initialData?.id !== undefined && (
        <input type="hidden" name="id" value={initialData.id} />
      )}

      <div>
        <label
          htmlFor="zona-nombre"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Nombre de la zona *
        </label>
        <input
          id="zona-nombre"
          name="nombre"
          type="text"
          required
          disabled={isDelete}
          defaultValue={initialData?.nombre ?? ""}
          placeholder="Ej. Parque Natural Sierras Subbéticas"
          className={inputBaseClass}
        />
      </div>

      <div>
        <label
          htmlFor="zona-provincia"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Provincia o ubicación
        </label>
        <input
          id="zona-provincia"
          name="provincia"
          type="text"
          required
          disabled={isDelete}
          defaultValue={initialData?.provincia ?? ""}
          placeholder="Ej. Córdoba"
          className={inputBaseClass}
        />
      </div>

      <div>
        <label
          htmlFor="zona-descripcion"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Descripción *
        </label>
        <textarea
          id="zona-descripcion"
          name="descripcion"
          rows={3}
          required
          disabled={isDelete}
          defaultValue={initialData?.descripcion ?? ""}
          placeholder="Características del entorno natural..."
          className={inputBaseClass}
        />
      </div>

      {isDelete && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300">
          Las rutas asociadas no se borrarán; quedarán sin zona asignada.
        </p>
      )}

      <div className="flex justify-end gap-2 pt-2">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          disabled={isPending}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition disabled:opacity-60 ${submitColor}`}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
