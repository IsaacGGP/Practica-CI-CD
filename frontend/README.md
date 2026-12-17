# Frontend - Tienda de Videojuegos

Interfaz de la tienda de videojuegos construida con **React + Vite** y **pnpm**.

## Requisitos

- Node.js
- pnpm

## Scripts

```bash
pnpm install    # Instala las dependencias
pnpm dev        # Levanta el servidor de desarrollo en http://localhost:5173
pnpm build      # Genera la version de produccion en dist/
pnpm preview    # Sirve la build de produccion
pnpm lint       # Ejecuta el linter (oxlint)
```

## Estructura

```text
src/
├── main.jsx                       # Punto de entrada de React
├── App.jsx                        # Componente raiz
├── App.css                        # Estilos de App
├── index.css                      # Estilos globales y variables de color
└── services/
    ├── apiClient.js               # Cliente HTTP centralizado (fetch + manejo de errores)
    └── videojuegosService.js      # Funciones CRUD contra /api/videojuegos
```

## Proxy hacia el backend

En desarrollo, Vite redirige las peticiones a `/api` hacia `http://localhost:8080`
(configurado en `vite.config.js`). Por eso el backend debe estar corriendo con
`mvn spring-boot:run` en `backend/`.
