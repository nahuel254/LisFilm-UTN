import { useParams, useNavigate } from 'react-router-dom';
import peliculas from '../data/peliculas';
import { FavoritosContext } from '../context/FavoritosContext';
import { useContext } from 'react';
import './Detalle.css';

function Detalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pelicula = peliculas.find((p) => p.id === parseInt(id));
  const { favoritos, toggleFavorito } = useContext(FavoritosContext);
  const esFavorito = favoritos.some((fav) => fav.id === pelicula.id);

  if (!pelicula) {
    return <div style={{ padding: '2rem' }}>Película no encontrada.</div>;
  }

  return (
    <div
      className="detalle-container"
      style={{
        backgroundImage: `url(${pelicula.imagen})`,
      }}
    >
      <div className="detalle-contenido">
        <img src={pelicula.imagen} alt={pelicula.titulo} className="detalle-img" />
        <div className="detalle-info">
          <h1>{pelicula.titulo}</h1>
          <p>{pelicula.descripcion}</p>
          <div className="detalle-botones">
            <button
              className="favorito-btn1"
              onClick={() => toggleFavorito(pelicula)}
            >
              <span className="icono">
                {esFavorito ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#e50914" viewBox="0 0 24 24">
                    <path d="M6 2a2 2 0 0 0-2 2v18l8-5.5 8 5.5V4a2 2 0 0 0-2-2H6z"/>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#000" viewBox="0 0 24 24">
                    <path d="M6 2a2 2 0 0 0-2 2v18l8-5.5 8 5.5V4a2 2 0 0 0-2-2H6z"/>
                  </svg>
                )}
              </span>
              {esFavorito ? 'Quitar de favoritos' : 'Añadir a favoritos'}
            </button>

            {/* Botón de volver dinámico */}
            <button className="favorito-btn1" onClick={() => navigate(-1)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
                style={{ width: "1em", height: "1em" }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detalle;