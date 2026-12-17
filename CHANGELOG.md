# Registro de cambios

Todos los cambios importantes del proyecto se documentan en este archivo.
El formato se basa en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el proyecto sigue el [Versionado Semántico](https://semver.org/lang/es/).

## [8.3.1] - 2026-12-17

### Cambiado

- Se quitaron comentarios de `assets/js/core/config.js`, sin cambios en la configuración.

## [8.3.0] - 2026-12-14

Descarga de las fotos de la cantata de Navidad.

### Agregado

- Inicio: sección «Fotos de la cantata» con ilustración SVG navideña animada y botón de descarga
  (el enlace de Google Drive va en `links.cantataPhotos` de `assets/js/core/config.js`; vacío, se
  muestra un aviso de «muy pronto»).
- La tarjeta de la cantata en Eventos enlaza a las mismas fotos.

### Cambiado

- «Una Esperanza de Navidad» pasa a concluido, con texto y mensaje para compartir en pasado.
- Sin eventos próximos, el carrusel abre en el concluido más reciente.

## [8.2.0] - 2026-11-23

Estado sin conexión como botón flotante, mensajes de invitación al compartir y correcciones de
Salvación, notificaciones y palabras partidas.

### Agregado

- Evento «Una Esperanza de Navidad» (cantata navideña, 5 y 6 de diciembre de 2026) en
  `assets/data/events.json`; el carrusel abre en él por ser el próximo.
- Texto de invitación al compartir cada evento y ministerio (campo `share` de los datos, con su
  traducción al inglés). Los ministerios se comparten sin el nombre como encabezado, con el lugar
  y el horario y emojis del tema; los eventos concluidos comparten un recuerdo amable.
  `IBMty.shareActions` recibe el texto y la opción `bare` (`components/share.js`).
- Oferta de instalación solo para la web (`components/install-offer.js`): tarjeta en cada visita
  nueva y, al cerrarla, botón flotante «Instalar app»; Ajustes pasa a tres grupos
  (Preferencias, Esta app, Privacidad y enlaces).
- Iconos de la app regenerados desde el logo nuevo: `logo.svg`, `icon-192.png`, `icon-512.png`,
  `icon-maskable-512.png` y `apple-touch-icon.png`.

### Cambiado

- Sin conexión ya no es un aviso a ancho completo: es un botón flotante «Sin conexión» (tono
  discreto, icono de wifi tachado) que abre una nota de una línea; se apila sobre «Instalar app»
  (`pwa/connectivity.js`, `components/floating.css`).
- Salvación: «Ver el plan» y Compartir van justo debajo de la pregunta, antes de la ilustración,
  para que no queden bajo la barra de pestañas de la app; en tabletas la ilustración se limita a
  24 rem.
- En inglés la iglesia se llama «Monterrey Baptist Church». La razón social («Iglesia Bautista
  de Monterrey, Asociación Religiosa» y «A.R.») se conserva en español en el aviso de privacidad,
  los formularios y los datos bancarios.

### Corregido

- Al pulsar «Activar» en las notificaciones el botón y el mensaje se quedaban en «Activando…»
  hasta recargar: `Notification.requestPermission()` puede no resolverse aunque la persona
  responda. `services/push.js` ahora termina al cambiar el permiso o al minuto; hay una prueba
  nueva en `tools/test-push.mjs`.
- Palabras partidas a la mitad («Oscur/o», «Salvació/n», «Donativo/s») en el selector de Aspecto,
  la barra de pestañas y el pie de página; en pantallas de menos de 390 px la barra usa letra
  un poco menor.

## [8.1.0] - 2026-11-17

Optimización de CSS y JavaScript con las guías de Modern Web Guidance.

### Corregido

- El service worker no se instalaba: `service-worker/config.js` perdió su invocación al unir
  el historial de v7 y v8, así que no había precaché, modo sin conexión ni push.
  `tools/verify.project.mjs` ahora falla si vuelve a pasar.

### Cambiado

- Carruseles nativos con scroll-snap (`components/carousel.js`) en lugar de Swiper (154 KB de JS
  y 15 KB de CSS menos en Inicio y Nosotros). Las flechas pasan del último al primero; deslizar
  se detiene en los extremos, y el primer y el último evento pueden quedar al centro.
- Sin el JavaScript de Bootstrap (80 KB menos en cada página): el modal de oración es un
  `<dialog>` nativo, el menú de teléfonos lo abre `components/navigation.js` y
  `bootstrap-subset.css` pierde los estilos del modal, de `.fade` y de `.collapsing`.
- El panel de ajustes es un popover (capa superior; Escape, gesto atrás y toque fuera lo
  cierran), con el comportamiento anterior en navegadores sin popover.
- Las fuentes de iconos se recortan a los glifos en uso (`vendor/fontawesome/7.3.1-subset/`):
  de 234 KB a 5.6 KB. El verificador falla si un icono no tiene glifo.
- Los paneles de Privacidad se abren de forma nativa y CSS anima su altura
  (`::details-content`); `disclosure.js` ya no usa GSAP.
- El movimiento reducido se resuelve componente por componente en lugar de una regla global en
  `base.css`: se conservan los cambios de color y de estado; Leaflet también lo respeta.
- Los colores de tema de ilustraciones, Ajustes y el splash pasan a `tokens.css`; los
  diamantes de las hojas ya no tienen `will-change`.
- `app.js` cede el hilo cada 50 ms al arrancar los módulos (la tarea larga de inicio baja de
  ~100 ms a 57–71 ms con la CPU 4 veces más lenta).
- Cada página precarga la fuente de títulos, la de texto y sus JSON; `theme.js` fija
  `color-scheme` antes de que llegue el CSS.
- El service worker desactiva la precarga de navegación: todas las páginas salen del precaché y
  esa descarga se tiraba.
- `.htaccess` comprime HTML, CSS, JS, JSON y SVG cuando el hosting tiene `mod_deflate`.
- `copy.js` deja el respaldo con `execCommand`; las peticiones a YouTube se cortan a los 8 s.

### Eliminado

- Swiper 14.3.0 y `bootstrap.bundle.min.js` de `vendor/`.

### Dependencias

- Bootstrap 5.3.8 → 5.3.9 (solo CSS). En la copia recortada solo cambia el selector
  `::-webkit-datetime-edit-minute-field` del reboot; el resto de los cambios de la versión
  (modal `xxl`, `placeholder` con movimiento reducido) no se usan aquí.

## [8.0.0] - 2026-11-05

Primera versión desde un repositorio Git público con despliegue automático.

### Agregado

- `.github/workflows/deploy.yml`: en cada push a `main` ejecuta `node tools/verify.mjs`,
  empaqueta el sitio con `tools/package.sh`, rechaza un paquete que contenga documentación,
  herramientas, carpetas de agentes, Markdown que no sea un aviso de licencia o `.DS_Store`, y
  lo sube por FTPS con FTP-Deploy-Action (fijada por SHA de commit). Las credenciales solo
  vienen de los secretos del repositorio.
- `.htaccess` (se publica): sin listado de directorios, SSI ni CGI; redirección HTTPS al dominio
  de producción; los archivos que empiezan con punto responden 404, salvo `/.well-known/`;
  HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` y una política
  de seguridad de contenido (CSP) en modo solo informe.
- `CHANGELOG.md` y `CONTRIBUTING.md`.

### Cambiado

- `tools/package.sh` publica `.htaccess` y ya no incluye el aviso de terceros histórico.
- `.gitignore` y `.gitattributes` cubren basura de editores, la salida del paquete, el estado
  del despliegue y los binarios.
- Fecha de la versión en `assets/js/core/version.js`; precaché regenerado.
- Documentación consolidada: una fuente por tema; `AGENTS.md` es la referencia para agentes de
  IA (en inglés) y absorbe el contexto de arranque; `docs/` pasa al español y absorbe las guías
  de traducción y de licencias; `docs/status.md` conserva solo los pendientes y la evidencia
  vigentes.

### Seguridad

- Los chips del mapa de misiones insertan el nombre de la región como texto, no como HTML
  (`components/map.js`).
- Los enlaces sociales de los archivos de datos solo aceptan URL `https:`
  (`components/share.js`).
- Las coordenadas de los misioneros se escapan en el marcado de la lista (`pages/about.js`).

### Eliminado

- Archivos `.DS_Store` de macOS, capturas de las revisiones de Impeccable y registros vacíos de
  su ejecución.
- Documentación histórica del sitio anterior, el índice de `docs/` y los documentos fusionados.
- Maquetas de diseño de Impeccable y su captura del sistema de diseño.
- Pruebas de regresión con `node --test`, que no formaban parte de la verificación ni del
  despliegue.
