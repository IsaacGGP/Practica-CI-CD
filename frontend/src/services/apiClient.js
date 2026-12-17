/**
 * Cliente HTTP centralizado de la aplicacion.
 *
 * Todas las peticiones al backend pasan por aqui para:
 *  - Tener una unica URL base.
 *  - Enviar y recibir JSON de forma consistente.
 *  - Convertir respuestas de error del backend en una excepcion (ApiError)
 *    facil de manejar desde los componentes.
 */

// En desarrollo, Vite redirige "/api" al backend mediante el proxy de vite.config.js.
// Si algun dia el backend vive en otro dominio, se puede definir VITE_API_BASE_URL
// en un archivo .env sin tocar el codigo.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

/**
 * Error personalizado que representa una respuesta fallida del backend.
 * Incluye el codigo HTTP, el mensaje y los errores por campo (si existen).
 */
export class ApiError extends Error {
  constructor(message, { status = 0, fieldErrors = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

/**
 * Ejecuta una peticion fetch y procesa la respuesta.
 *
 * @param {string} path Ruta relativa al backend, por ejemplo "/videojuegos".
 * @param {RequestInit} options Opciones de fetch (metodo, body, headers...).
 * @returns {Promise<any>} Datos de la respuesta o null si no hay contenido (204).
 */
async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`
  const headers = { Accept: 'application/json', ...options.headers }

  // Solo agregamos Content-Type cuando hay un cuerpo que enviar.
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  let response
  try {
    response = await fetch(url, { ...options, headers })
  } catch {
    // Error de red: servidor apagado, sin conexion, etc.
    throw new ApiError('No se pudo conectar con el servidor', { status: 0 })
  }

  // El backend responde 204 No Content en DELETE: no hay cuerpo que leer.
  if (response.status === 204) {
    return null
  }

  const contentType = response.headers.get('content-type') ?? ''
  const data = contentType.includes('application/json')
    ? await response.json()
    : null

  if (!response.ok) {
    // El GlobalExceptionHandler del backend devuelve { message, fieldErrors, ... }.
    throw new ApiError(data?.message ?? `Error HTTP ${response.status}`, {
      status: response.status,
      fieldErrors: data?.fieldErrors ?? null,
    })
  }

  return data
}

/**
 * Metodos HTTP disponibles. Cada uno serializa el cuerpo a JSON cuando aplica.
 */
export const apiClient = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: 'DELETE' }),
}
