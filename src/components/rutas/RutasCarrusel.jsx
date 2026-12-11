"use client";

import { useRef, useState } from "react";
import { RutaCard } from "@/components/rutas/RutaCard";

export function RutasCarrusel({ rutas }) {
  const sliderRef = useRef(null);
  const [isDown, setIsDown] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const dragged = useRef(false);

  const itemsCarrusel = [...rutas, ...rutas];

  function handleMouseDown(e) {
    const slider = sliderRef.current;
    if (!slider) return;
    setIsDown(true);
    dragged.current = false;
    startX.current = e.pageX - slider.offsetLeft;
    scrollLeft.current = slider.scrollLeft;
  }

  function handleMouseLeave() {
    setIsDown(false);
  }

  function handleMouseUp() {
    setIsDown(false);
  }

  function handleMouseMove(e) {
    if (!isDown) return;
    const slider = sliderRef.current;
    if (!slider) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(x - startX.current) > 5) {
      dragged.current = true;
    }
    slider.scrollLeft = scrollLeft.current - walk;
  }

  return (
    <div
      ref={sliderRef}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      onClickCapture={(e) => {
        if (dragged.current) {
          e.preventDefault();
          dragged.current = false;
        }
      }}
      className={`carrusel-contenedor no-scrollbar overflow-x-auto select-none pb-3 ${
        isDown ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div className="carrusel-pista gap-5">
        {itemsCarrusel.map((ruta, index) => (
          <div
            key={`${ruta.id}-${index}`}
            className="w-[300px] shrink-0 transition-transform duration-300 hover:scale-[1.03] sm:w-[340px]"
          >
            <RutaCard ruta={ruta} />
          </div>
        ))}
      </div>
    </div>
  );
}
