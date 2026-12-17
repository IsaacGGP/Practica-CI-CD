import { useState } from 'react'
import { actualizarVideojuego, crearVideojuego } from '../services/videojuegosService'
import './VideojuegoForm.css'

// Valores iniciales del formulario. Los campos numericos empiezan vacios
// para distinguir "sin escribir" de un cero real.
const FORMULARIO_VACIO = {
  titulo: '',
  desarrolladora: '',
  plataforma: '',
  genero: '',
  precio: '',
  stock: '',
  fechaLanzamiento: '',
}

/**
 * Convierte un videojuego del backend en los valores del formulario.
 * Los numeros se pasan a string porque los <input> trabajan con texto.
 */
function videojuegoAFormulario(videojuego) {
  if (!videojuego) {
    return FORMULARIO_VACIO
  }

  return {
    titulo: videojuego.titulo ?? '',
    desarrolladora: videojuego.desarrolladora ?? '',
    plataforma: videojuego.plataforma ?? '',
    genero: videojuego.genero ?? '',
    precio: videojuego.precio !== null && videojuego.precio !== undefined
      ? String(videojuego.precio)
      : '',
    stock: videojuego.stock !== null && videojuego.stock !== undefined
      ? String(videojuego.stock)
      : '',
    fechaLanzamiento: videojuego.fechaLanzamiento ?? '',
  }
}

/**
 * Valida los datos en el cliente antes de enviarlos al backend.
 * El backend tambien valida (nunca se debe confiar solo en el cliente),
 * pero validar aqui mejora la experiencia del usuario.
 *
 * @param {Object} datos Valores del formulario (strings).
 * @returns {Object} Objeto con los errores por campo. Vacio si todo esta bien.
 */
function validarFormulario(datos) {
  const errores = {}

  if (!datos.titulo.trim()) {
    errores.titulo = 'El titulo es obligatorio'
  }
  if (!datos.desarrolladora.trim()) {
    errores.desarrolladora = 'La desarrolladora es obligatoria'
  }
  if (!datos.plataforma.trim()) {
    errores.plataforma = 'La plataforma es obligatoria'
  }
  if (!datos.genero.trim()) {
    errores.genero = 'El genero es obligatorio'
  }

  const precio = Number(datos.precio)
  if (datos.precio === '' || Number.isNaN(precio) || precio < 0) {
    errores.precio = 'El precio es obligatorio y no puede ser negativo'
  }

  const stock = Number(datos.stock)
  if (datos.stock === '' || !Number.isInteger(stock) || stock < 0) {
    errores.stock = 'El stock es obligatorio y debe ser un entero mayor o igual a 0'
  }

  if (!datos.fechaLanzamiento) {
    errores.fechaLanzamiento = 'La fecha de lanzamiento es obligatoria'
  } else {
    const hoy = new Date()
    hoy.setHours(0, 0, 0, 0)
    const fecha = new Date(`${datos.fechaLanzamiento}T00:00:00`)
    if (fecha > hoy) {
      errores.fechaLanzamiento = 'La fecha no puede ser futura'
    }
  }

  return errores
}

/**
 * Formulario para crear o editar un videojuego.
 *
 * Props:
 *  - videojuego: si se envia, el formulario entra en modo edicion con sus datos.
 *  - onGuardado: se ejecuta con el videojuego guardado (creado o actualizado).
 *  - onCancelar: oculta el formulario sin guardar.
 */
function VideojuegoForm({ videojuego, onGuardado, onCancelar }) {
  const modoEdicion = Boolean(videojuego)
  const [datos, setDatos] = useState(() => videojuegoAFormulario(videojuego))
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState(null)
  const [guardando, setGuardando] = useState(false)

  /**
   * Actualiza un campo del formulario y limpia su error para que el usuario
   * vea el mensaje desaparecer mientras corrige.
   */
  function manejarCambio(evento) {
    const { name, value } = evento.target
    setDatos((anteriores) => ({ ...anteriores, [name]: value }))
    setErrores((anteriores) => ({ ...anteriores, [name]: undefined }))
    setErrorGeneral(null)
  }

  async function manejarEnvio(evento) {
    evento.preventDefault()

    const erroresCliente = validarFormulario(datos)
    if (Object.keys(erroresCliente).length > 0) {
      setErrores(erroresCliente)
      return
    }

    setGuardando(true)
    setErrorGeneral(null)

    // Convertimos los campos numericos de string a numero antes de enviar.
    const payload = {
      titulo: datos.titulo.trim(),
      desarrolladora: datos.desarrolladora.trim(),
      plataforma: datos.plataforma.trim(),
      genero: datos.genero.trim(),
      precio: Number(datos.precio),
      stock: Number(datos.stock),
      fechaLanzamiento: datos.fechaLanzamiento,
    }

    try {
      // La unica diferencia entre modos es el servicio que se invoca.
      const guardado = modoEdicion
        ? await actualizarVideojuego(videojuego.id, payload)
        : await crearVideojuego(payload)

      setDatos(FORMULARIO_VACIO)
      setErrores({})
      onGuardado?.(guardado)
    } catch (err) {
      // El backend devuelve fieldErrors cuando falla la validacion.
      if (err.fieldErrors) {
        setErrores(err.fieldErrors)
      } else {
        setErrorGeneral(err.message ?? 'No se pudo guardar el videojuego')
      }
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio} noValidate>
      <h3 className="formulario__titulo">
        {modoEdicion ? 'Editar videojuego' : 'Nuevo videojuego'}
      </h3>

      <div className="formulario__grid">
        <Campo
          label="Titulo"
          name="titulo"
          value={datos.titulo}
          onChange={manejarCambio}
          error={errores.titulo}
          maxLength={150}
          placeholder="Ej. The Legend of Zelda"
        />

        <Campo
          label="Desarrolladora"
          name="desarrolladora"
          value={datos.desarrolladora}
          onChange={manejarCambio}
          error={errores.desarrolladora}
          maxLength={150}
          placeholder="Ej. Nintendo"
        />

        <Campo
          label="Plataforma"
          name="plataforma"
          value={datos.plataforma}
          onChange={manejarCambio}
          error={errores.plataforma}
          maxLength={100}
          placeholder="Ej. Nintendo Switch"
        />

        <Campo
          label="Genero"
          name="genero"
          value={datos.genero}
          onChange={manejarCambio}
          error={errores.genero}
          maxLength={100}
          placeholder="Ej. Aventura"
        />

        <Campo
          label="Precio (MXN)"
          name="precio"
          type="number"
          step="0.01"
          min="0"
          value={datos.precio}
          onChange={manejarCambio}
          error={errores.precio}
          placeholder="Ej. 69.99"
        />

        <Campo
          label="Stock"
          name="stock"
          type="number"
          step="1"
          min="0"
          value={datos.stock}
          onChange={manejarCambio}
          error={errores.stock}
          placeholder="Ej. 10"
        />

        <Campo
          label="Fecha de lanzamiento"
          name="fechaLanzamiento"
          type="date"
          value={datos.fechaLanzamiento}
          onChange={manejarCambio}
          error={errores.fechaLanzamiento}
        />
      </div>

      {errorGeneral && <p className="formulario__error-general">{errorGeneral}</p>}

      <div className="formulario__acciones">
        <button
          type="button"
          className="boton boton--secundario"
          onClick={onCancelar}
          disabled={guardando}
        >
          Cancelar
        </button>
        <button type="submit" className="boton boton--primario" disabled={guardando}>
          {guardando
            ? 'Guardando...'
            : modoEdicion
              ? 'Guardar cambios'
              : 'Guardar videojuego'}
        </button>
      </div>
    </form>
  )
}

/**
 * Campo de texto reutilizable con etiqueta y mensaje de error.
 * Mantiene el formulario principal mas corto y facil de leer.
 */
function Campo({ label, name, error, ...props }) {
  const idError = `${name}-error`

  return (
    <div className="campo">
      <label className="campo__label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        className={`campo__input ${error ? 'campo__input--error' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? idError : undefined}
        {...props}
      />
      {error && (
        <span id={idError} className="campo__error">
          {error}
        </span>
      )}
    </div>
  )
}

export default VideojuegoForm
