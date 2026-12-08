// Datos del emprendimiento. Completá lo que tengas: lo que dejes vacío ("")
// simplemente no se muestra en la web.
export const site = {
  nombre: "C&C Vial",
  marca: "C&C Vial",
  rubro: "Obras viales",
  zona: "Provincia de Buenos Aires",
  email: "", // ej: "contacto@tudominio.com.ar"
  whatsapp: "5491128870004", // solo números con código de país (54 9 + área sin 0 + número sin 15)
  telefono: "11 2887-0004", // cómo se muestra el número en la web
};

// Enlace a WhatsApp, con un mensaje ya escrito si se pasa uno.
export const enlaceWhatsapp = (texto?: string) =>
  `https://wa.me/${site.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;
