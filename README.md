# Práctica CI/CD

Proyecto de práctica para aprender y aplicar conceptos de integración continua (CI) y despliegue continuo (CD).

## Descripción

Este repositorio contendrá el código y la configuración necesaria para automatizar la construcción, prueba y despliegue del proyecto mediante un pipeline de CI/CD.

## Estado

Proyecto en desarrollo. El contenido se irá ampliando conforme avance la práctica.

## Estructura del proyecto

```text
Practica-CI-CD/
├── backend/       # API REST con Spring Boot (Java 21, Maven, H2)
├── frontend/      # Interfaz con React + Vite (pnpm) [pendiente]
├── .gitignore
└── README.md
```

## Requisitos

- Java 21
- Maven 3.10+
- Node.js + pnpm (para el frontend)

## Backend

### Ejecutar en desarrollo

```bash
cd backend
mvn spring-boot:run
```

La API queda disponible en `http://localhost:8080`.

- Salud: `GET http://localhost:8080/api/health`
- Consola H2: `http://localhost:8080/h2-console`
  - JDBC URL: `jdbc:h2:mem:tienda_db`
  - Usuario: `sa`
  - Contraseña: (vacía)

### Endpoints de videojuegos

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/videojuegos` | Lista todos los videojuegos |
| GET | `/api/videojuegos/{id}` | Obtiene un videojuego por id |
| POST | `/api/videojuegos` | Crea un videojuego (`201 Created`) |
| PUT | `/api/videojuegos/{id}` | Actualiza un videojuego |
| DELETE | `/api/videojuegos/{id}` | Elimina un videojuego (`204 No Content`) |

### Modelo `Videojuego`

| Campo | Tipo | Validación |
|---|---|---|
| `id` | Long | Generado automáticamente |
| `titulo` | String | Obligatorio, máx. 150 caracteres |
| `desarrolladora` | String | Obligatorio, máx. 150 caracteres |
| `plataforma` | String | Obligatorio, máx. 100 caracteres |
| `genero` | String | Obligatorio, máx. 100 caracteres |
| `precio` | BigDecimal | Obligatorio, `>= 0` |
| `stock` | Integer | Obligatorio, `>= 0` |
| `fechaLanzamiento` | LocalDate | Obligatorio, no futura |

Ejemplo de cuerpo para `POST`/`PUT`:

```json
{
  "titulo": "The Legend of Zelda: Tears of the Kingdom",
  "desarrolladora": "Nintendo",
  "plataforma": "Nintendo Switch",
  "genero": "Aventura",
  "precio": 69.99,
  "stock": 10,
  "fechaLanzamiento": "2023-05-12"
}
```

### Manejo de errores

Las excepciones se centralizan en `GlobalExceptionHandler` (`@RestControllerAdvice`) y devuelven un JSON con `timestamp`, `status`, `error`, `message` y `fieldErrors` (cuando aplica):

- `404 Not Found` cuando el videojuego no existe.
- `400 Bad Request` por validación de campos o cuerpo JSON inválido.
- `500 Internal Server Error` para errores inesperados.

### Ejecutar pruebas

```bash
cd backend
mvn test
```

## Frontend

Interfaz con **React + Vite + pnpm**.

### Ejecutar en desarrollo

```bash
cd frontend
pnpm install
pnpm dev
```

Disponible en `http://localhost:5173`. Las peticiones a `/api` se redirigen al backend en `http://localhost:8080` mediante el proxy de Vite.

### Scripts

| Comando | Descripcion |
|---|---|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de produccion |
| `pnpm preview` | Previsualizar la build |
| `pnpm lint` | Ejecutar linter |

### Estructura

```text
frontend/src/
├── main.jsx                       # Punto de entrada
├── App.jsx / App.css              # Componente raiz y sus estilos
├── index.css                      # Estilos globales y botones
├── components/
│   ├── ConfirmarEliminacion.jsx/.css # Modal de confirmacion
│   ├── EstadoMensaje.jsx/.css     # Estados de carga, error y lista vacia
│   ├── Notificacion.jsx/.css      # Aviso de operacion exitosa
│   ├── VideojuegoForm.jsx/.css    # Formulario de crear/editar
│   └── VideojuegoTable.jsx/.css   # Tabla del listado
├── hooks/
│   └── useVideojuegos.js          # Carga de datos y estados
├── services/
│   ├── apiClient.js               # Cliente HTTP centralizado
│   └── videojuegosService.js      # Funciones CRUD contra /api/videojuegos
└── utils/
    └── formato.js                 # Formato de precios y fechas
```

### Funcionalidad actual

- Listado de videojuegos (`GET /api/videojuegos`).
- Estados de carga, error (con reintento) y lista vacia.
- Formulario para crear (`POST`) y editar (`PUT`) con validaciones.
- Eliminacion (`DELETE`) con modal de confirmacion.
- Notificacion de exito al guardar/eliminar y recarga automatica del listado.

## Pipeline CI/CD

- Por definir
