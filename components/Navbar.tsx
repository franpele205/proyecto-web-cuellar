"use client";

import { useEffect, useRef, useState } from "react";

// Enlaces simples. «Pedir presupuesto» no va acá: vive una sola vez, como botón principal del inicio.
const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#empresa", label: "La empresa" },
  { href: "#camino", label: "El camino" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  // Sobre la foto del inicio la barra es transparente y clara; en el resto de la página, sólida.
  const [sobreFoto, setSobreFoto] = useState(true);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Cerrar el menú con Escape y devolver el foco al botón que lo abrió
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // La barra queda transparente mientras el inicio ocupa la franja superior de la pantalla.
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setSobreFoto(entry.isIntersecting), {
      rootMargin: "0px 0px -92% 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const modo = sobreFoto && !open ? "foto" : "solido";

  return (
    <header className="nav" data-modo={modo}>
      <div className="nav-fila">
        <a href="#inicio" className="nav-marca" aria-label="C&C Vial, ir al inicio">
          {/* El logo se pinta con CSS (máscara) para poder cambiar de color al apuntarlo. */}
          <span className="nav-logo" aria-hidden="true" />
        </a>

        <nav aria-label="Principal" className="nav-enlaces">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-enlace">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          ref={menuButton}
          type="button"
          className="nav-menu"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" />
            ) : (
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.8" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-movil" aria-label="Menú móvil" className="menu-movil lg:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-[var(--line)]">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-3xl font-medium tracking-tight"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Línea de pintura: avanza a medida que bajás por la página */}
      <span aria-hidden="true" className="scroll-progress" />
    </header>
  );
}
