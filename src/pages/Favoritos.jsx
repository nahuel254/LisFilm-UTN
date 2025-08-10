import { useFavoritos } from '../context/FavoritosContext';
import { Link } from 'react-router-dom';
import './Favoritos.css';

function Favoritos() {
  const { favoritos } = useFavoritos();

  return (
    <div className="favoritos-page">
      <h1>Mis Favoritos</h1>

      {favoritos.length === 0 ? (
        <div className="sin-favoritos">
          Aun no tienes favoritos :/
        </div>
      ) : (
        <div className="peliculas-container">
          {favoritos.map((pelicula) => (
            <div key={pelicula.id} className="pelicula-card">
              <Link to={`/pelicula/${pelicula.id}`}>
                <img
                  src={pelicula.imagen}
                  alt={pelicula.titulo}
                  className="pelicula-img"
                />
              </Link>
              <h2>{pelicula.titulo}</h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favoritos;