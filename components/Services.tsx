"use client";

import type { CSSProperties } from "react";

// Los servicios confirmados en EMPRESA.md, con los ejes principales primero.
// Cada uno muestra una muestra de su material, que se abre al apuntarlo.
const servicios = [
  {
    titulo: "Movimiento de suelo",
    texto: "Desmonte, relleno, nivelación y compactación para dejar la base lista.",
    fill: "#7b5b3d",
    textura: "url(/texturas/subrasante.svg)",
  },
  {
    titulo: "Trabajos de hormigón y asfalto",
    texto: "Calzadas, accesos y superficies en hormigón o en asfalto.",
    fill: "#3b4148",
    textura: "url(/texturas/carpeta.svg)",
  },
  {
    titulo: "Pavimentación y repavimentación",
    texto: "Pavimento nuevo y renovación de calzadas gastadas.",
    fill: "#2a2f35",
    textura: "url(/texturas/carpeta.svg)",
  },
  {
    titulo: "Construcción y mantenimiento de calles y rutas",
    texto: "Calles y rutas nuevas, y el mantenimiento para que sigan en servicio.",
    fill: "#6a7077",
    textura: "url(/texturas/base.svg)",
  },
  {
    titulo: "Bacheo y mantenimiento vial",
    texto: "Reparación de baches y del pavimento dañado antes de que el problema crezca.",
    fill: "#4a5058",
    textura: "url(/texturas/carpeta.svg)",
  },
  {
    titulo: "Demoliciones",
    texto: "Demolición de pavimentos y estructuras para empezar de nuevo.",
    fill: "#736a5e",
    textura: "url(/texturas/subbase.svg)",
  },
  {
    titulo: "Alquiler de maquinaria",
    texto: "Equipos para tu obra. Contanos qué necesitás y por cuánto tiempo.",
    fill: "#1d2125",
    textura: "none",
  },
];

export default function Services() {
  return (
    <section id="servicios">
      <div className="wrap">
        <div className="grilla items-end">
          <h2 className="titulo col-span-12 lg:col-span-7">Servicios de obra vial</h2>
          <p className="bajada col-span-12 lg:col-span-5">
            Nuestro fuerte es el movimiento de suelo y las obras de hormigón y asfalto.
            Elegí un servicio y contanos qué necesitás.
          </p>
        </div>

        <ul className="servicios-lista mt-6 border-t border-[var(--line)] lg:mt-8">
          {servicios.map((s) => (
            <li key={s.titulo}>
              <a
                href="#contacto"
                className="servicio"
                style={{ "--fill": s.fill, "--textura": s.textura } as CSSProperties}
                // Deja elegido este servicio en el formulario de consulta
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("ccvial:servicio", { detail: s.titulo }))
                }
              >
                <span className="servicio-caja">
                  <span className="servicio-bloque" aria-hidden="true" />
                  <span className="servicio-nombre">{s.titulo}</span>
                </span>
                <span className="servicio-texto">{s.texto}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
