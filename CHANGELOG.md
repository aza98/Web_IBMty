# Registro de cambios

Todos los cambios importantes del proyecto se documentan en este archivo.
El formato se basa en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el proyecto sigue el [Versionado Semántico](https://semver.org/lang/es/).

## [9.0.2] - 2026-12-30

Nueva portada de Salvación y nueva animación de arranque.

### Cambiado

- Salvación: el regalo aparece sobre un cielo con halo, estrellas y nubes; «Sigue leyendo» y
  «Compartir» van juntos debajo del mensaje. En pantallas anchas el regalo queda a la derecha.
- La pantalla de arranque anima primero el rombo y después el nombre, y abre Inicio 1050 ms después
  de empezar la animación.
- App instalada: en el teléfono, las acciones de la portada de Inicio dejan sitio a los botones
  flotantes.

### Corregido

- Un enlace a una actividad o ministerio que ya no existe abre la página normal en lugar de un
  error 404.
- Salvación: los botones flotantes ya no tapan «Sigue leyendo» en el teléfono.

## [9.0.1] - 2026-12-30

Vista previa propia para cada actividad y ministerio, ajustes a la app instalada y textos más breves.

### Agregado

- Cada actividad y ministerio tiene su enlace con vista previa propia (cartel, volante o foto de
  líderes) y con título y descripción en el idioma del enlace. Al abrirlo, el carrusel muestra esa
  tarjeta.

### Cambiado

- Compartir envía el mensaje y el enlace, sin adjuntar la imagen.
- Los botones flotantes se quedan fijos al desplazarse y el final de la página les deja espacio.
- App instalada: el botón de avisos, solo con su icono, va arriba del de WhatsApp; la portada de
  Inicio se ajusta al teléfono, la barra de pestañas baja y el doble toque ya no amplía la página.
- La pantalla de arranque lleva el logotipo en su HTML, lo anima y abre Inicio a los 950 ms.
- Textos más breves en avisos, cookies, Ajustes y las notas de privacidad de los formularios,
  incluido el consentimiento de Salvación, en español e inglés.

### Eliminado

- En Ajustes, el enlace «Contacto» y la nota del botón de WhatsApp.

## [9.0.0] - 2026-12-30

Rediseño de las ocho pantallas, código reorganizado y descargas más ligeras.

### Agregado

- Vistas previas de enlaces en español e inglés con imágenes propias de cada página.
  El idioma del enlace determina los metadatos sociales desde la primera respuesta.
- Mapa del sitio, direcciones canónicas y datos estructurados de la iglesia en Inicio.
  El rastreo queda habilitado y las pantallas de la app conservan `noindex`.
- Iconos e ilustraciones propios en SVG, con colores para ambos temas (`assets/icons/ui.svg` e
  `assets/icons/illustrations.svg`). Parte de los dibujos se comparte con RIBBI.
- Las ilustraciones y los detalles de cada sección repiten un gesto más breve al regresar
  desde arriba o desde abajo. Respetan la preferencia de movimiento reducido.
- Los boletos de próximos eventos conservan la línea perforada y el reloj. Los de eventos
  concluidos muestran un borde rasgado y un sello.
- Los iconos responden al toque, al teclado y al puntero en escritorio. Los títulos y
  párrafos se mantienen en su sitio.
- El pie de página conserva el ancho completo y se desliza en bloque al subir o bajar.
- Inicio: la portada muestra los horarios del domingo, marca el que se transmite y enlaza a
  «Cómo llegar».
- Nosotros: selector de ministerios. Las pestañas de propósito se pueden deslizar.
- Privacidad: accesos directos a los temas y un bloque propio para solicitudes ARCO.
- Al abrir la app, el rombo se ilumina y da paso a Inicio con un fundido breve.
- Sin JavaScript, cada sección explica qué hacer y ya no quedan botones ni formularios que no
  funcionan.
- `.htaccess`: las direcciones del sitio anterior y `ibmty.com` llevan a `www.ibmty.com`,
  `service-worker/retire.js` borra la copia que guardaron quienes entraban por `ibmty.com`, y los
  navegadores preguntan si hay una versión nueva antes de reutilizar páginas, estilos y scripts.
- El despliegue escribe el `config.js` real desde el secreto `IBMTY_CONFIG_JS` y se detiene si falta.

### Cambiado

- Textos más breves en español e inglés, con las edades en el selector de ministerios,
  invitaciones para compartir y referencias bíblicas con versión. Ajustes y Privacidad
  indican con una flecha qué apartados están abiertos. El aviso conserva las condiciones
  de tratamiento de datos y los plazos para ejercer los derechos ARCO.
- Logo e iconos de la app renovados: `isotipo.svg` sustituye a `logo.svg` y se agrega `favicon.ico`.
- CSS en un solo orden (`tokens`, base, componentes, página y `utilities`), con hojas nuevas para
  controles, barra de pestañas y utilidades. `bootstrap-subset.css` conserva solo lo que se usa.
- JavaScript en un solo orden en todas las páginas. El mapa, las fotos de misioneros y
  las bibliotecas de animación se cargan cuando hacen falta.
- Los títulos y botones aparecen en su posición final desde el primer cuadro. Las transiciones
  breves señalan el destino de los enlaces, la selección de pestañas y el fondo elegido.
  En Salvación, el regalo se abre y una flecha invita a seguir leyendo. La línea de
  lectura acompaña un dibujo a la vez. Al elegir «Ya oré», sale confeti de ambos
  lados de la pantalla si se permite el movimiento.
- Veintitrés imágenes recomprimidas; la foto de portada pasa de 228 a 48 KB.
- El estado de cada evento sale de su fecha y ya no se escribe a mano.
- El código propio usa dos espacios y no lleva comentarios. Los motivos están en
  `docs/architecture.md`.
- Los borradores de correo y de WhatsApp salen en el idioma elegido.
- Enlaces nuevos de El Saucillo y del ministerio de Profesionistas.
- Navegadores: Baseline Newly available, es decir, las versiones recientes de Chrome, Edge, Safari y
  Firefox.

### Corregido

- Los enlaces a una sección de otra página llegan a su lugar aunque las listas carguen después.
- Formularios: el primer toque en el botón de enviar ya no se pierde después de un error, el
  resultado queda a la vista y, a los 20 s sin respuesta, un aviso conserva lo escrito.
- Mapa de misioneros: las marcas responden a Enter y espacio, y la elegida conserva su aro al
  arrastrar el mapa y volver.
- Donativos: si no se puede copiar un dato, la instrucción se ve junto al botón. Antes solo la oían
  los lectores de pantalla.
- El botón «Instalar app» ya no tapa el pie al girar la pantalla.
- Si OneSignal está bloqueado, la app se instala sin avisos y conserva el uso sin conexión.

### Eliminado

- Font Awesome y los pesos 400 y 500 de League Spartan. `bootstrap.min.css` se queda en el
  repositorio, pero ya no se publica.
- Ocho respaldos para navegadores anteriores a Baseline. En iOS 15 no cargan eventos, ministerios ni
  misioneros, y no se envían los formularios.
- Las carpetas de herramientas de desarrollo ya no se guardan en el repositorio.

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

- Archivos `.DS_Store` de macOS, capturas de las revisiones de diseño y registros vacíos de
  su ejecución.
- Documentación histórica del sitio anterior, el índice de `docs/` y los documentos fusionados.
- Maquetas de diseño y su captura del sistema de diseño.
- Pruebas de regresión con `node --test`, que no formaban parte de la verificación ni del
  despliegue.
