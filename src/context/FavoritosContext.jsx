import { createContext, useState, useContext } from 'react';

const FavoritosContext = createContext();

export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState([]);

  const toggleFavorito = (pelicula) => {
    const yaEsta = favoritos.find((fav) => fav.id === pelicula.id);

    if (yaEsta) {
      setFavoritos(favoritos.filter((fav) => fav.id !== pelicula.id));
    } else {
      setFavoritos([...favoritos, pelicula]);
    }
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  return useContext(FavoritosContext);
}
export { FavoritosContext }