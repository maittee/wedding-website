
# Wedding Website

Este repositorio contiene una página web de boda creada con React y Vite. El contenido principal está en `src/` y el proyecto usa módulos CSS, `framer-motion` para animaciones y una estructura de componentes clara.

**Cómo ejecutar**

- Instalar dependencias:

```powershell
npm install
```

- Levantar el servidor de desarrollo:

```powershell
npm run dev
```

Abrir el navegador en la URL que muestra Vite (por defecto `http://localhost:5173`).

**Estructura principal**

- `package.json`: scripts y dependencias del proyecto.
- `vite.config.js`: configuración de Vite.
- `index.html`: HTML base que carga la app.
- `public/`: archivos estáticos públicos (por ejemplo `public/qr/`).

- `src/`: código fuente de la aplicación.
	- `main.jsx`: punto de entrada — renderiza `App`.
	- `App.jsx`: componente raíz donde se monta la página (usa `Home`).
	- `index.css`, `App.css`: estilos globales.
	- `assets/`: recursos (imágenes, fuentes, etc.).
	- `data/wedding_config.js`: archivo de configuración con datos de la boda (nombres, fechas, enlaces). Modifica este archivo para personalizar el contenido.
	- `Components/`: componentes React organizados por sección:
		- `WelcomeSection/`: componente de bienvenida (`WelcomeSection.jsx`, estilos `WelcomeSection.module.css`).
		- `HeroSection/`, `CountdownSection/`, `ItinerarySection/`, `RSVPSection/`, `GiftSection/`, `DressCodeSection/`: secciones que componen la página.
		- Cada carpeta puede contener lógica asociada (por ejemplo, `useCountdown.js`, `rsvpLogic.js`) y estilos en módulos CSS.
	- `Pages/`:
		- `Home.jsx`: composición de las secciones que aparecen en la página principal.
		- `Home.module.css`: estilos de la página.

**Qué hace cada archivo importante**

- `src/main.jsx`: importa `App` y lo renderiza con `createRoot` en el elemento `#root` de `index.html`.
- `src/App.jsx`: componente contenedor principal. Aquí se importan las páginas/routers y se añaden elementos globales.
- `src/Pages/Home.jsx`: compone la página principal usando componentes de `src/Components/*`. Contiene el texto de bienvenida, nombres de los novios y el footer.
- `src/Components/WelcomeSection/WelcomeSection.jsx`: sección de bienvenida (títulos, subtítulo, mensaje y un ícono decorativo). Usa `framer-motion` para animación.
- `src/data/wedding_config.js`: centraliza datos de la boda — editar aquí permite actualizar fechas, lugares y textos sin tocar componentes.

**Notas y depuración**

- Si una sección no aparece en pantalla, abrir la consola del navegador (F12) para ver errores. Un error común es usar un componente JSX no definido (por ejemplo `<Heart />`) — eso lanza un `ReferenceError` y puede evitar que la sección se renderice.
- Los estilos por sección usan CSS Modules (`*.module.css`) para evitar colisiones de clases.


---
 
**Componentes (detallado)**

Aquí se describen en detalle los componentes que están bajo `src/Components/`. Para cada componente indico propósito, props principales, lógica interna y notas de uso.

- `WelcomeSection`
	- Ruta: `src/Components/WelcomeSection/WelcomeSection.jsx` (+ `WelcomeSection.module.css`).
	- Propósito: Muestra el bloque de bienvenida con título, subtítulo, mensaje y un ícono decorativo (heart).
	- Props: `titulo`, `subtitulo`, `mensaje` (valores por defecto incluidos).
	- Lógica: Componente presentacional; usa `framer-motion` para animaciones de entrada. Incluye un pequeño componente `Heart` (SVG) para decoración.

- `HeroSection` (+ `useHeroSection.js`)
	- Ruta: `src/Components/HeroSection/`.
	- Propósito: Cabecera de la página con fecha, nombres de los novios, fondo grande y navegación (menú desktop y mobile).
	- Props: `fecha`, `nombre1`, `nombre2`, `backgroundImage`.
	- Lógica: `useHeroSectionLogic` maneja estado del menú (`menuOpen`), tracking de scroll (`activeSection`) y funciones para hacer scroll a secciones por id (`itinerario`, `vestimenta`, `regalos`, `confirmacion`).

- `CountdownSection` (+ `useCountdown.js`)
	- Ruta: `src/Components/CountdownSection/`.
	- Propósito: Mostrar un contador regresivo hasta la fecha de la boda (Días/Horas/Minutos/Segundos) y un bloque "Reserve la fecha".
	- Props: `weddingDate` (ej. `"2026-04-18"`), `backgroundImage`.
	- Lógica: `useCountdownLogic` calcula `timeLeft` y actualiza cada segundo; convierte la fecha del evento (12:00 PM hora Perú) a UTC con `getTargetDateUTC` para consistencia horaria.
	- Notas: Si el evento no ocurre en Perú, ajustar la constante de offset (OFFSET_PERU_HOURS). Se puede optimizar usando Page Visibility API para pausar el timer cuando la pestaña está inactiva.

- `ItinerarySection`
	- Ruta: `src/Components/ItinerarySection/ItinerarySection.jsx`.
	- Propósito: Mostrar el itinerario (civil, fiesta) con fecha, hora, lugar, dirección y enlace al mapa.
	- Props: `eventos` (array con objetos `{ tipo, fecha, hora, lugar, direccion, mapUrl }`).
	- Lógica: Renderiza una tarjeta por evento y ofrece botón para abrir `mapUrl` en nueva pestaña.

- `DressCodeSection`
	- Ruta: `src/Components/DressCodeSection/DressCodeSection.jsx`.
	- Propósito: Mostrar recomendaciones de vestimenta, paleta de colores y consejos para hombres/mujeres.
	- Props: `titulo`, `estiloVestimenta`, `mensaje`, `evitarColores`, `indicacionesMujeres`, `indicacionesHombres`, `colores`.
	- Lógica: Presentacional; mapea una paleta de colores para mostrar swatches.
	- Notas: Colores y mensajes se pueden mover a `data/wedding_config.js` para fácil edición.

- `GiftSection` (GiftsSection)
	- Ruta: `src/Components/GiftSection/GiftSection.jsx` (+ `copyToClipboard.js`).
	- Propósito: Mostrar cuentas/billeteras para regalos, QR, números y permitir copiar datos con un botón.
	- Props: `titulo`, `mensaje`, `cuentas` (array con objetos de cuenta).
	- Lógica: `useCopyToClipboardLogic` maneja copiar al portapapeles (intenta `navigator.clipboard`, cae a fallback con `execCommand`) y el estado `copiedIndex` para feedback visual; usa `sonner` para toasts.
	- Notas: Asegurarse de tener `sonner` instalado si se usa el toast. El hook limpia espacios antes de copiar.

- `RSVPSection` (RsvpSection)
	- Ruta: `src/Components/RSVPSection/RsvpSection.jsx` (+ `rsvpLogic.js`).
	- Propósito: Formulario para confirmar asistencia; construye un mensaje y redirige a WhatsApp (`wa.me/`) con el texto codificado.
	- Props: `titulo`, `mensaje`, `numeroDestino` (número en formato internacional sin signos, ej. `519XXXXXXXX`).
	- Lógica: `handleConfirmar` valida inputs, construye texto según `si`/`no`, detecta si es móvil y redirige a la app o a WhatsApp Web; controla estados `isSubmitting` / `isSubmitted`.
	- Notas: Validaciones básicas con `alert` — es recomendable mejorar UX con mensajes inline y accesibilidad.

**NOTAS GENERALES**

- Centralizar contenido (nombres, fechas, cuentas, eventos) en `src/data/wedding_config.js` y pasar props a los componentes.
- Extraer iconos/SVG a `src/components/icons/` para mantener consistencia y reuso.
- Agregar atributos `aria-*` y manejo de foco en menús para mejorar la accesibilidad.

---
