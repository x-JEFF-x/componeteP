export default function Card(props) {
  return (
    <div className="card">
      <img src={props.imagen} alt={props.titulo} className="card-img" />
      <div className="card-contenido">
        <h3>{props.titulo}</h3>
        <p className="precio">${props.precio}</p>
        <button 
          onClick={props.alHacerClic} 
          className={props.comprado ? 'btn-comprado' : 'btn-comprar'}
        >
          {props.comprado ? '❌ Cancelar' : '🛒 Comprar'}
        </button>
      </div>
    </div>
  );
}