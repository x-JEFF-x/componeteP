import { useState, useEffect } from 'react';

const bannersjuegos = [
  { id: 1, titulo: "VALORANT", subtitulo: "¡Llegaron los paquetes de VP! Recarga ahora de forma segura.", imagen: "/valorant.webp" },
  { id: 2, titulo: "FORTNITE", subtitulo: "Consigue el Club de Fortnite mensual y asegura tus PaVos.", imagen: "/fortnite.jpg" },
  { id: 3, titulo: "GENSHIN IMPACT", subtitulo: "Bendición de la Luna Nueva y Protogemas al instante.", imagen: "/genshin.webp" },
  { id: 4, titulo: "MINECRAFT", subtitulo: "¡Explora, construye y juega con Minecraft: Java Edition!", imagen: "/minecraft.png" },
  { id: 5, titulo: "HONKAI: STAR RAIL", subtitulo: "Suministros de Honkai: Star Rail para tu aventura espacial.", imagen: "/honkai.jpg" },
  { id: 6, titulo: "GRAND THEFT AUTO V", subtitulo: "¡Sumérgete en la acción con GTA V a un precio increíble!", imagen: "/gta.webp" },
];

function Hero() {
  const [indiceActual, setIndiceActual] = useState(0);

  useEffect(() => {
    const reloj = setInterval(() => {
      setIndiceActual((indiceAnterior) => {
        if (indiceAnterior === bannersjuegos.length - 1) {
          return 0;
        } else {
          return indiceAnterior + 1;
        }
      });
    }, 5000);

    return () => clearInterval(reloj);
  }, []);

  const juegoActivo = bannersjuegos[indiceActual];

  let botonesIndicadores = [];
  for (let i = 0; i < bannersjuegos.length; i++) {
    let clasePunto = "punto";
    if (indiceActual === i) {
      clasePunto = "punto activo";
    }
    
    botonesIndicadores.push(
      <div 
        key={i} 
        className={clasePunto} 
        onClick={() => setIndiceActual(i)}
      >
        {indiceActual === i && <div className="barra-progreso"></div>}
      </div>
    );
  }

  return (
    <div className="hero" style={{backgroundImage: `linear-gradient(to bottom, rgba(15, 16, 21, 0.2) 0%, rgba(15, 16, 21, 0.8) 75%, rgba(15, 16, 21, 1) 100%), url(${juegoActivo.imagen})`}}>
      <div className="hero-contenido">
        <h1>{juegoActivo.titulo}</h1>
        <p>{juegoActivo.subtitulo}</p>
      </div>
      
      <div className="indicadores">
        {botonesIndicadores}
      </div>
    </div>
  );
}

export default Hero;