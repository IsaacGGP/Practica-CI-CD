import './EstadoMensaje.css'

/**
 * Mensaje reutilizable para estados de carga, error o lista vacia.
 *
 * Props:
 *  - tipo: "cargando" | "error" | "vacio"
 *  - mensaje: texto principal a mostrar.
 *  - onReintentar: funcion opcional; si se envia, muestra un boton.
 */
function EstadoMensaje({ tipo = 'vacio', mensaje, onReintentar }) {
  return (
    <div className={`estado estado--${tipo}`} role="status">
      {tipo === 'cargando' && <span className="estado__spinner" aria-hidden="true" />}
      <p className="estado__texto">{mensaje}</p>

      {onReintentar && (
        <button type="button" className="boton boton--secundario" onClick={onReintentar}>
          Reintentar
        </button>
      )}
    </div>
  )
}

export default EstadoMensaje
