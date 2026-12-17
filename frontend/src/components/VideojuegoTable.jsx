import { formatearFecha, formatearPrecio } from '../utils/formato'
import './VideojuegoTable.css'

/**
 * Tabla presentacional con el listado de videojuegos.
 *
 * No hace peticiones ni guarda estado: solo recibe los datos y los muestra.
 * Esto la hace facil de reutilizar y de probar.
 *
 * Props:
 *  - videojuegos: arreglo de videojuegos a mostrar.
 *  - onEditar y onEliminar: funciones opcionales para acciones futuras.
 */
function VideojuegoTable({ videojuegos, onEditar, onEliminar }) {
  return (
    <div className="tabla-contenedor">
      <table className="tabla">
        <thead>
          <tr>
            <th>Titulo</th>
            <th>Desarrolladora</th>
            <th>Plataforma</th>
            <th>Genero</th>
            <th className="tabla__numero">Precio</th>
            <th className="tabla__numero">Stock</th>
            <th>Lanzamiento</th>
            <th className="tabla__acciones">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {videojuegos.map((videojuego) => (
            <tr key={videojuego.id}>
              <td className="tabla__titulo">{videojuego.titulo}</td>
              <td>{videojuego.desarrolladora}</td>
              <td>{videojuego.plataforma}</td>
              <td>{videojuego.genero}</td>
              <td className="tabla__numero">{formatearPrecio(videojuego.precio)}</td>
              <td className="tabla__numero">
                <span
                  className={`badge ${
                    videojuego.stock > 0 ? 'badge--disponible' : 'badge--agotado'
                  }`}
                >
                  {videojuego.stock}
                </span>
              </td>
              <td>{formatearFecha(videojuego.fechaLanzamiento)}</td>
              <td className="tabla__acciones">
                <button
                  type="button"
                  className="boton boton--secundario"
                  onClick={() => onEditar?.(videojuego)}
                  disabled={!onEditar}
                  title={onEditar ? 'Editar videojuego' : 'Disponible proximamente'}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="boton boton--peligro"
                  onClick={() => onEliminar?.(videojuego)}
                  disabled={!onEliminar}
                  title={onEliminar ? 'Eliminar videojuego' : 'Disponible proximamente'}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default VideojuegoTable
