import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Card from './components/Card';
import Footer from './components/Footer';
import './App.css';

const juegosDestacados = [
  { id: 1, titulo: "Minecraft: Java Edition", precio: "25.00", imagen: "/minecraft.png" },
  { id: 2, titulo: "Genshin Impact - 1000 Protogemas", precio: "15.00", imagen: "/genshin.webp" },
  { id: 3, titulo: "Fortnite Club - 1 Mes", precio: "11.99", imagen: "/fortnite.jpg" },
  { id: 4, titulo: "Honkai: Star Rail - Suministros", precio: "4.99", imagen: "/honkai.jpg" },
  { id: 5, titulo: "Valorant - 1000 VP", precio: "9.99", imagen: "/valorant.webp" },
  { id: 6, titulo: "Grand Theft Auto V", precio: "14.99", imagen: "/gta.webp" },
];

function App() {
  const [carrito, setCarrito] = useState([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  function manejarCarrito(juego) {
    let nuevoCarrito = [];
    let yaExiste = false;

    for (let i = 0; i < carrito.length; i++) {
      if (carrito[i].id === juego.id) { 
        yaExiste = true;
      } else {
        nuevoCarrito.push(carrito[i]);
      }
    }

    if (!yaExiste) {
      nuevoCarrito.push(juego);
    }
    setCarrito(nuevoCarrito);
  }

  function comprobarSiEsta(id) {
    for (let i = 0; i < carrito.length; i++) {
      if (carrito[i].id === id) {
        return true;
      }
    }
    return false;
  }

  let total = 0;
  for (let i = 0; i < carrito.length; i++) {
    total = total + parseFloat(carrito[i].precio);
  }

  let iva = total * 0.15;
  let descuento = total * 0.10;
  let totalFinal = total + iva - descuento;

  return (
    <div className="contenedor-principal">
      <Navbar 
        cantidadCarrito={carrito.length} 
        abrirCarrito={() => setMostrarCarrito(true)} 
      />
      
      <div id="inicio">
        <Hero />
      </div>
      
      <h2 id="ofertas" className="titulo-seccion">Ofertas Destacadas</h2>
      <div className="tarjetas-container">
        {juegosDestacados.map((juego) => (
          <Card 
            key={juego.id}
            titulo={juego.titulo} 
            precio={juego.precio} 
            imagen={juego.imagen}
            comprado={comprobarSiEsta(juego.id)}
            alHacerClic={() => manejarCarrito(juego)}
          />
        ))}
      </div>

      {mostrarCarrito && (
        <div className="modal-overlay" onClick={() => setMostrarCarrito(false)}>
          <div className="modal-carrito" onClick={(e) => e.stopPropagation()}>
            
            <div className="modal-header">
              <h2>Tu Carrito 🛒</h2>
              <button className="btn-cerrar" onClick={() => setMostrarCarrito(false)}>X</button>
            </div>

            <div className="modal-body">
              {carrito.length === 0 ? (
                <p className="texto-vacio">El carrito está vacío. ¡Añade algún juego!</p>
              ) : (
                carrito.map((item) => (
                  <div key={item.id} className="item-carrito">
                    <span>{item.titulo}</span>
                    <span>${item.precio}</span>
                  </div>
                ))
              )}
            </div>

            <div className="modal-footer">
              <div className="totales-contenedor">
                <div className="fila-total">
                  <span>Subtotal:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="fila-total">
                  <span>IVA (15%):</span>
                  <span>${iva.toFixed(2)}</span>
                </div>
                <div className="fila-total">
                  <span>Descuento (10%):</span>
                  <span>${descuento.toFixed(2)}</span>
                </div>
                <div className="fila-total total-final">
                  <span>Total a pagar:</span>
                  <span>${totalFinal.toFixed(2)}</span>
                </div>
              </div>
              
              <button className="btn-pagar">Proceder al Pago</button>
            </div>

          </div>
        </div>
      )}

      <div id="soporte">
        <Footer />
      </div>
    </div>
  );
}

export default App;