import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo.png';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="navbar-logo"> <img src={logo} alt="LisFilm Lpgo" className="logo-img" /></h2>
        <div className="navbar-links">
          <Link to="/" className="navbar-link">Inicio</Link>
          <Link to="/favoritos" className="navbar-link">Favoritos</Link>
          <Link to="/contacto" className="navbar-link">Contacto</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;