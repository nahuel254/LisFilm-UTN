import peliculas from '../data/peliculas';
import { Link } from 'react-router-dom';
import { useFavoritos } from '../context/FavoritosContext';
import './Home.css';
import { useState } from 'react';

function Home() {
  const { favoritos, toggleFavorito } = useFavoritos();
  const [busqueda, setBusqueda] = useState('');

  const peliculasFiltradas = peliculas.filter((pelicula) =>
    pelicula.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
    <div className="buscador-container">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="icono-buscar"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
    />
  </svg>

  <input
    type="text"
    placeholder="Buscar película..."
    className="buscador"
    value={busqueda}
    onChange={(e) => setBusqueda(e.target.value)}
  />
</div>

      <div className="peliculas-container">
        {peliculasFiltradas.map((pelicula) => {
          const estaEnFav = favoritos.some((fav) => fav.id === pelicula.id);

          return (
            <div key={pelicula.id} className="pelicula-card">
              <button
                className="favorito-btn"
                onClick={() => toggleFavorito(pelicula)}
                style={{
                     color: estaEnFav ? '#e50914' : 'rgba(255, 255, 255, 0.4)' 
                      }}
                      >
                       {estaEnFav ? '❤️' : '🤍'}
              </button>

                     <Link to={`/pelicula/${pelicula.id}`}>
                       <img src={pelicula.imagen} alt={pelicula.titulo} className="pelicula-img" />
                     </Link>

<h2>{pelicula.titulo}</h2>

</div>
          );
        })}
      </div>
    </>
  );
}

export default Home;