# SendaLog — Diario de Rutas de Senderismo

Aplicación web full-stack (PWA) para registrar, organizar y consultar rutas de senderismo, zonas naturales y equipamiento técnico recomendado. Proyecto desarrollado para 2.º de Desarrollo de Aplicaciones Web (DAW).

## Tecnologías utilizadas

- **Next.js 16 (App Router)** + **React 19** + **JavaScript**
- **Tailwind CSS v4** + **Lucide React** + **next-themes** + **Sonner**
- **PostgreSQL** alojado en **Neon**
- **Prisma ORM 7** con `@prisma/adapter-pg` y `prisma.config.ts`
- **Cloudinary** para subida, optimización y eliminación de fotografías
- **PWA** (`manifest.json`, iconos personalizados, Service Worker `sw.js` e instalación en dispositivo)

## Base de datos y relaciones

El esquema ([`prisma/schema.prisma`](prisma/schema.prisma)) consta de 3 modelos principales:

- **`Zona`** (`zonas`): parques naturales, sierras o comarcas (`id`, `nombre`, `provincia`, `descripcion`).
- **`Ruta`** (`rutas`): recorridos de senderismo (`id`, `titulo`, `distanciaKm`, `desnivelM`, `dificultad`, `fecha`, `descripcion`, `fotoUrl`, `fotoPublicId`, `zonaId`).
- **`Equipamiento`** (`equipamiento`): material técnico (`id`, `nombre`, `categoria`, `descripcion`).

### Relaciones
- **1:N (`Zona` → `Ruta`)**: una zona puede tener muchas rutas y cada ruta pertenece a una zona. Configurada con `onDelete: SetNull` y `onUpdate: Cascade`.
- **N:M (`Ruta` ↔ `Equipamiento`)**: una ruta requiere varios elementos de equipamiento y un mismo elemento puede utilizarse en muchas rutas.

## Funcionalidades principales

- **Portada (`/`)**: presentación de la aplicación, carrusel horizontal con desplazamiento automático CSS y arrastre con ratón para las últimas rutas, y consejos de montaña.
- **CRUD completo**: creación, consulta, edición y eliminación real contra PostgreSQL en `/rutas`, `/zonas` y `/equipamiento`, además de vistas de detalle dinámicas (`/rutas/[id]`, `/zonas/[id]`, `/equipamiento/[id]`).
- **Buscador y filtros**: filtrado en tiempo real por nombre, zona y dificultad en `/rutas`.
- **Gestión de imágenes con Cloudinary**: subida mediante `upload_stream`, recorte optimizado `16:9`, reemplazo limpiando la imagen anterior y eliminación automática en Cloudinary al borrar una ruta.
- **PWA instalable**: manifiesto web, iconos personalizados (`192x192`, `512x512` y `maskable`), Service Worker y botón de instalación en el header.

## Instalación y ejecución en local

1. **Clonar el repositorio e instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**:
   Crea un archivo `.env` en la raíz a partir de `.env.example` (sin subir `.env` a GitHub):
   ```env
   DATABASE_URL="postgresql://usuario:password@host-neon.aws.neon.tech/neondb?sslmode=require"
   CLOUDINARY_URL="cloudinary://api_key:api_secret@cloud_name"
   ```

3. **Ejecutar migraciones, generar cliente Prisma y cargar datos iniciales**:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npm run seed
   ```

4. **Arrancar en desarrollo**:
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Scripts disponibles

- `npm run dev` — Inicia el servidor de desarrollo.
- `npm run build` — Genera el cliente de Prisma y compila la aplicación para producción.
- `npm run start` — Arranca la aplicación compilada.
- `npm run lint` — Ejecuta ESLint.
- `npm run seed` — Carga los datos iniciales en PostgreSQL.
