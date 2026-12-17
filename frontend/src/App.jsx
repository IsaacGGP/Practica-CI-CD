import { useCallback, useState } from 'react'
import ConfirmarEliminacion from './components/ConfirmarEliminacion'
import EstadoMensaje from './components/EstadoMensaje'
import Notificacion from './components/Notificacion'
import VideojuegoForm from './components/VideojuegoForm'
import VideojuegoTable from './components/VideojuegoTable'
import { useVideojuegos } from './hooks/useVideojuegos'
import { eliminarVideojuego } from './services/videojuegosService'
import './App.css'

/**
 * Componente raiz de la aplicacion.
 *
 * Obtiene la lista de videojuegos con el hook useVideojuegos y decide
 * que mostrar segun el estado: cargando, error, lista vacia o tabla.
 * Tambien controla el formulario (crear/editar), el modal de eliminacion
 * y la notificacion de exito.
 */
function App() {
  const { videojuegos, cargando, error, recargar } = useVideojuegos()
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  // null = modo creacion; un videojuego = modo edicion.
  const [videojuegoEnEdicion, setVideojuegoEnEdicion] = useState(null)
  // null = modal cerrado; un videojuego = esperando confirmacion.
  const [videojuegoAEliminar, setVideojuegoAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminar, setErrorEliminar] = useState(null)
  const [mensajeExito, setMensajeExito] = useState(null)

  // useCallback mantiene la misma referencia de la funcion entre renders,
  // lo que evita reiniciar el temporizador de la notificacion.
  const cerrarNotificacion = useCallback(() => setMensajeExito(null), [])

  /**
   * Abre el formulario vacio para crear un videojuego.
   * Si ya esta abierto en modo creacion, lo cierra.
   */
  function abrirFormularioCreacion() {
    if (mostrarFormulario && !videojuegoEnEdicion) {
      cerrarFormulario()
      return
    }
    setVideojuegoEnEdicion(null)
    setMostrarFormulario(true)
  }

  /** Abre el formulario con los datos del videojuego seleccionado. */
  function abrirFormularioEdicion(videojuego) {
    setVideojuegoEnEdicion(videojuego)
    setMostrarFormulario(true)
  }

  /** Cierra el formulario y descarta cualquier edicion en curso. */
  function cerrarFormulario() {
    setMostrarFormulario(false)
    setVideojuegoEnEdicion(null)
  }

  /**
   * Se ejecuta cuando el formulario guarda con exito (crea o actualiza):
   * cierra el formulario, muestra la notificacion y recarga el listado.
   */
  function manejarGuardado(videojuego) {
    const accion = videojuegoEnEdicion ? 'actualizo' : 'guardo'
    cerrarFormulario()
    setMensajeExito(`"${videojuego.titulo}" se ${accion} correctamente.`)
    recargar()
  }

  /** Abre el modal de confirmacion para un videojuego. */
  function abrirConfirmacionEliminacion(videojuego) {
    setVideojuegoAEliminar(videojuego)
    setErrorEliminar(null)
  }

  /** Cierra el modal de eliminacion (salvo que se este eliminando). */
  function cerrarConfirmacionEliminacion() {
    if (eliminando) return
    setVideojuegoAEliminar(null)
    setErrorEliminar(null)
  }

  /**
   * Elimina el videojuego confirmado. Si el backend responde con error
   * (por ejemplo 404 porque ya no existe), el mensaje se muestra en el modal.
   */
  async function confirmarEliminacion() {
    if (!videojuegoAEliminar) return

    setEliminando(true)
    setErrorEliminar(null)

    try {
      const { id, titulo } = videojuegoAEliminar
      await eliminarVideojuego(id)
      setVideojuegoAEliminar(null)
      setMensajeExito(`"${titulo}" se elimino correctamente.`)
      recargar()
    } catch (err) {
      setErrorEliminar(err.message ?? 'No se pudo eliminar el videojuego')
    } finally {
      setEliminando(false)
    }
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Tienda de Videojuegos</h1>
        <p className="app__subtitle">Practica de CI/CD - React + Spring Boot</p>
      </header>

      <main className="app__main">
        <section className="card">
          <div className="card__cabecera">
            <h2>Videojuegos</h2>
            <div className="card__acciones">
              <button
                type="button"
                className="boton boton--primario"
                onClick={abrirFormularioCreacion}
              >
                {mostrarFormulario && !videojuegoEnEdicion
                  ? 'Cerrar formulario'
                  : 'Nuevo videojuego'}
              </button>
              <button
                type="button"
                className="boton boton--secundario"
                onClick={recargar}
                disabled={cargando}
              >
                {cargando ? 'Cargando...' : 'Recargar'}
              </button>
            </div>
          </div>

          {mostrarFormulario && (
            // La key reinicia el estado interno del formulario cuando
            // cambiamos entre crear y editar (o entre distintos videojuegos).
            <VideojuegoForm
              key={videojuegoEnEdicion?.id ?? 'nuevo'}
              videojuego={videojuegoEnEdicion}
              onGuardado={manejarGuardado}
              onCancelar={cerrarFormulario}
            />
          )}

          {/* Renderizado condicional segun el estado de la peticion */}
          {cargando && (
            <EstadoMensaje tipo="cargando" mensaje="Cargando videojuegos..." />
          )}

          {!cargando && error && (
            <EstadoMensaje tipo="error" mensaje={error} onReintentar={recargar} />
          )}

          {!cargando && !error && videojuegos.length === 0 && (
            <EstadoMensaje
              tipo="vacio"
              mensaje="Todavia no hay videojuegos registrados."
            />
          )}

          {!cargando && !error && videojuegos.length > 0 && (
            <VideojuegoTable
              videojuegos={videojuegos}
              onEditar={abrirFormularioEdicion}
              onEliminar={abrirConfirmacionEliminacion}
            />
          )}
        </section>
      </main>

      {videojuegoAEliminar && (
        <ConfirmarEliminacion
          videojuego={videojuegoAEliminar}
          onConfirmar={confirmarEliminacion}
          onCancelar={cerrarConfirmacionEliminacion}
          eliminando={eliminando}
          error={errorEliminar}
        />
      )}

      {mensajeExito && (
        <Notificacion mensaje={mensajeExito} onCerrar={cerrarNotificacion} />
      )}
    </div>
  )
}

export default App
