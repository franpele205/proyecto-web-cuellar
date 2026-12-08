import Image from "next/image";
import fotoCuadrilla from "@/public/img/obra-cuadrilla.jpg";
import fotoTerminadora from "@/public/img/obra-terminadora.jpg";
import fotoCalzada from "@/public/img/obra-calzada.jpg";

/*
  La empresa: quién está detrás y con qué trabaja. Solo datos de EMPRESA.md.
  Las fotos son reales; no llevan lugar ni fecha hasta que estén confirmados.
*/
const hechos = [
  {
    dato: "Más de 10 años",
    detalle: "de experiencia práctica en obras viales.",
  },
  {
    dato: "Padre e hijo",
    detalle: "Juan Cruz y Norberto Cuellar fundaron la empresa, la dirigen y están en la obra.",
  },
  {
    dato: "Equipo propio",
    detalle:
      "Camiones, una minicargadora y una retropala. Sumamos maquinaria alquilada cuando la obra lo pide.",
  },
  {
    dato: "Provincia de Buenos Aires",
    detalle: "Obras en distintos puntos de la provincia, incluidos trabajos en el Puerto de Buenos Aires.",
  },
];

const fotos = [
  { src: fotoCuadrilla, alt: "Cuadrilla con palas y rastrillos detrás de la terminadora, sobre asfalto recién tendido" },
  { src: fotoTerminadora, alt: "Terminadora y rodillo compactador trabajando con la cuadrilla" },
  { src: fotoCalzada, alt: "Calzada con asfalto nuevo, delimitada con conos y barreras" },
];

export default function Company() {
  return (
    <section id="empresa" className="empresa" aria-labelledby="empresa-titulo">
      <div className="wrap">
        <div className="grilla items-end">
          <h2 id="empresa-titulo" className="empresa-titulo col-span-12 lg:col-span-7">
            Una empresa de padre e hijo, en obra hace más de diez años.
          </h2>
          <p className="bajada col-span-12 lg:col-span-5">
            C&amp;C Vial se apoya en la experiencia de sus responsables y de los operarios que
            trabajan con ellos: responsabilidad en la ejecución, atención a los detalles y trato
            directo.
          </p>
        </div>

        <div className="empresa-cuerpo">
          <div className="empresa-datos">
            <ul className="empresa-hechos">
              {hechos.map((h) => (
                <li key={h.dato}>
                  <span className="empresa-dato">{h.dato}</span>
                  <span className="empresa-detalle">{h.detalle}</span>
                </li>
              ))}
            </ul>
            <a href="#contacto" className="empresa-enlace">
              Hablar con nosotros
            </a>
          </div>

          <ul className="empresa-fotos" aria-label="Fotos de obra">
            {fotos.map((f) => (
              <li key={f.alt}>
                <Image
                  src={f.src}
                  alt={f.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 32vw, 68vw"
                  className="empresa-foto"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
