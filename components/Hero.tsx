import Image from "next/image";
import fotoObra from "@/public/img/hero-obra-nocturna.jpg";

/*
  Inicio con foto nocturna de obra (composición «editorial asimétrica», según Hero-Example).
  La foto ocupa todo el inicio. El titular se apoya en el asfalto oscuro de abajo a la izquierda;
  la bajada y las acciones, abajo a la derecha. Sin filtro general: solo sombras locales
  debajo de cada bloque (ver .hero-velo en globals.css).
  Entrada: la foto se asienta, el titular sube línea por línea desde su máscara y después
  aparece la columna derecha. Todo parte de su estado final si la animación no corre.
*/
const lineas = ["Caminos, calles", "y rutas."];

export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titular">
      <div className="hero-media">
        <Image
          src={fotoObra}
          alt="Cuadrilla de C&C Vial pavimentando de noche detrás de la terminadora, bajo las luces de la máquina"
          fill
          preload
          quality={85}
          placeholder="blur"
          sizes="100vw"
          className="hero-foto"
        />
        <div className="hero-velo" aria-hidden="true" />
      </div>

      <div className="hero-contenido">
        <h1 id="hero-titular" className="hero-titular">
          {lineas.map((linea, n) => (
            <span key={linea} className="hero-linea">
              <span style={{ "--n": n } as React.CSSProperties}>{linea}</span>{" "}
            </span>
          ))}
        </h1>

        <div className="hero-lado">
          <p className="hero-bajada">
            Pavimentación, movimiento de suelo, bacheo y trabajos de hormigón y asfalto en la
            provincia de Buenos Aires.
          </p>
          <div className="hero-acciones">
            <a href="#contacto" className="btn hero-cta">
              Pedir presupuesto
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
                <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </a>
            <a href="#servicios" className="hero-enlace">
              Ver servicios
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
