export const DIFICULTAD_LABELS = {
  FACIL: "Fácil",
  MODERADA: "Moderada",
  DIFICIL: "Difícil",
};

export const DIFICULTAD_STYLES = {
  FACIL:
    "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800",
  MODERADA:
    "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800",
  DIFICIL:
    "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800",
};

export const CATEGORIAS_EQUIPAMIENTO = [
  "Calzado",
  "Apoyo",
  "Ropa técnica",
  "Hidratación",
  "Seguridad",
  "Orientación",
  "Protección",
  "Otro",
];

// Imagen SVG por defecto para rutas que aún no tienen fotografía en Cloudinary
export const DEFAULT_RUTA_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" fill="none">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D1FAE5"/>
      <stop offset="100%" stop-color="#ECFDF5"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#sky)"/>
  <circle cx="640" cy="110" r="44" fill="#FBBF24" opacity="0.85"/>
  <path d="M0 350L190 170L340 295L500 140L720 310L800 245V450H0V350Z" fill="#A7F3D0"/>
  <path d="M0 390L140 260L280 345L450 210L640 360L800 280V450H0V390Z" fill="#059669" opacity="0.85"/>
  <path d="M0 420C180 375 310 435 510 385C650 350 740 395 800 380V450H0V420Z" fill="#065F46"/>
</svg>
`);
