# Diseño del ecosistema: IBMty y RIBBI

Registro acumulado de las decisiones que hacen que las dos apps hermanas se sientan una
familia. IBMty es la referencia de los patrones compartidos; cada proyecto conserva su
paleta, contenido y splash. La copia en inglés está en `../RIBBI/docs/ecosystem-design.md`.
Fecha de entrada: 2026-11-18. Agrega decisiones nuevas al final; no reescribas las anteriores.

## Contratos compartidos

| # | Decisión | Por qué (Leyes de UX) | Dónde |
| --- | --- | --- | --- |
| D1 | El engrane de ajustes está en el mismo lugar en ambas píldoras: celda izquierda en teléfono (engrane · marca · menú) y último control de la píldora cuando se ven los enlaces (IBMty 768 px, RIBBI 992 px). RIBBI ya no lo esconde dentro del menú del teléfono. | Ley de Jakob, Ley de Fitts | `navigation.css`, `<header>` |
| D2 | La app instalada (`html[data-display=standalone]`) cambia la píldora por la barra inferior a cualquier ancho, con Ajustes como quinta pestaña. RIBBI conservaba la píldora desde 992 px. | Mismo armazón de app | `navigation.css` |
| D3 | El popover de ajustes cuelga bajo el engrane. | Proximidad, Región común | `settings-panel.css` |
| D4 | Aspecto de los grupos de ajustes: rombo de marca antes del título, baldosa tintada tras cada icono, tarjetas, nota tenue bajo el grupo, idioma en dos píldoras con palomita, una línea de apoyo bajo el título. Mismos nombres y orden de grupos. | Similitud, Agrupación | `settings-panel.js`, `settings-panel.css`, `pages/settings.css` |
| D5 | Grupo Aplicación: versión, conexión, uso sin conexión, modo y búsqueda manual de actualizaciones con estado en vivo. | Visibilidad del estado del sistema | `pages/settings.js` |
| D6 | Aviso sin conexión con la misma frase en ambas apps; `html[data-network]` refleja el estado. | Visibilidad del estado del sistema | `pwa/connectivity.js` (IBMty), `notices.js` (RIBBI) |
| D7 | Cada página define `apple-mobile-web-app-title` y `mobile-web-app-capable`; el manifest mantiene `id`, `scope` y `start_url` estables hacia `app/splash.html?source=pwa`, iconos 192/512 y maskable. | El nombre y la identidad de instalación son predecibles | cada `<head>`, `manifest.webmanifest` |
| D8 | Splash: marca y nombre, no más de 1 s aproximadamente y luego redirección; movimiento reducido respetado. | Umbral de Doherty | `app/splash.html` |
| D9 | Ajustes en tres grupos en la página de la PWA (Preferencias, Esta app, Privacidad y enlaces) con Aspecto (Claro · Oscuro · Auto) e Idioma como controles segmentados; el popover del engrane web es un desplegable compacto solo con Preferencias. Igual en RIBBI. | Agrupación, Ley de Hick, Pareto | `settings-panel.js`, `settings-panel.css`, `pages/settings.css` |
| D10 | La instalación es una oferta persistente, solo en la web: la misma tarjeta de cookies y notificaciones en cada visita nueva mientras el navegador pueda instalar (espera a que no haya otra tarjeta abierta). «Ahora no» o el botón de cerrar la oculta solo durante esa visita (sessionStorage); después queda un botón flotante «Instalar app» en cada página web, abajo a la izquierda, hasta que se instale la app (se aparta sobre el pie de página). Un toque instala en Chromium; en iPhone y iPad reabre la tarjeta con los pasos de «Agregar a inicio». No aparece nada en la app instalada, y Ajustes no tiene botón de instalar (su guía de instalación se oculta ahí). | Reconocer antes que recordar, Umbral de Doherty | `install-offer.js` (IBMty), `notices.js` (RIBBI), `pwa/install.js` |

## Identidad que se mantiene distinta

- Paleta: IBMty tinta cálida y arcilla; RIBBI azul marino y dorado. Ambas comparten el cian `#00C0F6`.
- Splash: IBMty sigue el tema con ondas de rombos; RIBBI es cian de marca con el nombre en letras.
- Página de ajustes: IBMty tiene héroe ilustrado y hoja; RIBBI, título simple y apoyo.
- Pestaña activa: IBMty disco oscuro tras el icono; RIBBI píldora cian.
- Puntos de corte de la navegación: IBMty 768 px, RIBBI 992 px (su píldora lleva además un llamado a la acción).
- Etiqueta de avisos: «Avisos de la iglesia» (IBMty) y «Avisos de la Red» (RIBBI).

## Dejado como estaba, a propósito

- GSAP: no se añadió animación. El único movimiento tocado es el existente del popover y la palomita, bajo los tokens y el movimiento reducido del sitio.
- Sin dependencias ni glifos nuevos (no se regeneraron las fuentes del subconjunto).
- El fondo del manifest de IBMty (`#1C1915`) puede parpadear oscuro antes de su splash claro; un manifest no puede seguir el tema.
- No se adoptó la barra de estado `black-translucent` de iOS en RIBBI: necesita el velo superior de IBMty en páginas claras.

## Sin verificar

Solo Chrome de escritorio y headless. Instalaciones reales en iPhone y Android, áreas
seguras, el aviso de instalación, la búsqueda de actualizaciones con service worker activo,
push y el orden de foco con lector de pantalla requieren una pasada en dispositivos.
