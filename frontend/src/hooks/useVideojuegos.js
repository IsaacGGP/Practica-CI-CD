import { useCallback, useEffect, useState } from 'react'
import { listarVideojuegos } from '../services/videojuegosService'

/**
 * Hook personalizado para obtener la lista de videojuegos.
 *
 * Encapsula los tres estados tipicos de una peticion asincrona:
 *  - cargando: la peticion esta en curso.
 *  - error: la peticion fallo (mensaje listo para mostrar).
 *  - videojuegos: datos recibidos correctamente.
 *
 * Tambien expone "recargar" para volver a pedir la lista (por ejemplo,
 * al pulsar un boton de reintentar o despues de crear/editar).
 */
export function useVideojuegos() {
  const [videojuegos, setVideojuegos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  // Cambiar este contador vuelve a ejecutar el efecto de carga.
  const [recargaKey, setRecargaKey] = useState(0)

  /**
   * Solicita al usuario que se vuelva a cargar la lista.
   * Se usa en el boton "Recargar" y en "Reintentar".
   */
  const recargar = useCallback(() => {
    setCargando(true)
    setError(null)
    setRecargaKey((key) => key + 1)
  }, [])

  // Efecto que ejecuta la peticion cada vez que cambia recargaKey.
  useEffect(() => {
    // "activo" evita actualizar el estado si el componente ya se desmonto
    // (o si React vuelve a ejecutar el efecto en StrictMode).
    let activo = true

    async function cargar() {
      try {
        const datos = await listarVideojuegos()
        if (!activo) return
        // Nos aseguramos de guardar siempre un arreglo, incluso si el backend
        // devuelve un valor inesperado.
        setVideojuegos(Array.isArray(datos) ? datos : [])
      } catch (err) {
        if (!activo) return
        setError(err.message ?? 'No se pudieron cargar los videojuegos')
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargar()

    return () => {
      activo = false
    }
  }, [recargaKey])

  return { videojuegos, cargando, error, recargar }
}
