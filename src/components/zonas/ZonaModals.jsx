"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ZonaForm } from "@/components/zonas/ZonaForm";

export function CreateZonaModal() {
  return (
    <Modal
      title="Nueva zona natural"
      trigger={
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          Nueva zona
        </button>
      }
    >
      {(close) => <ZonaForm mode="create" onClose={close} />}
    </Modal>
  );
}

export function UpdateZonaModal({ initialData }) {
  return (
    <Modal
      title="Editar zona natural"
      trigger={
        <button
          type="button"
          aria-label="Editar zona"
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300"
        >
          <Pencil className="h-3.5 w-3.5" />
          Editar
        </button>
      }
    >
      {(close) => (
        <ZonaForm mode="edit" initialData={initialData} onClose={close} />
      )}
    </Modal>
  );
}

export function DeleteZonaModal({ initialData }) {
  return (
    <Modal
      title="Eliminar zona natural"
      trigger={
        <button
          type="button"
          aria-label="Eliminar zona"
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Eliminar
        </button>
      }
    >
      {(close) => (
        <ZonaForm mode="delete" initialData={initialData} onClose={close} />
      )}
    </Modal>
  );
}
