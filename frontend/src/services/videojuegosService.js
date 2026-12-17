import { apiClient } from './apiClient'

/**
 * Servicio de videojuegos.
 *
 * Encapsula las llamadas al recurso /api/videojuegos del backend.
 * Los componentes deben usar estas funciones en lugar de llamar a fetch
 * directamente: si cambia la API, solo se modifica este archivo.
 */

const RECURSO = '/videojuegos'

/**
 * Obtiene todos los videojuegos.
 * @returns {Promise<Array>} Lista de videojuegos.
 */
export function listarVideojuegos() {
  return apiClient.get(RECURSO)
}

/**
 * Obtiene un videojuego por su id.
 * @param {number|string} id Identificador del videojuego.
 * @returns {Promise<Object>} Videojuego encontrado.
 */
export function obtenerVideojuego(id) {
  return apiClient.get(`${RECURSO}/${id}`)
}

/**
 * Crea un videojuego nuevo.
 * @param {Object} videojuego Datos del videojuego a crear.
 * @returns {Promise<Object>} Videojuego creado (incluye su id).
 */
export function crearVideojuego(videojuego) {
  return apiClient.post(RECURSO, videojuego)
}

/**
 * Actualiza un videojuego existente.
 * @param {number|string} id Identificador del videojuego.
 * @param {Object} videojuego Datos actualizados.
 * @returns {Promise<Object>} Videojuego actualizado.
 */
export function actualizarVideojuego(id, videojuego) {
  return apiClient.put(`${RECURSO}/${id}`, videojuego)
}

/**
 * Elimina un videojuego por su id.
 * @param {number|string} id Identificador del videojuego.
 * @returns {Promise<null>}
 */
export function eliminarVideojuego(id) {
  return apiClient.delete(`${RECURSO}/${id}`)
}
