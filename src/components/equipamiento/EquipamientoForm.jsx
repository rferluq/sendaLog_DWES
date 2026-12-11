"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { CATEGORIAS_EQUIPAMIENTO } from "@/lib/constants";
import {
  createEquipamiento,
  deleteEquipamiento,
  updateEquipamiento,
} from "@/lib/actions/equipamiento";

const inputBaseClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:disabled:bg-slate-800/60";

export function EquipamientoForm({ mode, initialData, onClose }) {
  const isDelete = mode === "delete";

  const actionFn =
    mode === "create"
      ? createEquipamiento
      : mode === "edit"
        ? updateEquipamiento
        : deleteEquipamiento;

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
      ? "Crear equipamiento"
      : mode === "edit"
        ? "Guardar cambios"
        : "Eliminar equipamiento";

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
          htmlFor="eq-nombre"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Nombre del elemento *
        </label>
        <input
          id="eq-nombre"
          name="nombre"
          type="text"
          required
          disabled={isDelete}
          defaultValue={initialData?.nombre ?? ""}
          placeholder="Ej. Bastones de trekking"
          className={inputBaseClass}
        />
      </div>

      <div>
        <label
          htmlFor="eq-categoria"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Categoría
        </label>
        <select
          id="eq-categoria"
          name="categoria"
          required
          disabled={isDelete}
          defaultValue={initialData?.categoria ?? ""}
          className={inputBaseClass}
        >
          <option value="" disabled>
            Selecciona una categoría
          </option>
          {CATEGORIAS_EQUIPAMIENTO.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="eq-descripcion"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Descripción
        </label>
        <textarea
          id="eq-descripcion"
          name="descripcion"
          rows={3}
          required
          disabled={isDelete}
          defaultValue={initialData?.descripcion ?? ""}
          placeholder="Cuándo es recomendable llevarlo..."
          className={inputBaseClass}
        />
      </div>

      {isDelete && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
          Se eliminará este elemento y su relación con las rutas que lo
          incluyan.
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
