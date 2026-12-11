"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { RutaForm } from "@/components/rutas/RutaForm";

export function CreateRutaModal({ zonas, equipamientos }) {
  return (
    <Modal
      title="Nueva ruta"
      trigger={
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          Nueva ruta
        </button>
      }
    >
      {(close) => (
        <RutaForm
          mode="create"
          zonas={zonas}
          equipamientos={equipamientos}
          onClose={close}
        />
      )}
    </Modal>
  );
}

export function UpdateRutaModal({ zonas, equipamientos, initialData }) {
  return (
    <Modal
      title="Editar ruta"
      trigger={
        <button
          type="button"
          aria-label="Editar ruta"
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300 dark:hover:bg-amber-900/60"
        >
          <Pencil className="h-3.5 w-3.5" />
          Editar
        </button>
      }
    >
      {(close) => (
        <RutaForm
          mode="edit"
          initialData={initialData}
          zonas={zonas}
          equipamientos={equipamientos}
          onClose={close}
        />
      )}
    </Modal>
  );
}

export function DeleteRutaModal({ zonas, equipamientos, initialData }) {
  return (
    <Modal
      title="Eliminar ruta"
      trigger={
        <button
          type="button"
          aria-label="Eliminar ruta"
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-900/60"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Eliminar
        </button>
      }
    >
      {(close) => (
        <RutaForm
          mode="delete"
          initialData={initialData}
          zonas={zonas}
          equipamientos={equipamientos}
          onClose={close}
        />
      )}
    </Modal>
  );
}
