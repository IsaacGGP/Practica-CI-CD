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
├── App.jsx / App.css              # Componente raiz y estilos del layout
├── index.css                      # Estilos globales, variables y botones
├── components/
│   ├── ConfirmarEliminacion.jsx/.css # Modal de confirmacion al eliminar
│   ├── EstadoMensaje.jsx/.css     # Estados de carga, error y lista vacia
│   ├── Notificacion.jsx/.css      # Aviso de operacion exitosa
│   ├── VideojuegoForm.jsx/.css    # Formulario de crear/editar
│   └── VideojuegoTable.jsx/.css   # Tabla presentacional del listado
├── hooks/
│   └── useVideojuegos.js          # Carga de datos y estados de la peticion
├── services/
│   ├── apiClient.js               # Cliente HTTP centralizado (fetch + ApiError)
│   └── videojuegosService.js      # Funciones CRUD contra /api/videojuegos
└── utils/
    └── formato.js                 # Formato de precios y fechas
```

## Funcionalidad actual

- Listado de videojuegos consumiendo `GET /api/videojuegos`.
- Estados de carga, error (con reintento) y lista vacia.
- Formulario reutilizado para crear (`POST`) y editar (`PUT`), con validacion
  en cliente y errores por campo devueltos por el backend.
- Eliminacion (`DELETE`) con modal de confirmacion y manejo de errores.
- Notificacion de exito al guardar/eliminar y recarga automatica del listado.

## Proxy hacia el backend

En desarrollo, Vite redirige las peticiones a `/api` hacia `http://localhost:8080`
(configurado en `vite.config.js`). Por eso el backend debe estar corriendo con
`mvn spring-boot:run` en `backend/`.
