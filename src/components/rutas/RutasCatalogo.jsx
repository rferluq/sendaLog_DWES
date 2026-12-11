"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import { DIFICULTAD_LABELS } from "@/lib/constants";
import { RutaCard } from "@/components/rutas/RutaCard";
import {
  CreateRutaModal,
  DeleteRutaModal,
  UpdateRutaModal,
} from "@/components/rutas/RutaModals";

function toFormData(ruta) {
  return {
    id: ruta.id,
    titulo: ruta.titulo,
    distanciaKm: ruta.distanciaKm,
    desnivelM: ruta.desnivelM,
    dificultad: ruta.dificultad,
    fecha: ruta.fecha ? new Date(ruta.fecha).toISOString().split("T")[0] : "",
    descripcion: ruta.descripcion,
    fotoUrl: ruta.fotoUrl,
    zonaId: ruta.zonaId,
    equipamientoIds: ruta.equipamiento.map((e) => e.id),
  };
}

export function RutasCatalogo({ rutas, zonas, equipamientos }) {
  const [busqueda, setBusqueda] = useState("");
  const [dificultadFiltro, setDificultadFiltro] = useState("TODAS");

  const filtradas = rutas.filter((ruta) => {
    const texto = busqueda.trim().toLowerCase();
    const coincideTexto =
      !texto ||
      ruta.titulo.toLowerCase().includes(texto) ||
      (ruta.zona?.nombre.toLowerCase().includes(texto) ?? false);
    const coincideDificultad =
      dificultadFiltro === "TODAS" || ruta.dificultad === dificultadFiltro;

    return coincideTexto && coincideDificultad;
  });

  return (
    <div className="space-y-6">
      {/* Barra superior de filtros y creación */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre o zona..."
              aria-label="Buscar rutas"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-3.5 pl-9 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <select
            value={dificultadFiltro}
            onChange={(e) => setDificultadFiltro(e.target.value)}
            aria-label="Filtrar por dificultad"
            className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="TODAS">Todas las dificultades</option>
            {Object.keys(DIFICULTAD_LABELS).map((key) => (
              <option key={key} value={key}>
                {DIFICULTAD_LABELS[key]}
              </option>
            ))}
          </select>
        </div>

        <CreateRutaModal zonas={zonas} equipamientos={equipamientos} />
      </div>

      {/* Grid de resultados */}
      {filtradas.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          No se han encontrado rutas que coincidan con el filtro actual.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtradas.map((ruta) => {
            const formData = toFormData(ruta);
            return (
              <RutaCard
                key={ruta.id}
                ruta={ruta}
                actions={
                  <>
                    <UpdateRutaModal
                      zonas={zonas}
                      equipamientos={equipamientos}
                      initialData={formData}
                    />
                    <DeleteRutaModal
                      zonas={zonas}
                      equipamientos={equipamientos}
                      initialData={formData}
                    />
                  </>
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
