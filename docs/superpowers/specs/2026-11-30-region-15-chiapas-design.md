# Diseño: Región XV de Chiapas — Meseta Comiteca Tojolabal

**Fecha:** 2026-11-30  
**Proyecto:** Landing page interactiva de exhibición cultural y geográfica  
**Repositorio destino:** GitHub (`EmmanuelEUG/region-15-chiapas`) + Despliegue en Vercel + Código QR listo para imprimir/proyectar

---

## 1. Intención y Propósito (The Why)

Esta página web se presentará en un **evento escolar/exposición** dedicada a la **Región XV de Chiapas (Meseta Comiteca Tojolabal)**. Su público principal son **padres de familia** que visitarán el stand, escanearán un código QR con su celular y recorrerán la página de una sola pasada para conocer a fondo la región. También podrá mostrarse en una pantalla o proyector en el stand.

El objetivo emocional es claro: **dejar perplejos a los visitantes desde la primera vista (Hero)** con una estética y fluidez digna de una agencia creativa (tipo Awwwards), sin sacrificar claridad de lectura ni velocidad de carga en teléfonos móviles.

---

## 2. Objetivos, No-Objetivos y Anti-Objetivos

### Objetivos (Goals)
1. **Impacto inmediato en la primera vista:** Escena 3D interactiva a pantalla completa en WebGL (Three.js / React Three Fiber) inspirada en el relieve de la Meseta Comiteca y las aguas turquesa de las Lagunas de Montebello, con respuesta sutil al puntero/tacto y transición cinematográfica al hacer scroll.
2. **Cobertura completa y equilibrada de los 14 temas solicitados:**
   1. Áreas / superficie regional y por municipio (~7,243.35 km², 7 municipios).
   2. Orografía e hidrografía / hidrología (Altos, Montañas de Oriente, Depresión Central, Lagunas de Montebello, El Chiflón, río San Vicente).
   3. Tipo de clima **por municipio** (los 7 municipios de la Región XV).
   4. Tipo de vegetación (bosque de pino-encino, bosque de niebla/mesófilo, selva baja caducifolia).
   5. Tipo de fauna (mamíferos, aves como el quetzal y colibríes, reptiles y anfibios).
   6. Etnias que habitan la región (pueblo maya **Tojolabal**, su lengua y cosmovisión).
   7. Trajes regionales (femenino comiteco y tradicional masculino).
   8. Comidas tradicionales **con recetas paso a paso** (Pan Compuesto, Butifarra comiteca, Salpicón / Chanfaina, bebidas y dulces como el Comiteco y jocoatol).
   9. Significado del nombre (toponimia) de los 7 municipios (Comitán / *Balún Canán*, La Trinitaria / *Zapaluta*, Las Margaritas, Las Rosas / *Pinola*, Tzimol, La Independencia, Maravilla Tenejapa).
   10. Personaje político: **Dr. Belisario Domínguez Palencia** (1863–1913).
   11. Personaje músico / poeta: **Rosario Castellanos Figueroa** (poeta/escritora, 1925–1974) y **Esteban Alfonzo García** (músico/compositor, 1888–1950).
   12. Parte de su biografía (hitos y legado de cada figura).
   13. Árboles frutales de la región (aguacate, cítricos, níspero, nogal, manzano, guayaba).
   14. Fruta elegida con la que trabajarán: **Guayaba**, presentada con **el mismo peso editorial** que el resto de los temas (sin monopolizar la página).
3. **Mapa interactivo apuntando a la Región XV:** Mapa real/interactivo centrado en la Meseta Comiteca Tojolabal con los 7 municipios marcables/clicables; al seleccionar un municipio muestra su superficie, clima, altitud aproximada y significado del nombre.
4. **Animaciones por deslizamiento (scroll-driven):** Coreografía con **GSAP + ScrollTrigger** (secuencias pinned, parallax por capas/frames editoriales, revelaciones tipográficas y cámara 3D sincronizada con el scroll).
5. **Publicación completa:** Repositorio en GitHub, despliegue público en Vercel, URL final entregada y **código QR generado (PNG de alta resolución y SVG)** apuntando a la URL desplegada.

### No-Objetivos (Non-Goals)
- **Formación de empresa:** Nombre de la empresa, logotipo, slogan, misión y visión (de la segunda captura del usuario) quedan **fuera de este sitio**, ya que pertenecerán a una segunda web independiente enfocada en el producto de guayaba.
- Backend, base de datos, autenticación de usuarios, CMS o formularios de contacto.
- Soporte multi-idioma (el sitio será 100% en español).

### Anti-Objetivos (Anti-Goals)
- **Bloqueo en móviles durante el evento:** Cargas pesadas de decenas de megas en frames prerenderizados o WebGL sin fallback que dejen la pantalla en blanco en teléfonos de gama media o con datos móviles lentos.
- **Muro de texto aburrido:** Párrafos académicos interminables sin jerarquía visual ni interacción; los padres deben poder escanear y disfrutar el recorrido en 3–5 minutos.
- **Desbalance temático:** Convertir la landing en una tienda o monografía exclusiva de la guayaba.

---

## 3. Restricciones y Contexto Técnico

- **Espacio de trabajo:** `/home/emma/Proyectos/Region15Chiapas` (actualmente vacío).
- **Rendimiento móvil (QR):** First Contentful Paint rápido, imágenes optimizadas (`next/image` / WebP), DPR limitado en WebGL (`dpr={[1, 1.5]}`), respeto a `prefers-reduced-motion` y fallback visual elegante si WebGL no está disponible.
- **GitHub:** CLI `gh` autenticado como `EmmanuelEUG` (permisos `repo` activos).
- **Vercel:** Conector MCP `vercel-plugin_vercel` **ya autenticado** en la cuenta `emmanueleug` (`team_iLsC5pR8Vv0OHkZ3jBTE5JL3`) con integración de GitHub activa (`gitNamespaceId: 47328523`). Esto permite crear el proyecto permanente vinculado al repositorio de GitHub y obtener una URL de producción definitiva y estable (sin expiración), ideal para imprimir el código QR sin riesgo.

---

## 4. Enfoques Considerados (Approaches)

| Enfoque | Descripción | Trade-offs | Decisión |
| :--- | :--- | :--- | :--- |
| **A. Escena 3D en tiempo real (Three.js/R3F) + GSAP ScrollTrigger + Arte editorial optimizado** | Next.js App Router con paisaje 3D procedural interactivo (relieve de la Meseta y lagunas turquesa) sincronizado al scroll, transiciones de capas/frames editoriales en WebP e imágenes generadas, más mapa interactivo real de los 7 municipios. | 3D topográfico/escultórico estilizado combinado con ilustraciones/fotografía editorial en lugar de un video prerenderizado cuadro por cuadro. | **Elegido por el usuario.** Máximo impacto visual desde el primer segundo y carga rápida en celulares al escanear el QR. |
| **B. Secuencia de frames en `<canvas>` estilo Apple** | Decenas de imágenes prerenderizadas dibujadas en `<canvas>` vinculadas al scroll con GSAP. | Alto peso en MB (riesgo en datos móviles del evento) y sin interacción 3D táctil libre. | Descartado. |
| **C. Landing tradicional con widgets 3D sueltos (Vite SPA)** | Bloques estáticos con un par de modelos 3D aislados. | Menor cohesión cinematográfica y menos efecto "agencia" continuo. | Descartado. |

---

## 5. Arquitectura de Experiencia y Diseño Visual

### 5.1 Dirección Visual ("Editorial Cultural Contemporáneo")
- **Atmósfera:** Contraste dramático entre el **Hero inmersivo oscuro** (verde bosque profundo `#071A17` / obsidiana `#050C0B` con reflejos turquesa Montebello `#14B8A6`, oro ámbar `#D9A441` y acento rosa-coral guayaba `#E86F68`) y secciones editoriales que alternan superficies oscuras de galería con papel marfil cálido (`#F7F3EB`) para lectura descansada en celular.
- **Tipografía:** Pairings de alto contraste vía `next/font/google`: Serif editorial expresiva (`Cormorant Garamond` o `Playfair Display`) para títulos monumentales + Sans geométrica limpia (`Plus Jakarta Sans` o `Inter`) para cuerpo y datos + Mono (`JetBrains Mono`) para coordenadas, altitudes y métricas.
- **Componentes UI:** Aprovechamiento de componentes de alta artesanía (inspirados/obtenidos del catálogo de 21st.dev `magic` MCP cuando aporten pulido visual: bento grids, tarjetas con spotlight, tabs animados, marquee/etiquetas, modales de recetas).

### 5.2 Recorrido Narrativo (Secciones & Scroll Choreography)
1. **Hero 3D Cinematográfico (Primera Vista — "Wow Factor"):**
   - Canvas Three.js (R3F) a pantalla completa: topografía 3D estilizada de la Meseta Comiteca con shader de agua turquesa luminiscente (Lagunas de Montebello), partículas doradas flotantes y cámara orbital sutil que reacciona al mouse/touch y **vuela hacia adelante al hacer scroll** (GSAP ScrollTrigger).
   - Titular monumental: *"REGIÓN XV · MESETA COMITECA TOJOLABAL"* + coordenadas `16°15′N 92°08′O` + badge de 7 municipios + indicador interactivo de scroll.
   - Navegación flotante minimalista (glassmorphism) con salto rápido a capítulos (Territorio, Mapa, Naturaleza, Cultura, Gastronomía, Legado, Frutales).
2. **Capítulo 1 — Territorio, Áreas, Orografía e Hidrografía (Scroll Pinned Frames):**
   - Estadísticas animadas (`7,243.35 km²`, `7 municipios`, `160 – 2,614 m s. n. m.`, `3.ª región más extensa de Chiapas`).
   - Experiencia *scrollytelling* por frames/capas (GSAP ScrollTrigger pinned en desktop, fluido en móvil) que alterna 3 vistas visuales:
     - *Frame 1 — Relieve y Orografía (`montebello-orografia.webp`):* Mesetas escalonadas, llanos, Altos de Chiapas, Montañas de Oriente y cerros emblemáticos (Campo José, Canogata, Chihuitz).
     - *Frame 2 — Hidrografía (`chiflon-hidrografia.webp`):* Sistema kárstico de Lagunas de Montebello (La Trinitaria) y cascadas de El Chiflón / río San Vicente (Tzimol).
     - *Frame 3 — Altitud y Transición (gráfico SVG interactivo animado):* Corte transversal del gradiente altitudinal desde los 160 m s. n. m. (Maravilla Tenejapa) hasta los 2,614 m s. n. m. (norte de Comitán), cero peso en red y animado con GSAP.
3. **Capítulo 2 — Mapa Interactivo de la Región XV, Climas y Toponimia (Los 7 Municipios):**
   - **Mapa interactivo real** (Leaflet con estilo cartográfico limpio y oscuro/topográfico, cargado dinámicamente solo en cliente para evitar problemas SSR, con pines reales de los 7 municipios y marcador de ubicación dentro de Chiapas).
   - Al hacer clic/tap en cualquier municipio (o en los botones de selector rápido para móvil), un panel interactivo actualiza en vivo:
     - **Significado del nombre (Toponimia)** y nombre prehispánico (*Balún Canán*, *Zapaluta*, *Pinola*, *Tzi-mol*, etc.).
     - **Tipo de clima** específico del municipio y temperatura media.
     - **Superficie (km²)** y dato emblemático.
   - También incluye una vista comparativa rápida de los 7 municipios (tarjetas/tabla filtrable) para que los padres puedan leer todos de golpe sin tener que adivinar qué tocar.
4. **Capítulo 3 — Vegetación y Fauna (Biodiversidad en Capas Parallax):**
   - Sección visual inmersiva con arte editorial (`biodiversidad-bosque.webp`) y efecto de profundidad al hacer scroll.
   - **Vegetación:** Bosque de pino-encino, bosque mesófilo de montaña (niebla) y selva baja caducifolia.
   - **Fauna:** Tarjetas interactivas por hábitat (mamíferos: tlacuache, zorra gris, armadillo, ocelote; aves: quetzal, colibríes, chachalaca; reptiles y anfibios de lagunas y cenotes).
5. **Capítulo 4 — Etnias y Trajes Regionales (Identidad Viva):**
   - **Pueblo Maya Tojolabal:** Origen del nombre (*"hombres de nuestra lengua / palabra legítima"*), presencia principal en Las Margaritas y La Independencia, cosmovisión comunitaria y relación histórica con Comitán.
   - **Trajes Regionales:** Galería interactiva con selector por pestañas (*Femenino Comiteco* / *Tradicional Masculino*), mostrando sus respectivas ilustraciones editoriales (`traje-comiteco-mujer.webp` y `traje-tradicional-hombre.webp`) junto a un desglose interactivo de cada prenda (blusa de satín/popelina con encajes, falda plisada con volantes, rebozo bordado; calzón y camisa de manta, sombrero de palma y pañuelo rojo *mococha*).
6. **Capítulo 5 — Gastronomía Tradicional y Recetas:**
   - Imagen editorial destacada de mesa tradicional comiteca (`gastronomia-comiteca.webp`) acompañada de un **bento/tarjetas interactivas tipográficas** para los platillos icónicos: **Pan Compuesto**, **Butifarra Comiteca**, **Salpicón de Res**, **Chanfaina**, más mención de bebidas y dulces tradicionales (**Comiteco**, **Jocoatol**, jamoncillos y muéganos).
   - **Recetario interactivo:** Al tocar cualquier platillo principal se abre un modal/drawer limpio con **ingredientes y pasos de preparación claros** (pensado para que los papás puedan leer las recetas fácilmente desde su celular).
7. **Capítulo 6 — Personajes Ilustres y Biografías:**
   - Homenaje editorial con línea de tiempo interactiva y tratamiento visual unificado (duotono sepia-esmeralda) usando **fotografía histórica de dominio público** (Wikimedia Commons, con crédito de atribución en el footer) —y una placa tipográfica/monograma editorial de respaldo elegante en caso de que no exista fotografía libre de derechos verificada para Esteban Alfonzo García— para garantizar fidelidad histórica real:
     - **Personaje Político:** **Dr. Belisario Domínguez Palencia** (1863–1913) — médico, senador y símbolo nacional de la libertad de expresión.
     - **Personaje Poeta:** **Rosario Castellanos Figueroa** (1925–1974) — voz universal de las letras mexicanas formada en Comitán (*Balún Canán*, defensa indígena y de las mujeres).
     - **Personaje Músico:** **Esteban Alfonzo García** (1888–1950) — compositor comiteco de valses y danzones (*La Pajarera*, *Mosaico musical sobre temas comitecos*).
8. **Capítulo 7 — Árboles Frutales de la Región & Fruta Elegida (Guayaba):**
   - **Mismo peso visual que los demás capítulos** (sin sobredimensionarlo):
     - Galería de árboles frutales de las huertas y solares de la región (`frutales-guayaba.webp`): aguacate, cítricos (naranja agria/limón), níspero, nogal, manzano y **guayaba**.
     - Tarjeta destacada elegante — *"Fruta seleccionada del equipo: La Guayaba (`Psidium guajava`)"* — con un **visor 3D interactivo ligero de una guayaba estilizada** + ficha botánica/cultural (aroma de las huertas comitecas, temporada, uso tradicional en dulces y ates, y anticipo breve de que será la fruta base del próximo proyecto).
9. **Footer de Exhibición:**
   - Resumen rápido de la Región XV, créditos de atribución de fotografías de archivo, botón dinámico **"Mostrar QR de esta página"** (generado en cliente con `window.location.origin` para compartir en el evento) y botón para volver arriba suavemente.

### 5.3 Manifiesto Exacto de Assets Visuales y Estrategia de Código QR (Decisiones propuestas)
- **7 imágenes editoriales generadas** (`image-generator`, optimizadas en WebP `< 150 KB` c/u, carga diferida bajo el pliegue para rapidez en datos móviles):
  1. `public/images/montebello-orografia.webp` (Cap. 1 Frame 1: Relieve de la Meseta Comiteca)
  2. `public/images/chiflon-hidrografia.webp` (Cap. 1 Frame 2: Lagunas de Montebello y El Chiflón)
  3. `public/images/biodiversidad-bosque.webp` (Cap. 3: Bosque de niebla, pino-encino y quetzal)
  4. `public/images/traje-comiteco-mujer.webp` (Cap. 4: Traje tradicional femenino comiteco)
  5. `public/images/traje-tradicional-hombre.webp` (Cap. 4: Vestimenta tradicional masculina / identidad Tojolabal)
  6. `public/images/gastronomia-comiteca.webp` (Cap. 5: Mesa editorial de gastronomía comiteca)
  7. `public/images/frutales-guayaba.webp` (Cap. 7: Huerta comiteca con guayabas y frutales regionales)
- **Retratos históricos (Cap. 6):** Fotografía histórica de dominio público (Wikimedia Commons) tratada con filtro duotono editorial + respaldo tipográfico elegante si faltara foto libre de derechos verificada.
- **Código QR definitivo sin dependencia circular:**
  1. Primero se despliega la app en producción permanente en Vercel (`vercel-plugin_vercel`, vinculada al repo `EmmanuelEUG/region-15-chiapas`) para obtener la URL estable definitiva.
  2. Con esa URL definitiva, se generan los archivos de QR imprimibles de alta resolución (`qr-region-15-chiapas.png` 1024×1024 px y `qr-region-15-chiapas.svg`) tanto en el proyecto (fuera del bundle que dispara redeploy o en un commit final no destructivo sobre el mismo dominio estable) como en el directorio de artefactos para entregarlos listos al usuario.
  3. Además, dentro del footer de la web se incluye un modal QR dinámico en cliente (`window.location.origin`).

---

## 6. Decisiones del Proyecto vs. Decisiones del Constructor

### Decidido por el usuario (o confirmado en esta fase)
- Enfoque A (Next.js + Three.js/R3F + GSAP ScrollTrigger + Mapa interactivo + Arte editorial).
- Público: padres de familia en evento de exposición (escaneo QR móvil + vista espectacular en escritorio).
- Cobertura de los 14 temas de la Región XV con peso equilibrado (guayaba al mismo nivel que el resto).
- Exclusión de la sección "Formación de Empresa" (reservada para otra web futura).
- Entregables: repo en GitHub, despliegue en Vercel, link público y código QR descargable.

### Dejado al constructor (libertad de implementación)
- Selección exacta de librerías de mapa (Leaflet + React Leaflet con tiles CARTO Dark/Voyager, o MapLibre GL — siempre sin requerir API keys de pago) y coordenadas precisas de los 7 municipios.
- Implementación específica de shaders GLSL / geometría 3D en React Three Fiber para el paisaje del Hero y el acento 3D de la guayaba.
- Componentes exactos a reutilizar o adaptar desde 21st.dev `magic` MCP.
- Nombre exacto de clases, estructura de carpetas dentro de `src/` y animaciones finas de microinteracción.
- Estrategia de pruebas y verificación en navegador (build de producción, validación responsive móvil/escritorio, pruebas visuales).
