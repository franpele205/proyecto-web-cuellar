---
name: C&C Vial
description: Sitio de una empresa vial que se muestra con su trabajo, no con metáforas.
colors:
  marking: "#fdda0d"
  marking-hover: "#ffe54a"
  night: "#0e1012"
  asphalt-deep: "#111417"
  asphalt: "#1d2125"
  asphalt-soft: "#2a2f35"
  asphalt-hover: "#3a4047"
  muted: "#474d53"
  concrete: "#e7e5e0"
  paper: "#f3f2ee"
  gravel: "#6a7077"
  subbase: "#736a5e"
  earth: "#7b5b3d"
typography:
  display:
    fontFamily: "Archivo, Arial, system-ui, sans-serif"
    fontSize: "clamp(44px, min(5.4vw, 8.8svh), 86px)"
    fontWeight: 650
    lineHeight: 0.96
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo, Arial, system-ui, sans-serif"
    fontSize: "clamp(34px, 2.2vw + 26px, 64px)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(18px, 0.4vw + 16.5px, 20px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  nav:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  sm: "4px"
spacing:
  grid-gap: "24px"
  grid-gap-phone: "12px"
  gutter-desktop: "80px"
  gutter-tablet: "48px"
  gutter-phone: "24px"
  section-top: "120px"
  section-bottom: "72px"
  nav-height: "72px"
  nav-height-phone: "56px"
components:
  button-primary:
    backgroundColor: "{colors.marking}"
    textColor: "{colors.asphalt}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 20px 0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.marking-hover}"
  button-primary-on-light:
    backgroundColor: "{colors.asphalt}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "48px"
  button-primary-on-light-hover:
    backgroundColor: "{colors.asphalt-hover}"
  link-secondary:
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    padding: "6px 0"
  nav-link:
    textColor: "{colors.paper}"
    typography: "{typography.nav}"
    padding: "8px 0"
  field:
    textColor: "{colors.asphalt}"
    padding: "8px 0"
    height: "48px"
---

# Design System: C&C Vial

## Overview

**Creative North Star: "Oficio a la vista"**

C&C Vial se muestra con lo que hace. La obra real (la máquina, la cuadrilla, el asfalto recién tendido, las luces de trabajo) es la imagen principal, y el diseño se ocupa de que se vea bien y se lea fácil. No hay metáforas ni ilustraciones decorativas: las fotos de obra, el equipo y los años de trabajo hacen el argumento, para una empresa grande, una desarrolladora o un municipio que evalúa si C&C Vial puede con su obra.

El carácter es sobrio, directo y de oficio. Pocas piezas bien resueltas: un titular ancho y grande, una bajada corta, una sola acción amarilla. La oscuridad del asfalto es el fondo natural de la marca, y el amarillo del logo aparece como la luz de trabajo: marca la acción y la identidad, nunca rellena por rellenar. El movimiento es lento y seguro, como la maquinaria; nada rebota ni llama la atención por sí mismo.

**Estado de migración:** el inicio, la barra y «La empresa» ya siguen este sistema. Servicios, El camino, Contacto y el Cierre todavía usan el estilo anterior: titulares en Unbounded, amarillo `#f5b400` e ilustraciones de plano en lugar de fotos. Cualquier trabajo sobre esas secciones las lleva a este sistema. Obras y «Cómo trabajamos» están fuera de la página (sus componentes se conservan).

**Key Characteristics:**

- La foto real de obra es la protagonista; el texto se apoya en sus zonas oscuras.
- Un solo color vivo, el amarillo del logo, usado como acción e identidad.
- Titulares en Archivo ancha, en la voz del «VIAL» del logo; cuerpo en Manrope.
- Plano por regla: la profundidad la dan la foto y las superficies, nunca una sombra.
- Movimiento lento y seguro, siempre quieto con «reducir movimiento».

## Colors

Amarillo, gris y negro, como define la marca: el amarillo del logo sobre la gama de grises del asfalto, con un claro de hormigón para leer.

### Primary

- **Amarillo C&C** (`marking`): el amarillo del logo, provisorio hasta tener el código oficial. Es el botón principal, el logo en hover sobre la foto, la línea de progreso, el subrayado de los enlaces al apuntar y la selección de texto. El amarillo anterior (`#f5b400`) todavía aparece en las secciones sin migrar y se reemplaza por este.
- **Amarillo C&C encendido** (`marking-hover`): solo el hover del botón amarillo.

### Neutral

La gama del asfalto es el gris de la marca. No se suma otro gris.

- **Noche** (`night`): el fondo del inicio, donde la foto se funde en los bordes. Es el negro más profundo de la marca.
- **Asfalto profundo** (`asphalt-deep`): superficies oscuras de sección y el cierre de la página.
- **Asfalto** (`asphalt`): texto principal sobre claro, texto del botón amarillo y botón principal sobre claro.
- **Asfalto gastado** (`asphalt-soft`): segunda superficie oscura.
- **Asfalto aclarado** (`asphalt-hover`): solo el hover del botón de asfalto.
- **Gris de lectura** (`muted`): textos secundarios sobre claro.
- **Hormigón** (`concrete`): segundo tono claro.
- **Hormigón claro** (`paper`): fondo de lectura, barra sólida y todo el texto sobre oscuro. Sobre la foto se usa al 84% para la bajada y al 100% para el titular.
- **Línea** (`rgb(29 33 37 / 0.16)`, sobre oscuro `rgb(243 242 238 / 0.18–0.22)`): divisores y el borde inferior de la barra.

### Material

Grava (`gravel`), subbase (`subbase`) y tierra (`earth`) son los colores de las capas del corte del camino. Solo representan ese material.

### Named Rules

**La regla de la luz de trabajo.** El amarillo va sobre oscuro o como relleno de un botón. Nunca es texto ni línea fina sobre fondo claro, donde no alcanza contraste. Sobre la barra sólida el logo queda oscuro y no se vuelve amarillo.

**La regla del filtro local.** La foto nunca lleva un velo oscuro parejo. La legibilidad se resuelve con sombras radiales debajo de cada bloque de texto y una franja suave bajo la barra; el resto de la foto queda con su luz original.

## Typography

**Display Font:** Archivo, variable con eje de ancho (con Arial, system-ui, sans-serif)
**Body Font:** Manrope (con system-ui, sans-serif)

**Character:** Archivo ancha y firme, en la voz del «VIAL» del logo, para pocas palabras grandes; Manrope, limpia y legible, para todo lo demás. Se lee como el cartel de una obra seria, no como un afiche.

### Hierarchy

- **Display** (650, ancho 118%, `clamp(44px, min(5.4vw, 8.8svh), 86px)`, 0.96): el titular del inicio, en líneas cortas. Uno por página. En tablet y pantallas casi cuadradas, con el inicio apilado, va a `clamp(44px, 6.6vw, 76px)`; en teléfono baja a `clamp(36px, 11vw, 50px)` con ancho 112%.
- **Headline** (650, ancho 112%, `clamp(34px, 2.2vw + 26px, 64px)`, 1.02): el título de cada sección. Hoy esas secciones usan Unbounded y migran a esta voz.
- **Lead** (400, `clamp(18px, 0.4vw + 16.5px, 20px)`, 1.5): la bajada de cada sección, hasta 34rem de ancho. La bajada del inicio va a 16px con interlínea 1.55 y hasta 36ch.
- **Body** (400, 16px, 1.55): textos de apoyo y descripciones.
- **Nav** (600, 15px): enlaces de la barra.
- **Label** (500, 14px): etiquetas de campos y datos. En minúscula y sin tracking agregado.

### Named Rules

**La regla del ancho.** El énfasis del titular lo dan el ancho y el tamaño de Archivo, no un peso mayor ni el color. Nunca va en amarillo ni en mayúsculas.

**La regla de la altura.** Los titulares grandes también se limitan por el alto de la pantalla (`svh`), para que el inicio entre completo en una ventana.

## Layout

Una columna de hasta 1280px, con canaletas de 80px que bajan a 48px por debajo de 1024px y a 24px por debajo de 640px. Dentro corre una grilla de 12 columnas con 24px de separación (12px en teléfono). La barra es fija: 72px, o 56px en teléfono.

**Inicio (composición editorial asimétrica):** ocupa exactamente la ventana (`100svh`) y la barra queda encima de la foto, sin sumar alto. La foto va a sangre completa. El titular va abajo a la izquierda, sobre el asfalto oscuro; la bajada y las acciones van abajo a la derecha, desde el 70% del ancho, pasado el operario del primer plano. Los dos bloques comparten la línea de pie (`clamp(36px, 6svh, 64px)`). En tablet vertical y teléfono la foto pasa arriba con una proporción cercana a 4:3 y el texto abajo sobre fondo liso; el inicio toma su alto natural y la sección siguiente asoma.

**Secciones:** cada una mide al menos una pantalla, con 120px arriba y 72px abajo (96px y 48px en teléfono). La apertura va con el título a la izquierda (7 columnas) y la bajada a la derecha (5), alineados abajo. Las listas son filas a todo el ancho separadas por una línea, no grillas de tarjetas.

### Named Rules

**La regla de la escena libre.** El texto sobre una foto nunca tapa la máquina, las personas ni las luces. Antes de ubicar un bloque se mapea la foto y el texto va a las zonas de asfalto o cielo; si en una proporción de pantalla no entra, la composición se apila.

## Elevation & Depth

Sin sombras de elevación. La profundidad la dan la foto (su propia profundidad de campo y la luz nocturna) y la sucesión de superficies enteras de asfalto y hormigón. Las únicas sombras del sitio son el anillo amarillo de foco y una sombra de texto muy difusa bajo el titular sobre la foto (`0 1px 28px rgb(0 0 0 / 0.35)`), que funciona como el filtro local y no como altura.

### Named Rules

**La regla del suelo.** Nada flota. Sin tarjetas flotantes, marcos decorativos ni vidrio esmerilado. Si un elemento necesita separarse, cambia de superficie o lleva una línea.

## Shapes

Formas rectas de obra. El radio es mínimo: esquinas apenas suavizadas (4px) en botones y en el botón del menú; las secciones, filas y fotos van a escuadra. Los campos de formulario no tienen caja, solo una línea inferior. El trazo recurrente es la línea de demarcación: el subrayado que se pinta al apuntar y la línea de progreso.

## Components

### Buttons

Firmes y directos: un solo detalle al apuntar, respuesta rápida al presionar.

- **Shape:** esquinas apenas suavizadas (4px).
- **Primary (sobre oscuro):** amarillo C&C con texto asfalto en 700, 52px de alto y una flecha a la derecha. Es la acción principal del sitio, «Pedir presupuesto», y aparece una sola vez por vista.
- **Hover / Focus:** el amarillo se enciende y la flecha avanza 3px (200 ms, con la curva suave). Al presionar escala a 0.98 (90 ms). El foco usa un contorno claro sobre oscuro.
- **Primary (sobre claro):** asfalto con texto hormigón, 48px de alto; al apuntar se aclara.
- **Enlace secundario:** texto en 700 con una línea tenue fija debajo; al apuntar se pinta encima una línea amarilla de 2px de izquierda a derecha. Va al lado del botón principal («Ver obras»), nunca como segundo botón.

### Inputs / Fields

- **Style:** sin caja. Etiqueta en 14px arriba, valor en 20px y línea inferior de asfalto al 40%. Alto entre 48px y 64px según la pantalla.
- **Focus:** una línea amarilla de 3px se pinta de izquierda a derecha sobre la línea base (320 ms).

### Navigation

- **Style:** barra fija de 72px. Sobre la foto del inicio es transparente, con texto hormigón y una línea inferior tenue; pasado el inicio se vuelve sólida sobre hormigón claro con texto asfalto (transición de 200 ms). El menú abierto siempre es sólido.
- **Logo:** el logo real de C&C Vial (símbolo y logotipo), de 34px de alto (28px en teléfono), pintado con máscara CSS sobre el PNG oficial para poder cambiar de color. Sobre la foto, al apuntar o con foco, pasa de blanco a amarillo C&C (220 ms al entrar, 320 ms al salir).
- **Enlaces:** cinco enlaces simples (Servicios, El camino, Obras, Cómo trabajamos, Contacto) en 15px y 600, separados de 20 a 36px. Al apuntar se pinta debajo una línea de 2px de izquierda a derecha, amarilla sobre la foto. La barra no lleva botón de presupuesto: esa acción vive en el inicio.
- **Progreso:** una línea amarilla de 3px en el borde inferior avanza con el scroll.
- **Mobile:** por debajo de 1024px los enlaces pasan a un botón de menú de 44px con borde tenue. El menú ocupa la pantalla, con enlaces grandes separados por líneas; Escape lo cierra y devuelve el foco.

### Inicio con foto de obra

La pieza que define el sistema. Lleva la foto nocturna real a sangre completa (servida en AVIF/WebP, calidad 85, con desenfoque mientras carga), sombras radiales locales bajo cada bloque, el titular en dos líneas y la columna derecha con bajada, botón y enlace.

- **Entrada** (unos 2 s, curva `cubic-bezier(0.16, 1, 0.3, 1)`): un telón oscuro se levanta mientras la foto se asienta de escala 1.07 a 1. El titular sube línea por línea desde su propia máscara (desde 380 ms, 120 ms entre líneas), después llegan la bajada y las acciones, y la barra baja suavemente.
- **Respiración:** al terminar la entrada, la foto se acerca hasta 1.07 y se aleja en un ciclo de 26 s por tramo, con un leve desplazamiento diagonal. Arranca donde termina la entrada, sin salto.
- Todo se anima solo con `transform` y `opacity`, y parte de su estado final: con «reducir movimiento» o sin animaciones se ve completo y quieto.

### La empresa

El modelo para migrar el resto del cuerpo. Fondo hormigón, título en Archivo (headline) centrado en las personas y bajada a la derecha. Debajo, a la izquierda, cuatro hechos en filas separadas por líneas: el dato en Archivo 650 (24–30px) y una línea de detalle en gris de lectura; cierra un enlace de texto con subrayado que se pinta («Hablar con nosotros»), nunca un segundo botón amarillo. A la derecha, una tira de tres fotos reales verticales (3:4) a tamaño moderado, porque los originales miden 960px; sin leyendas de lugar ni fecha hasta confirmarlos. En tablet la tira pasa abajo; en teléfono se desliza de costado y la segunda foto asoma.

### Fila de servicio

El nombre manda y una muestra del material asoma a su lado. Al apuntar, la muestra se abre de izquierda a derecha (420 ms), el nombre avanza y las demás filas bajan al 35%. Es una lista de filas, no una grilla de tarjetas. (Pendiente de migrar: tipografía y lista de servicios según PRODUCT.md.)

### Corte del camino

Un corte con cuatro capas de material que el scroll tiende desde el suelo hacia arriba. Es la única ilustración que se conserva, porque explica algo técnico que una foto no muestra. Funciona como pestañas con teclado; sin JavaScript o con «reducir movimiento» se ve completo.

## Do's and Don'ts

### Do:

- **Do** usar fotos reales de obra de C&C Vial como imagen principal y apoyar el texto en sus zonas oscuras.
- **Do** resolver la legibilidad sobre fotos con sombras locales debajo de cada bloque.
- **Do** usar el amarillo C&C (`#fdda0d`) para la acción principal y la identidad, una sola acción amarilla por vista.
- **Do** escribir los titulares en Archivo ancha (650, ancho 112–118%) y el cuerpo en Manrope.
- **Do** animar solo `transform` y `opacity`, con curvas suaves y lentas, partir siempre del estado final y dejar todo quieto con «reducir movimiento».
- **Do** verificar cada composición sobre foto en escritorio (1920, 1440, 1366, 1280, 1024) y en teléfono, cuidando que el texto no tape la escena.
- **Do** mostrar solo datos confirmados en PRODUCT.md o EMPRESA.md.

### Don't:

- **Don't** oscurecer la foto completa con un velo parejo.
- **Don't** reemplazar una obra real con una ilustración, un plano decorativo o una imagen de stock.
- **Don't** sumar tarjetas flotantes, marcos decorativos, etiquetas técnicas ni curvas de nivel sobre las fotos.
- **Don't** usar sombras de elevación: la profundidad es la foto y la superficie.
- **Don't** usar el amarillo como texto sobre fondo claro.
- **Don't** repetir «Pedir presupuesto» en la barra ni poner dos botones amarillos en la misma vista.
- **Don't** redondear más de 4px.
- **Don't** usar Unbounded ni el amarillo `#f5b400` en trabajo nuevo: son del estilo anterior.
