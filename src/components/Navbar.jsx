import { useState, useEffect } from 'react';

function Navbar({ cantidadCarrito, abrirCarrito }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const manejarScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', manejarScroll);
    return () => window.removeEventListener('scroll', manejarScroll);
  }, []);

  const irAInicio = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  
  const irAOfertas = () => {
    const seccionOfertas = document.getElementById('ofertas');
    if (seccionOfertas) {
      seccionOfertas.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo-container" onClick={irAInicio}>
        <span>🎮 GameStore</span>
      </div>
      
      <ul className="links">
        <li onClick={irAInicio}>Inicio</li>
        <li onClick={irAOfertas}>Ofertas</li>
        <li onClick={abrirCarrito} className="btn-nav-carrito">
          Carrito 🛒 ({cantidadCarrito})
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;