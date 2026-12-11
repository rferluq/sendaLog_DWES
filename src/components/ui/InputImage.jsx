"use client";

import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { DEFAULT_RUTA_IMAGE } from "@/lib/constants";

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4 MB

export function InputImage({
  name = "foto",
  initialUrl,
  disabled = false,
  onRemoveChange,
}) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(initialUrl ?? null);

  function handleFile(file) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("El archivo seleccionado debe ser una imagen.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error("La imagen supera el límite de 4 MB.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(typeof reader.result === "string" ? reader.result : null);
      onRemoveChange?.(false);
    };
    reader.readAsDataURL(file);
  }

  function handleClear() {
    if (inputRef.current) inputRef.current.value = "";
    setPreview(null);
    onRemoveChange?.(true);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Fotografía de la ruta
        </span>
        {preview && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Quitar foto
          </button>
        )}
      </div>

      <div
        onClick={() => {
          if (!disabled) inputRef.current?.click();
        }}
        onDragOver={(e) => {
          if (!disabled) e.preventDefault();
        }}
        onDrop={(e) => {
          if (disabled) return;
          e.preventDefault();
          const file = e.dataTransfer.files?.[0];
          if (file && inputRef.current) {
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(file);
            inputRef.current.files = dataTransfer.files;
            handleFile(file);
          }
        }}
        className={`group relative overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 transition dark:border-slate-700 dark:bg-slate-800/50 ${
          disabled
            ? "cursor-default opacity-80"
            : "cursor-pointer hover:border-emerald-500"
        }`}
      >
        {/* Se usa <img> nativo para previsualizar URLs locales base64 generadas por FileReader */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview || DEFAULT_RUTA_IMAGE}
          alt="Vista previa de la ruta"
          className="h-44 w-full object-cover"
        />

        {!disabled && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/45 text-white opacity-0 transition group-hover:opacity-100">
            <ImagePlus className="mb-1.5 h-6 w-6" />
            <span className="text-xs font-medium">
              Haz clic o arrastra una imagen (máx. 4 MB)
            </span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        name={name}
        accept="image/*"
        disabled={disabled}
        onChange={(e) => handleFile(e.target.files?.[0])}
        className="hidden"
      />
    </div>
  );
}
