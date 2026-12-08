# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Prioridad confirmada: **clientes grandes primero, sin dejar afuera a particulares.**

- **Público principal (objetivo de crecimiento):** empresas de mayor envergadura, desarrolladoras, entidades vinculadas con la infraestructura y organismos provinciales. Llegan evaluando si C&C Vial tiene la capacidad y la seriedad para una obra de cierta escala.
- **Público actual:** clientes particulares y algunas empresas, que hoy llegan por contactos directos y recomendaciones. Siguen siendo bienvenidos y tienen que encontrar la misma puerta de contacto.

Todos llegan con una obra vial por resolver y quieren saber si C&C Vial puede hacerla y cómo contactarla.

**Decisión abierta:** no se precisó si el sector público contrata por licitación ni qué requisitos formales (habilitaciones, documentación) le piden a la empresa.

## Product Purpose

Sitio de C&C Vial, empresa de construcción vial. Es una herramienta de presentación comercial para ampliar su exposición en el mercado, mostrar experiencia y servicios, y generar contactos con potenciales clientes. El éxito es una consulta concreta (qué obra, dónde, para cuándo) que termine en una visita o un presupuesto, en especial de clientes de mayor envergadura.

Según `assets/C&CVial/empresa/EMPRESA.md`, el sitio tiene que permitir:

- presentar a la empresa, su trayectoria y sus principales características;
- comunicar los servicios;
- mostrar obras realizadas y proyectos en ejecución (cuando haya material real);
- transmitir confianza y profesionalismo;
- facilitar el contacto directo por WhatsApp;
- ofrecer una presentación institucional descargable en PDF (pendiente).

## Positioning

Empresa vial con **más de 10 años de experiencia práctica**, fundada y gestionada por padre e hijo (Juan Cruz Cuellar y Norberto Cuellar). Se diferencia por la responsabilidad en la ejecución, la atención a los detalles y el trato cercano: los responsables están en la obra.

Atributos de marca confirmados en EMPRESA.md: **experiencia, responsabilidad y compromiso.** La continuidad padre e hijo es parte del origen de la empresa.

## Operating Context

- Trabaja principalmente en la **provincia de Buenos Aires** y proyecta expandirse a otras provincias.
- Hoy los trabajos llegan por contactos directos y recomendaciones; el sitio suma un canal propio.
- El canal de contacto preferido es **WhatsApp**: 11 2887-0004 (celular de Buenos Aires), cargado en `lib/site.ts`.
- El formulario de consulta (nombre, dónde es la obra, tipo de obra, descripción) no guarda nada: arma el mensaje y lo abre en WhatsApp.

## Capabilities and Constraints

Servicios confirmados (EMPRESA.md es la única fuente válida; confirmado por el dueño del proyecto):

- Pavimentación y repavimentación
- Construcción y mantenimiento de calles y rutas
- Bacheo y mantenimiento vial
- Movimiento de suelo
- Trabajos de hormigón y asfalto
- Demoliciones
- Alquiler de maquinaria

Los ejes principales son el **movimiento de suelo** y las **obras de hormigón y asfalto**, sobre todo en construcción y mantenimiento de calles.

**Fuera de la lista hasta que se confirmen:** "Drenaje y cordón cuneta" y "Señalización vial" (ya retirados del sitio).

Equipamiento propio: camiones, una minicargadora y una retropala. Alquila maquinaria adicional cuando la obra lo requiere.

Restricciones vigentes:

- Los datos de la empresa viven en `lib/site.ts`; un campo vacío no se muestra. Falta el email.
- Las obras viven en `data/proyectos.ts`. La sección Obras está oculta (fuera de `app/page.tsx` y de la barra) hasta tener obras documentadas; el componente se conserva.
- **Sin respaldo en EMPRESA.md:** "se puede contratar por etapa o por la obra completa" (retirado del pie). Queda como decisión abierta.

Terminología: "obra", "presupuesto", "consulta", "carpeta", "bacheo", "calzada", "movimiento de suelo", "repavimentación".

## Brand Commitments

- **Nombre público: C&C Vial.** "Cuellar" queda solo como apellido de los fundadores, no como marca.
- Logo oficial en `assets/C&CVial/logo/`: símbolo y logotipo en versiones amarilla, blanca y negra (PNG), y logotipo completo sobre fondos negro, blanco y amarillo (JPG). No hay versión vectorial.
- Colores de marca definidos en EMPRESA.md: **amarillo, gris y negro**, tonalidad industrial. Tienen que funcionar en la web, presupuestos, documentación comercial, vehículos y maquinaria. El código exacto del amarillo no está confirmado; el logo usa `#FDDA0D`.
- Idioma y voz: español de Argentina con voseo (`es-AR`), directo y sin jerga innecesaria.

## Evidence on Hand

- **Datos institucionales confirmados:** `assets/C&CVial/empresa/EMPRESA.md` (trayectoria, fundadores, zona, servicios, clientes, equipamiento, objetivos).
- **Antecedente nombrado:** trabajos en el Puerto de Buenos Aires, sin fechas ni detalle.
- **Fotos y videos reales de obra:** `assets/C&CVial/obras/` (una foto nocturna para el inicio, siete fotos y cinco videos). Las fotos chicas tienen resolución baja (tamaño WhatsApp). La foto del inicio fue mejorada con IA y está aprobada para usar.
- **Obras de `data/proyectos.ts`:** las seis son ejemplos inventados. No deben presentarse como trabajos hechos en una versión publicada.
- **"Cómo trabajamos"** (presupuesto claro, un responsable por obra, obra ordenada y señalizada) salió de la página: sus promesas no estaban confirmadas. La reemplaza la sección «La empresa» (`components/Company.tsx`), solo con datos de EMPRESA.md y tres fotos reales en `public/img/obra-*.jpg`.
- **Pendiente:** email, fechas y datos de cada obra para el portfolio, y la presentación en PDF.
- **No existen y no deben inventarse:** testimonios, nombres de clientes, certificaciones, cifras de obra (metros, toneladas, cantidad de obras) ni plazos.

## Product Principles

1. **Nada sin respaldo.** Lo que se afirme de la empresa tiene que estar en EMPRESA.md o confirmado; lo que falta queda fuera, no se rellena.
2. **Capacidad demostrada para clientes grandes.** El sitio le habla primero a la empresa, la desarrolladora y el organismo público con pruebas concretas (obras reales, equipamiento, trayectoria), sin cerrarle la puerta al particular.
3. **Experiencia con nombre propio.** La trayectoria se cuenta con hechos (más de 10 años, padre e hijo, obras reales) y no con adjetivos.
4. **El contacto es la meta.** Cada parte del sitio ayuda a entender qué hace C&C Vial o a contactarla, preferentemente por WhatsApp.
