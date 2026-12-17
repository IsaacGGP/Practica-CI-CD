import { useEffect } from 'react'
import './Notificacion.css'

/**
 * Notificacion flotante para mensajes de exito.
 *
 * Se cierra sola despues de unos segundos o cuando el usuario pulsa "Cerrar".
 * El temporizador se limpia si el componente se desmonta para evitar
 * actualizaciones de estado innecesarias.
 */
function Notificacion({ mensaje, onCerrar, duracionMs = 4000 }) {
  useEffect(() => {
    const temporizador = setTimeout(onCerrar, duracionMs)
    return () => clearTimeout(temporizador)
  }, [onCerrar, duracionMs])

  return (
    <div className="notificacion" role="status" aria-live="polite">
      <span className="notificacion__icono" aria-hidden="true">
        ✓
      </span>
      <p className="notificacion__texto">{mensaje}</p>
      <button
        type="button"
        className="notificacion__cerrar"
        onClick={onCerrar}
        aria-label="Cerrar notificacion"
      >
        ×
      </button>
    </div>
  )
}

export default Notificacion
