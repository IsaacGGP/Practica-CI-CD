import { useEffect } from 'react'
import './ConfirmarEliminacion.css'

/**
 * Modal de confirmacion para eliminar un videojuego.
 *
 * Props:
 *  - videojuego: videojuego que se desea eliminar (debe tener id y titulo).
 *  - onConfirmar: se ejecuta cuando el usuario confirma la eliminacion.
 *  - onCancelar: cierra el modal sin eliminar.
 *  - eliminando: true mientras la peticion esta en curso (deshabilita botones).
 *  - error: mensaje de error para mostrar dentro del modal.
 */
function ConfirmarEliminacion({ videojuego, onConfirmar, onCancelar, eliminando, error }) {
  // Permite cerrar el modal con la tecla Escape (accesibilidad basica).
  useEffect(() => {
    function manejarTecla(evento) {
      if (evento.key === 'Escape' && !eliminando) {
        onCancelar()
      }
    }

    document.addEventListener('keydown', manejarTecla)
    return () => document.removeEventListener('keydown', manejarTecla)
  }, [onCancelar, eliminando])

  return (
    <div className="modal-fondo" role="presentation" onClick={onCancelar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-confirmacion"
        // Evita que un clic dentro del modal cierre el dialogo.
        onClick={(evento) => evento.stopPropagation()}
      >
        <h2 id="titulo-confirmacion" className="modal__titulo">
          Eliminar videojuego
        </h2>
        <p className="modal__texto">
          ¿Seguro que quieres eliminar <strong>{videojuego.titulo}</strong>? Esta
          accion no se puede deshacer.
        </p>

        {error && <p className="modal__error">{error}</p>}

        <div className="modal__acciones">
          <button
            type="button"
            className="boton boton--secundario"
            onClick={onCancelar}
            disabled={eliminando}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="boton boton--peligro"
            onClick={onConfirmar}
            disabled={eliminando}
          >
            {eliminando ? 'Eliminando...' : 'Eliminar'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmarEliminacion
