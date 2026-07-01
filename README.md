# Paw Finder — Frontend

SPA en React + TypeScript + Vite que consume la API REST de **Paw Finder**
(reporte y búsqueda de mascotas perdidas). Ver `docs/API.md` y `docs/MODELS.md`
para la referencia de la API que consume.

## Requisitos

- Node.js 20+
- El backend de Paw Finder corriendo (por defecto en `http://localhost:3000`)

## Setup

```bash
npm install
cp .env.example .env   # ajustar VITE_API_URL si el backend no corre en localhost:3000
npm run dev
```

La app queda disponible en `http://localhost:5173`.

## Scripts

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Type-check (`tsc -b`) + build de producción |
| `npm run lint` | ESLint sobre todo el proyecto |
| `npm run preview` | Sirve el build de producción localmente |

## Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | Base URL del backend, ej. `http://localhost:3000` |

## Rutas

| Ruta | Acceso | Descripción |
|---|---|---|
| `/` | pública | Lista de reportes activos |
| `/reports/:id` | pública | Detalle de un reporte (acciones de estado solo para el dueño autenticado) |
| `/reports/new` | protegida | Crear reporte (foto + ubicación) |
| `/sightings/new` | pública | Registrar avistamiento anónimo (acepta `?reportId=`) |
| `/alerts` | protegida | Feed de alertas del usuario |
| `/search` | pública | Buscador por intención (adopción / verificar perdida) |
| `/login` | pública | Iniciar sesión |
| `/register` | pública | Registrarse (hace login automático) |

Las rutas protegidas redirigen a `/login` si no hay sesión, y vuelven a la
ruta de origen tras autenticarse.
