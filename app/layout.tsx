import type { Metadata, Viewport } from "next";
import { Archivo, Manrope, Unbounded } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Titulares anchos (Unbounded) y cuerpo legible (Manrope).
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
// Inicio: Archivo variable con el eje de ancho (wdth), para el titular ancho como el «VIAL» del logo.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.nombre} | Caminos, calles y rutas`,
  description:
    "Construcción vial en la provincia de Buenos Aires: movimiento de suelo, hormigón y asfalto, pavimentación, bacheo, demoliciones y alquiler de maquinaria. Pedí tu presupuesto.",
  other: {
    "page-type": "service",
    "site-kind": "other",
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f2ee",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-AR"
      data-type="service"
      data-radius="sharp"
      data-motion
      className={`${unbounded.variable} ${manrope.variable} ${archivo.variable}`}
    >
      <body>{children}{/* impeccable-live-start */}
<script src="http://localhost:8400/live.js?token=a1e181bc-543b-4d58-afaa-30b634781776"></script>
{/* impeccable-live-end */}
</body>
    </html>
  );
}
