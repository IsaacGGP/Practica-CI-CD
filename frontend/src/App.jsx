import EstadoMensaje from './components/EstadoMensaje'
import VideojuegoTable from './components/VideojuegoTable'
import { useVideojuegos } from './hooks/useVideojuegos'
import './App.css'

/**
 * Componente raiz de la aplicacion.
 *
 * Obtiene la lista de videojuegos con el hook useVideojuegos y decide
 * que mostrar segun el estado: cargando, error, lista vacia o tabla.
 */
function App() {
  const { videojuegos, cargando, error, recargar } = useVideojuegos()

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
            <button
              type="button"
              className="boton boton--secundario"
              onClick={recargar}
              disabled={cargando}
            >
              {cargando ? 'Cargando...' : 'Recargar'}
            </button>
          </div>

          {/* Renderizado condicional segun el estado de la peticion */}
          {cargando && (
            <EstadoMensaje tipo="cargando" mensaje="Cargando videojuegos..." />
          )}

          {!cargando && error && (
            <EstadoMensaje
              tipo="error"
              mensaje={error}
              onReintentar={recargar}
            />
          )}

          {!cargando && !error && videojuegos.length === 0 && (
            <EstadoMensaje
              tipo="vacio"
              mensaje="Todavia no hay videojuegos registrados."
            />
          )}

          {!cargando && !error && videojuegos.length > 0 && (
            <VideojuegoTable videojuegos={videojuegos} />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
