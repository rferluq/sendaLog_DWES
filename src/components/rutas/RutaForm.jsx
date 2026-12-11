"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";

import { DIFICULTAD_LABELS } from "@/lib/constants";
import { InputImage } from "@/components/ui/InputImage";
import { createRuta, deleteRuta, updateRuta } from "@/lib/actions/rutas";

const inputBaseClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:disabled:bg-slate-800/60";

export function RutaForm({ mode, initialData, zonas, equipamientos, onClose }) {
  const isDelete = mode === "delete";
  const [removeFoto, setRemoveFoto] = useState(false);

  const actionFn =
    mode === "create" ? createRuta : mode === "edit" ? updateRuta : deleteRuta;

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

  const selectedEquipamiento = new Set(initialData?.equipamientoIds ?? []);

  const submitLabel = isPending
    ? mode === "delete"
      ? "Eliminando..."
      : "Guardando..."
    : mode === "create"
      ? "Crear ruta"
      : mode === "edit"
        ? "Guardar cambios"
        : "Eliminar ruta";

  const submitColor =
    mode === "create"
      ? "bg-emerald-600 hover:bg-emerald-700 text-white"
      : mode === "edit"
        ? "bg-amber-600 hover:bg-amber-700 text-white"
        : "bg-rose-600 hover:bg-rose-700 text-white";

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (isDelete) return;
        const formData = new FormData(e.currentTarget);
        if (formData.getAll("equipamiento").length === 0) {
          e.preventDefault();
          toast.error("Selecciona al menos un elemento de equipamiento.");
        }
      }}
      className="space-y-4"
    >
      {initialData?.id !== undefined && (
        <input type="hidden" name="id" value={initialData.id} />
      )}
      <input type="hidden" name="removeFoto" value={removeFoto ? "1" : "0"} />

      <InputImage
        name="foto"
        initialUrl={initialData?.fotoUrl}
        disabled={isDelete}
        onRemoveChange={setRemoveFoto}
      />

      <div>
        <label
          htmlFor="ruta-titulo"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Título de la ruta *
        </label>
        <input
          id="ruta-titulo"
          name="titulo"
          type="text"
          required
          disabled={isDelete}
          defaultValue={initialData?.titulo ?? ""}
          placeholder="Ej. Sendero del Río Bailón"
          className={inputBaseClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="ruta-distancia"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Distancia (km) *
          </label>
          <input
            id="ruta-distancia"
            name="distanciaKm"
            type="number"
            step="0.1"
            min="0.1"
            required
            disabled={isDelete}
            defaultValue={initialData?.distanciaKm ?? ""}
            placeholder="12.5"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label
            htmlFor="ruta-desnivel"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Desnivel (m)
          </label>
          <input
            id="ruta-desnivel"
            name="desnivelM"
            type="number"
            step="1"
            min="0"
            required
            disabled={isDelete}
            defaultValue={initialData?.desnivelM ?? ""}
            placeholder="450"
            className={inputBaseClass}
          />
        </div>

        <div>
          <label
            htmlFor="ruta-dificultad"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Dificultad
          </label>
          <select
            id="ruta-dificultad"
            name="dificultad"
            disabled={isDelete}
            defaultValue={initialData?.dificultad ?? "MODERADA"}
            className={inputBaseClass}
          >
            {Object.keys(DIFICULTAD_LABELS).map((key) => (
              <option key={key} value={key}>
                {DIFICULTAD_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ruta-fecha"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Fecha
          </label>
          <input
            id="ruta-fecha"
            name="fecha"
            type="date"
            required
            disabled={isDelete}
            defaultValue={initialData?.fecha ?? ""}
            className={inputBaseClass}
          />
        </div>

        <div>
          <label
            htmlFor="ruta-zona"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Zona natural *
          </label>
          <select
            id="ruta-zona"
            name="zonaId"
            required
            disabled={isDelete}
            defaultValue={initialData?.zonaId ?? ""}
            className={inputBaseClass}
          >
            <option value="" disabled>
              Selecciona una zona
            </option>
            {zonas.map((zona) => (
              <option key={zona.id} value={zona.id}>
                {zona.nombre}
                {zona.provincia ? ` (${zona.provincia})` : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="ruta-descripcion"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Descripción
        </label>
        <textarea
          id="ruta-descripcion"
          name="descripcion"
          rows={3}
          required
          disabled={isDelete}
          defaultValue={initialData?.descripcion ?? ""}
          placeholder="Puntos de interés, estado del sendero, recomendaciones..."
          className={inputBaseClass}
        />
      </div>

      <div>
        <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Equipamiento recomendado
        </span>
        {equipamientos.length === 0 ? (
          <p className="text-xs text-slate-500">
            No hay equipamiento creado todavía.
          </p>
        ) : (
          <div className="grid max-h-40 grid-cols-1 gap-2 overflow-y-auto rounded-xl border border-slate-200 p-3 sm:grid-cols-2 dark:border-slate-700">
            {equipamientos.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
              >
                <input
                  type="checkbox"
                  name="equipamiento"
                  value={item.id}
                  disabled={isDelete}
                  defaultChecked={selectedEquipamiento.has(item.id)}
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="truncate">{item.nombre}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {isDelete && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
          Esta acción eliminará la ruta de PostgreSQL y su fotografía en
          Cloudinary si tuviera una asociada.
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
