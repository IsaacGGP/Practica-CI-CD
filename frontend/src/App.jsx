import './App.css'

/**
 * Componente raiz de la aplicacion.
 *
 * Por ahora solo muestra la estructura visual base (cabecera + contenido).
 * Las pantallas del CRUD (listado, formulario, detalle) se agregaran en
 * los siguientes pasos.
 */
function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Tienda de Videojuegos</h1>
        <p className="app__subtitle">Practica de CI/CD - React + Spring Boot</p>
      </header>

      <main className="app__main">
        <section className="card">
          <h2>Frontend listo</h2>
          <p>
            La base del frontend esta configurada. El servicio para consumir la
            API de videojuegos ya esta disponible en{' '}
            <code>src/services/videojuegosService.js</code>.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
