"use client";

import { useEffect, useState, type FormEvent } from "react";
import { enlaceWhatsapp, site } from "@/lib/site";

// Las mismas obras que la lista de servicios (EMPRESA.md), más una abierta.
const obras = [
  "Movimiento de suelo",
  "Trabajos de hormigón y asfalto",
  "Pavimentación y repavimentación",
  "Construcción y mantenimiento de calles y rutas",
  "Bacheo y mantenimiento vial",
  "Demoliciones",
  "Alquiler de maquinaria",
  "Otra obra",
];

/*
  El formulario no guarda ni envía nada por su cuenta: arma el mensaje y lo abre en
  WhatsApp, que es el canal de contacto de C&C Vial. Así ninguna consulta se pierde
  en silencio. Si el número no está cargado en lib/site.ts, el envío queda desactivado.
*/
export default function Contact() {
  const [abierto, setAbierto] = useState(false);
  const [tipo, setTipo] = useState("");
  const conWhatsapp = Boolean(site.whatsapp);

  // Si llega desde un servicio de la lista, ese servicio queda elegido.
  useEffect(() => {
    const onServicio = (e: Event) => setTipo((e as CustomEvent<string>).detail);
    window.addEventListener("ccvial:servicio", onServicio);
    return () => window.removeEventListener("ccvial:servicio", onServicio);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!conWhatsapp) return;
    const form = e.currentTarget;
    // `required` acepta un campo con solo espacios: lo marcamos vacío y avisamos.
    for (const campo of Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input, textarea",
      ),
    )) {
      campo.setCustomValidity(campo.value.trim() ? "" : "Completá este campo.");
    }
    if (!form.reportValidity()) return;
    const datos = new FormData(form);
    const texto = [
      `Hola, soy ${String(datos.get("nombre")).trim()}. Quiero pedir un presupuesto.`,
      `Obra: ${tipo}`,
      `Dónde: ${String(datos.get("lugar")).trim()}`,
      String(datos.get("mensaje")).trim(),
    ].join("\n");
    window.open(enlaceWhatsapp(texto), "_blank", "noopener");
    setAbierto(true);
  }

  return (
    <section id="contacto" className="contacto">
      <div className="contacto-asfalto">
        <div className="contacto-asfalto-texto">
          <h2 className="titulo">Contanos qué obra necesitás</h2>
          <p className="bajada">
            Escribinos qué querés hacer y dónde. Te respondemos por WhatsApp
            para coordinar una visita o pasarte un presupuesto.
          </p>

          {(site.email || site.whatsapp || site.zona) && (
            <ul className="contacto-medios">
              {site.whatsapp && (
                <li>
                  <a className="link-draw font-medium" href={enlaceWhatsapp()}>
                    Escribir por WhatsApp
                  </a>
                  <span className="contacto-numero">{site.telefono}</span>
                </li>
              )}
              {site.email && (
                <li>
                  <a
                    className="link-draw font-medium"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>
                </li>
              )}
              {site.zona && <li className="contacto-zona">{site.zona}</li>}
            </ul>
          )}

          {/* Lo que hace falta para responder bien, dicho en grande */}
          <p className="contacto-preguntas">
            <span>Qué obra.</span>
            <span>Dónde.</span>
            <span>Para cuándo.</span>
          </p>
        </div>
        <div className="contacto-calzada" aria-hidden="true" />
      </div>

      <div className="contacto-claro">
        {abierto && (
          <div role="status" className="detalle-in">
            <h3 className="text-3xl font-medium leading-tight">
              Tu consulta está en WhatsApp
            </h3>
            <p className="bajada mt-3">
              Se abrió una conversación con el mensaje listo. Revisalo y tocá
              enviar para que nos llegue. Si no se abrió,{" "}
              <a className="link-draw font-medium" href={enlaceWhatsapp()}>
                escribinos al {site.telefono}
              </a>
              .
            </p>
            <button
              type="button"
              className="btn btn-secondary mt-6"
              onClick={() => setAbierto(false)}
            >
              Volver al formulario
            </button>
          </div>
        )}
        {/* Queda montado mientras se ve la confirmación: al volver, lo escrito sigue ahí. */}
        <form
          onSubmit={onSubmit}
          onInput={(e) =>
            (e.target as HTMLInputElement).setCustomValidity?.("")
          }
          className="contacto-form"
          hidden={abierto}
        >
          <label className="campo">
            <span>Nombre</span>
            <input name="nombre" type="text" required autoComplete="name" />
            <span className="campo-linea" aria-hidden="true" />
          </label>
          <label className="campo">
            <span>Dónde es la obra</span>
            <input
              name="lugar"
              type="text"
              required
              autoComplete="address-level2"
              placeholder="Localidad o partido"
            />
            <span className="campo-linea" aria-hidden="true" />
          </label>
          <label className="campo contacto-ancho">
            <span>Tipo de obra</span>
            <select
              name="tipo"
              required
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >
              <option value="" disabled>
                Elegí una opción
              </option>
              {obras.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <span className="campo-linea" aria-hidden="true" />
          </label>
          <label className="campo campo-crece contacto-ancho">
            <span>Contanos de la obra</span>
            <textarea
              name="mensaje"
              rows={3}
              required
              placeholder="Qué hay que hacer y para cuándo."
            />
            <span className="campo-linea" aria-hidden="true" />
          </label>
          <div className="contacto-ancho contacto-enviar">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!conWhatsapp}
            >
              Enviar por WhatsApp
            </button>
            <p className="contacto-nota">
              {conWhatsapp
                ? "Se abre WhatsApp con tu mensaje listo para enviar."
                : "El envío todavía no está activo."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
