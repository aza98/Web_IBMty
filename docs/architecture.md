# Arquitectura

Sitio estático multipágina con mejora progresiva. Cada HTML es su propia entrada; scripts
clásicos, sin módulos ES ni empaquetador. Las dependencias y fuentes están en `vendor/`; los
servicios externos necesitan red. La estructura, los módulos `core/` y `tools/verify.mjs` se
comparten con RIBBI; el contenido y la configuración no.

## Páginas y contenido

| Archivo | `data-page` | Contenido |
| --- | --- | --- |
| `index.html` | `home` | Eventos, transmisión y recursos bíblicos |
| `pages/about.html` | `about` | Iglesia, ministerios, misiones, ubicación y contacto |
| `pages/salvation.html` | `salvation` | Camino, oración y seguimiento |
| `pages/donate.html` | `donate` | Fondos y transferencia bancaria |
| `pages/privacy.html` | `privacy` | Aviso (resumen y paneles plegables) y solicitudes ARCO; las partes sobre GA4, push y formularios solo se muestran mientras están configuradas (`pages/privacy.js`) |
| `app/settings.html` | `settings` | Apariencia, idioma, notificaciones, uso de la app (instalación y límites sin conexión), enlaces, versión, conexión y actualizaciones |
| `app/splash.html` | `splash` | Entrada de la PWA |
| `app/offline.html` | `offline` | Recuperación y acceso al shell |

Los registros repetidos viven en `assets/data/`: `events.json` (inicio), `ministries.json` y
`missionaries.json` (nosotros). Los módulos de página los renderizan en `prepare()`, antes de
que arranquen carruseles, mapa, compartir y animaciones; la prosa (Salvación, Privacidad,
Donativos) se queda en el HTML. El estado de un evento («Próximamente» o «Concluido») sale de
`datetime` y, si dura varios días, de `end`; no se escribe a mano. Nosotros espera cada lista por
separado: una lista que falla o tarda más de 8 s muestra un mensaje para recargar sin descartar
la otra. Mapas y carruseles vacíos no se inicializan. Horarios, enlaces y servicios están en
[config.js](../assets/js/core/config.js).

## Mapa del repositorio

```text
index.html                 Inicio
pages/                     Páginas principales
app/                       Splash, sin conexión y ajustes
assets/css/                core/, components/ (en cada página); pages/
assets/js/                 boot, core, i18n, components, services, pwa, pages
assets/data/               Eventos, ministerios y misioneros (JSON)
assets/icons/app/          Isotipo, logos horizontal y vertical para ambos temas e iconos PNG
assets/icons/ui.svg        Símbolos de la interfaz
assets/icons/illustrations.svg  Capas de las ilustraciones
assets/images/             events, leaders, logos, missionaries, shared
service-worker/            Configuración, precaché, rutas, mensajes, push y retiro de ibmty.com
vendor/                    Dependencias versionadas y sus licencias
tools/                     verify.mjs (compartido con RIBBI), verify.project.mjs, package.sh
docs/                      Documentación técnica
.htaccess                  Cabeceras, caché, redirecciones y archivos ocultos en Apache (se publica)
.github/workflows/         Despliegue por SFTP
```

`favicon.ico`, `sw.js`, el manifiesto, `sitemap.xml` y `robots.txt` están en la raíz; también `PRODUCT.md` y
`DESIGN.md`.

## Fuentes de verdad

| Tema | Archivo |
| --- | --- |
| Versión compartida por páginas y worker | [version.js](../assets/js/core/version.js) → `IBMTY_RELEASE` |
| Configuración pública | [config.js](../assets/js/core/config.js) → `IBMty.config` |
| Registro y eventos | [app.js](../assets/js/core/app.js) |
| Claves persistidas | [storage.js](../assets/js/core/storage.js); `boot/theme.js` también lee el tema |
| Traducción | [i18n.js](../assets/js/core/i18n.js) y `assets/js/i18n/en/` (ver «Traducción» más abajo) |
| Colores, tipografía y medidas | [tokens.css](../assets/css/core/tokens.css) |
| Dependencias y hashes | [vendor.json](../vendor/vendor.json) |
| Caché e identidad | [Sin conexión y PWA](offline-pwa.md) |

## Carga e inicialización

1. En el `head`, `boot/theme.js` y `boot/pwa-launch.js` aplican tema (con su `color-scheme`) y
   modo antes del primer pintado, sin depender de nada más. Después se precargan la fuente de
   los títulos (League Spartan 700), la del texto (Poppins 400) y los JSON de la página.
2. Las páginas cargan las hojas de `core/` y `components/`, su hoja propia y, al final,
   `utilities.css`. La pantalla de apertura usa solo cinco hojas de `core/` y la suya.
3. Scripts `defer`, en el mismo orden en todas las páginas: `core/`, los diccionarios en
   inglés, `pwa/`, `services/`, `components/` y la lógica de la página. Cada página enlaza solo
   los que usa.
4. `app.js` espera `DOMContentLoaded`, espera cada `prepare()` y arranca los módulos en el orden
   de sus etiquetas (cede el hilo cada 50 ms para que el arranque no bloquee la entrada). El
   menú y el idioma arrancan en `prepare()` para no esperar los datos de la página.

El orden de `components/` decide qué arranca primero: `settings-panel` crea el espacio donde
`install-offer` ofrece la app en Privacidad, `consent` va antes que las dos ofertas para mostrar
una tarjeta a la vez, y `animations` va al final para medir la página terminada.
`tools/verify.project.mjs` falla si una página cambia el orden.

Las siete páginas con ilustraciones cargan GSAP y ScrollTrigger mediante `IBMty.loadScript()`
si la persona permite el movimiento. Cada una comparte un disparador para las entradas
de contenido. Salvación usa otro para el progreso de lectura.
La pantalla de apertura conserva su animación CSS. Salvación carga `canvas-confetti` al elegir
«Ya oré» si se permite el movimiento. El precaché incluye las tres bibliotecas para usarlas sin red.
Nosotros carga Leaflet cuando falta media pantalla para llegar al mapa. De las fotos
de misioneros solo se piden la visible y sus vecinas. Carruseles, menú, panel de ajustes y
diálogo son nativos (sin Swiper ni el JavaScript de Bootstrap).

## Contratos de JS y DOM

```js
(function (IBMty) {
  'use strict';
  IBMty.register('page:about', {
    async prepare(app) { /* opcional: renderizar datos de assets/data/ */ },
    init(app) { /* app.config, app.storage, app.i18n, app.content, app.on, app.emit, app.url */ }
  });
})((self.IBMty = self.IBMty || {}));
```

- `page:*` solo arranca cuando coincide con `body[data-page]`. El registro aísla los errores
  de cada módulo.
- `IBMty.emit('name', detail)` despacha `ibmty:name` en `document`; `IBMty.on('name', fn)` lo
  recibe, con los datos en `event.detail`. `IBMty.url(path)` resuelve desde la raíz del sitio,
  `IBMty.root` es el prefijo relativo e `IBMty.escapeHtml()` escapa texto para plantillas.
- `IBMty.installed` e `IBMty.ios` describen el dispositivo. `IBMty.swipe(element, fn)` llama a
  `fn(1)` o `fn(-1)` al deslizar con un dedo. `IBMty.loadScript(path)` descarga una biblioteca
  local y devuelve una promesa; anota su ruta en `extra` del precaché.
- `services/content.js`: `load(name)` obtiene `assets/data/<name>.json`;
  `fill(selector, records, template)` los renderiza.
- `components/animations.js` repite el salto a la sección del `#hash` cuando la página cambia de
  altura o el navegador la mueve, hasta que la persona se desplaza, toca o escribe.
- `data-config="church.phone"` toma un valor de la configuración y `data-config-as` dice cómo
  usarlo: `text` (por defecto), `href`, `tel`, `mailto`, `whatsapp` o `src`. Un valor vacío oculta el
  enlace, con su elemento de lista, o el `iframe`. Las notas `data-config-pending` solo se ven
  mientras ese valor está vacío. `data-config-draft` prepara el mensaje de WhatsApp o el correo.
- `form[data-form]` elige el endpoint; `data-form-require-one` exige al menos un contacto.
  `services/forms.js` sustituye un formulario sin endpoint por opciones de contacto antes de
  pedir datos, valida, rechaza la falta de red y solo muestra éxito tras una respuesta HTTP
  correcta. No hay cola sin conexión.
- El HTML inicial incluye Open Graph y tarjetas de X en las ocho páginas. Al empaquetar,
  `tools/social-pages.mjs` obtiene el título, la descripción y el texto alternativo de los
  diccionarios de cada página. Apache sirve la variante interna de `social/` con `lang=en`
  y el original en español con `lang=es` o sin parámetro. Así los lectores de enlaces pueden
  obtener la tarjeta sin ejecutar JavaScript. La URL canónica se mantiene en ambos idiomas.
- Cada página tiene dos imágenes en `assets/images/social/`, con sufijo `-en` para el inglés.
  Cada actividad y ministerio tiene también una variante en `social/cards/{es,en}/` dentro
  del paquete. Apache selecciona la respuesta según la página, `card` y `lang`. Si esa tarjeta no existe,
  sirve la página normal. La carpeta sale de `REQUEST_FILENAME`, porque en un hosting compartido
  `DOCUMENT_ROOT` puede no apuntar al sitio. Usa el
  título, la descripción y el texto alternativo del registro, con el cartel o volante original en español
  en ambos idiomas. Si el ministerio no tiene volante, usa la foto de sus líderes. Las direcciones externas conservan la vista previa
  que ofrece cada proveedor.
- `data-share-title`, `data-share-text` y `data-share-url` del botón tienen prioridad. Si faltan,
  salen del `[data-share-scope]` más cercano: su título, sus `[data-share-part]` y su `id` como
  ancla. `[data-share]` comparte la ubicación. `IBMty.shareActions(app, links, text)` arma las acciones de
  cada tarjeta. La invitación menciona el tema sin repetir el título en otra línea. Se agregan
  los datos marcados con `data-share-prefix`, como la próxima fecha o el lugar y el horario.
  Si el dispositivo no permite compartir, la copia incluye el mensaje y el enlace.
- `[data-carousel="<id>"]` dibuja la línea de meses en el elemento con ese `id`, con el
  `data-label` de cada tarjeta. Abre en la tarjeta del `#hash`; si no hay, en la primera próxima, y
  si todas pasaron, en la última. El selector de ministerios usa `audience` para indicar
  a quién se dirige cada opción. Si falta, muestra `ministry`.
- `IBMty.consent.set('granted' | 'denied')` guarda la elección de cookies y emite
  `consent-change`. `IBMty.whatsapp.set(false)` quita el botón flotante en la app instalada.
- En Privacidad, `data-feature="analytics|push|forms"` muestra una parte del aviso solo si esa
  integración está configurada; a `data-feature-any` le basta una de su lista.
- En Donativos, `data-copy` conserva únicamente dígitos y mantiene los ceros iniciales.
  Con `data-copy-holder` se copian letras y números con espacios y sin puntuación. El nombre
  visible conserva la razón social para cotejarla con la que muestra el banco.
- `data-copy`, `data-disclosure` y las pestañas tienen sus módulos en `assets/js/components/`;
  revisa productores y consumidores.
- `components/notices.js`: `IBMty.notices.show({ id, text, action: { label, onClick },
  dismissLabel, onDismiss })` agrega o reemplaza el aviso con ese `id` y lo devuelve. Se define
  al cargar, así que otros módulos lo usan desde su `init`.
- `pwa/install.js`: `IBMty.install { available, prompt() }` y el evento `install-change`. Lo
  cargan todas las páginas con engrane (también Ajustes y Sin conexión); sin él no hay oferta
  de instalación.
- `services/analytics.js`: `IBMty.analytics { enabled, applyConsent() }`; GA4 solo se descarga
  con `features.analytics`, `services.analyticsId` y el consentimiento guardado.
- Las páginas usan `<svg>` con `<use>` y los módulos generan los mismos símbolos con
  `IBMty.icon(nombre)`. Las escenas agrupan una o más capas en un SVG con la clase
  `illustration` y un identificador `data-art`. Los avisos de cookies, instalación y notificaciones llaman a
  `IBMty.noticeArt(nombre)`. Consulta el [contrato de iconografía](../DESIGN.md#icons-images-and-motion).
- Seguridad: los datos de plantilla pasan por `IBMty.escapeHtml`, el texto dinámico por
  `textContent`, y los enlaces que vienen de los JSON solo aceptan `https:`.
- Estilo: IIFE y `'use strict'`, dos espacios, comillas simples y 120 columnas, igual que RIBBI. Es
  el formato de Prettier con `--print-width 120 --single-quote --trailing-comma none`: se puede usar
  con `npx`, sin agregarlo al proyecto. HTML, CSS y SVG también llevan dos espacios.
- El código propio no lleva comentarios: los motivos van en
  [su sección](#motivos-que-el-código-no-explica).

## CSS, tema y persistencia

```text
assets/css/core/         tokens, fonts, bootstrap-subset, base, layout, icons, utilities
assets/css/components/   navigation, tabbar, controls, settings-panel, footer, sheets,
                         illustrations, buttons, carousel, tabs, forms, floating
assets/css/pages/        una hoja por pantalla
```

Cada página enlaza las hojas de `core/` y `components/` una por una, sin `@import` ni hoja de
entrada (así el navegador las descubre todas a la vez), en ese orden: de `tokens` a `icons`,
los componentes, la hoja de la página y `utilities`. En Nosotros, el CSS de Leaflet va después
de `bootstrap-subset`. El orden importa: las hojas posteriores ganan con la misma
especificidad. Por eso las utilidades (`[hidden]`, `.visually-hidden`) van al final. No uses
`@layer`: Leaflet se carga sin capa y ganaría a los estilos del mapa. Una hoja compartida nueva
se enlaza en las siete páginas; `tools/verify.project.mjs` falla si a una le falta alguna o
cambia el orden.

`bootstrap-subset` y `utilities` contienen solo las reglas de Bootstrap que deciden algo en
estas páginas. Las piezas de una sola página viven en su hoja: la tarjeta de evento y la línea
de meses en `home.css`, la tarjeta de ministerio y el mapa en `about.css`.

Las piezas compartidas viven en un solo lugar (ver [DESIGN](../DESIGN.md)): los títulos toman
su interlineado de `--leading-*` (`base.css` da `--leading-heading` a todo `h1`–`h4`), los
botones redondos sin relleno usan `.icon-btn` y los botones flotantes miden `--fab-size`.

El tema usa `html[data-bs-theme="light|dark"]`. `IBMty.theme` permite claro, oscuro o
automático y sincroniza `theme-color`.

`html[data-display="standalone|browser"]` distingue la app instalada del ancho de pantalla: la
barra de pestañas depende del modo, no solo del viewport. Los estilos respetan las áreas
seguras. Tamaños y accesibilidad: [revisión visual](design-review.md).

El almacenamiento tolera estar bloqueado o lleno. Claves (valores JSON): `ibmty:theme`,
`ibmty:lang`, `ibmty:consent`, `ibmty:push-offer`, `ibmty:whatsapp-button` e
`ibmty:latest-live`. No cambies claves sin revisar lectores y migración; `boot/theme.js` lee el
tema antes que `storage.js`.

## Traducción

El español es el idioma fuente de todo texto, en HTML y en JavaScript. El inglés es una capa
que aplica en el navegador `assets/js/core/i18n.js`.

- Cada texto exacto en español (con espacios colapsados) tiene su texto en inglés. Los patrones
  cubren textos que mezclan palabras con números o fechas («Faltan 3 días», «2 de 9»).
- Se traducen nodos de texto (SVG incluido), `aria-label`, `title`, `alt`, `placeholder`, la
  descripción y el título. Un MutationObserver traduce lo que los módulos renderizan después
  (tarjetas de JSON, paneles, avisos).
- Las invitaciones de ministerios combinan el mensaje de `share` con el lugar y la hora ya
  traducidos de la tarjeta. En `ministries.json` esos datos se mantienen solo en `chips`.
- Los enlaces con `data-config-draft` preparan el mensaje de donativo o la solicitud ARCO.
  Al cambiar de idioma se reconstruyen el asunto y el texto desde las líneas en español
  de `components/config-bindings.js`. El botón flotante de WhatsApp también actualiza su mensaje.
- Volver al español restaura los textos originales y el `lang` de la página.
- Al abrir un enlace, `lang=es` o `lang=en` prevalece para esa página sobre la preferencia
  guardada y el idioma del navegador. Solo el selector de Ajustes guarda la preferencia
  en `ibmty:lang`. La barra de direcciones refleja el inglés y los cambios de idioma.
  Los botones de compartir incluyen el idioma activo en las URL internas.
- `IBMty.i18n`: `{ lang, set(lang), translate(text), shareUrl(url), add(lang, entry) }`. Evento:
  `language-change`.
- En un dispositivo lento el español puede verse un instante antes de la capa en inglés.

```text
assets/js/i18n/en/common.js     textos de todas las páginas (navegación, pie, ajustes, avisos…)
assets/js/i18n/en/<page>.js     textos de una sola página; solo se cargan ahí
```

```js
IBMty.i18n.add('en', {
  keep: ['IBMty', 'Instagram'],                // textos que no cambian (se revisan, no se traducen)
  texts: { 'Saltar al contenido': 'Skip to content' },
  patterns: [[/^(\d+) de (\d+)$/, '$1 of $2']] // se prueban en orden si no hay texto exacto
});
```

- Todo texto español nuevo o modificado necesita su entrada en el diccionario correcto; los
  textos generados en JS usan la cadena exacta que renderiza el módulo (o un patrón).
- Los nombres propios (personas, iglesias, lugares, eventos, proveedores) van en `keep`. Las
  páginas cargan `core/i18n.js`, luego `common.js` y su diccionario si lo tienen. La pantalla
  de inicio de la app usa solo el diccionario compartido.
- `node tools/verify.mjs` falla cuando un texto del HTML estático no tiene entrada ni `keep`, y
  avisa de entradas que ninguna página o script usa. Los textos que solo aparecen en tiempo de
  ejecución no se revisan: cambia a inglés y recorre el flujo.
- Las citas bíblicas se cotejan con el capítulo completo de la Reina-Valera 1960 en español
  y la King James Version en inglés. Se conservan palabras, mayúsculas y puntuación. La versión
  va en la referencia, `(RVR1960)` o `(KJV)`. Las partes a y b de Romanos 6:23 deben formar
  el texto original al unirlas con un espacio.
- Los nombres propios de actividades, personas, fondos, bancos, leyes y autoridades se conservan.
- Los textos legales son traducciones informativas; el aviso de privacidad indica que prevalece
  la versión en español. La revisión de las traducciones está [pendiente](status.md).

## Motivos que el código no explica

Aquí está lo que no se ve al leer el código. El resto está en [DESIGN.md](../DESIGN.md), en
[Sin conexión y PWA](offline-pwa.md) y en [desarrollo](development.md#despliegue-por-sftp).

- **`boot/theme.js`** pone el fondo oscuro desde el primer cuadro, antes de que llegue el CSS.
- **`core/app.js`** reconoce el iPad por sus toques simultáneos, porque se presenta como una Mac.
- **`core/tokens.css`** define `--tabbar-clearance`, `--tabbar-reserve` y `--fab-bottom` para el
  navegador; `tabbar.css` las cambia en la app instalada.
- **`components/animations.js`** descuenta la barra y los desplazamientos de los elementos
  superiores al calcular la posición del enlace. La altura puede cambiar cuando llegan los
  datos o las fuentes. La corrección termina al primer gesto para respetar la posición de
  lectura. Al recargar o volver manda la posición del navegador.
- El refresco global de ScrollTrigger al cambiar la preferencia de movimiento devolvía la
  página al inicio. Por eso `matchMedia` del navegador activa o revierte un `gsap.context`
  local. Dentro de ese contexto, `gsap.matchMedia()` adapta los recorridos y activa la
  respuesta al puntero en escritorio sin reconstruir la línea de lectura.
- Las posiciones de entrada y salida se miden al refrescar ScrollTrigger. Durante el
  desplazamiento se comparan esas medidas con la posición de lectura en ambos sentidos.
  En un teléfono, el título de Eventos puede entrar una pantalla antes que el estado del
  boleto. El estado marca la entrada y el talón completo marca la salida para que el gesto
  espere mientras se usan los botones. Los botones flotantes se mantienen fijos al desplazarse.
- El carrusel actualiza su selección durante el desplazamiento. El gesto de cada tarjeta
  espera a `scrollend` al cambiar de tarjeta para evitar animar las que pasan de largo.
  Si el detalle aún queda por debajo de la pantalla, lo activa el desplazamiento vertical.
- En Salvación caben varios pasos a la vez. La línea empieza cerca del destino de «Sigue leyendo»,
  con margen para la barra del navegador o de la app. Primero avanza hasta alcanzar la zona
  de lectura y después acompaña el desplazamiento. Solo el dibujo del paso marcado puede
  empezar su gesto. Si se saltan varios pasos, se descartan los intermedios.
- El regalo de Salvación espera cerrado durante la carga inicial de GSAP. Si la biblioteca
  tarda o falla, el CSS lo abre por su cuenta. Al regresar, la secuencia empieza con
  la tapa levantada para evitar que la caja se cierre de golpe.
- El diálogo nativo ocupa la capa superior del navegador. Su lienzo se fija a la pantalla
  para lanzar el confeti desde ambos extremos. Una capa del color del fondo protege el texto
  de bienvenida y el lienzo deja pasar los toques. El movimiento de entrada termina al salir
  de la oración para que su transformación no limite el lienzo al tamaño del diálogo.
  La bienvenida recibe el foco antes de cargar la biblioteca, incluso si esa descarga falla.
- El pie usa el mismo disparador que las entradas. Se mide `offsetTop` porque conserva
  la posición original aunque se desplace la hoja. El pie se adelanta un poco al entrar
  y recupera su posición antes de que se vea el borde inferior. Así el movimiento funciona
  en ambos sentidos sin alargar el documento ni dejar huecos.
- Los eventos delegados incluyen los iconos que se insertan al abrir avisos o cargar
  tarjetas. El evento `click` cubre teclado y toques sin confundir un arrastre con una
  activación. Las flechas de los desplegables conservan la orientación que indica su estado.
- Las ilustraciones comparten dos observadores `IntersectionObserver`. Uno detecta la entrada
  en el área de lectura y el otro espera a que el dibujo salga por completo de la pantalla.
  El margen de salida y la pausa entre gestos evitan repeticiones al ajustar la posición
  de lectura. Los detalles de sección y las ilustraciones reutilizan sus secuencias de
  GSAP y comparten el límite de dos gestos. Solo esperan turno los elementos visibles.
  Al terminar se restauran los estilos de los detalles sin destruir su secuencia.
  Los avisos que aparecen después del arranque se incorporan cuando empieza su entrada CSS.
- **`components/carousel.js`** no cuenta como actuales las tarjetas que pasan camino a la elegida. El
  selector de ministerios y los saltos largos pasan directamente a la tarjeta elegida.
- **`components/install-offer.js`** insiste a propósito: cerrar la tarjeta la oculta solo en esa
  visita y deja el botón flotante.
- **`components/map.js`:**
  - Safari cancela las descargas pendientes al tocar un enlace. Por eso el mapa espera un segundo
    antes de convertirse en lista: así no cambia una página que ya se va.
  - El aro de la familia elegida se dibuja después de que el grupo de marcas registra sus eventos
    (`whenReady`). Antes de ese momento se perdería al arrastrar el mapa y volver.
  - Leaflet deja enfocar las marcas, pero solo responde a Enter si tienen una ventana; el módulo
    agrega Enter y espacio.
  - Encuadra la ruta con `fitBounds`, porque `flyToBounds` puede alejarse más que `minZoom`.
- **`app/splash.html`** incorpora los trazos de `assets/icons/app/vertical-color.svg` con
  `currentColor` para las letras. Al cambiar la marca, actualiza también esos trazos.
- **`components/share.js`** incluye el identificador en `card` porque los fragmentos
  no llegan al servidor. El enlace conserva además el ancla para navegar a la tarjeta.
  Compartir solo el mensaje y el enlace permite que la aplicación receptora consulte
  los metadatos sociales sin que un archivo adjunto reemplace la vista previa.
- **`components/carousel.js`** espera un cuadro antes de llevar la página a la tarjeta compartida:
  las pestañas ocultan los demás paneles después y Safari no corrige la posición.
- **`components/video.js`** gasta 2 unidades de cuota por consulta (`playlistItems.list` y
  `videos.list`); `search.list` gastaría 100. Consulta cada 2 minutos durante el servicio y con la
  pestaña visible. Fuera de ese horario, una vez al terminar y luego cada 12 horas como máximo.
- **`pages/about.js`** decide qué fotos pedir porque las tarjetas comparten lugar: con
  `loading="lazy"` a secas se descargarían todas. Cuando el mapa se convierte en lista, sostiene el
  inicio de la sección, o su final si ya quedó arriba, porque cada navegador fija un punto distinto.
- **`pages/about.css`** oculta el mapa al imprimir si todavía no carga, para no dejar un hueco.
- **`pages/home.js`** salta el fundido al salir de Inicio (`pageswap`). Solo Inicio y la apertura lo
  aceptan; hacia otra página, Chrome dejaría un error en la consola.
- **`pages/offline.js`** anuncia que volvió la red solo después de un cambio de conexión: una petición
  fallida puede llegar ahí con `navigator.onLine` en verdadero.
- Los enlaces a secciones llegan directamente al destino. En Privacidad, abrir un panel
  cambia la altura del documento y un desplazamiento en curso podría dejar el título fuera de vista.

## Decisiones aplicadas

- Las imágenes usan nombres en minúsculas con guiones, en carpetas en inglés; los archivos con
  nombre de una persona, lugar o ministerio lo conservan (`leaders/adultos.webp`). Se conservan
  los distintos formatos.
