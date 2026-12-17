/**
 * Utilidades de formato para mostrar datos del backend en la interfaz.
 * Centralizarlas evita repetir configuracion de Intl en varios componentes.
 */

// Formato de moneda para pesos mexicanos: $1,234.56
const formatoMoneda = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
})

// Formato de fecha legible: 12 may 2023
const formatoFecha = new Intl.DateTimeFormat('es-MX', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

/**
 * Convierte un numero (o string numerico) en texto de moneda.
 * @param {number|string|null|undefined} precio
 * @returns {string}
 */
export function formatearPrecio(precio) {
  if (precio === null || precio === undefined) {
    return '-'
  }
  const numero = Number(precio)
  return Number.isNaN(numero) ? '-' : formatoMoneda.format(numero)
}

/**
 * Convierte una fecha ISO ("2023-05-12") en texto legible.
 * Se construye la fecha con componentes locales para evitar desfases
 * de zona horaria que ocurren al usar new Date("2023-05-12").
 * @param {string|null|undefined} fecha
 * @returns {string}
 */
export function formatearFecha(fecha) {
  if (!fecha) {
    return '-'
  }

  const [anio, mes, dia] = fecha.split('-').map(Number)
  if (!anio || !mes || !dia) {
    return fecha
  }

  return formatoFecha.format(new Date(anio, mes - 1, dia))
}
