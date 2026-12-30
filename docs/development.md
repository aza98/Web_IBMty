# Desarrollo y publicación

## Trabajo local

Sin `package.json`, instalación npm ni compilación. Sirve la raíz del proyecto por HTTP:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre <http://127.0.0.1:8000>. La PWA necesita HTTPS o un origen local confiable; `file://`
permite una vista parcial, sin service worker. Edita el HTML, el CSS y los módulos de la página
afectada; consulta [arquitectura](architecture.md), [diseño](../DESIGN.md) y la
[revisión visual](design-review.md).

## Configuración pública

Los valores vacíos de [config.js](../assets/js/core/config.js) son intencionales: en Git el
archivo va sin datos y los valores reales se administran fuera del repositorio. Las auditorías no
deben reportarlos como errores, bloqueos ni pendientes.

El archivo se sirve a los navegadores y también lo lee `sw.js`: no lleva secretos, claves privadas ni
datos personales. Una integración sigue apagada hasta activar su opción en `features` y poner su
identificador en `services`.

| Valor | Formato u origen |
| --- | --- |
| `church.phone`, `church.whatsapp` | Con código de país: `+52 81 0000 0000` |
| `church.directionsUrl` | Enlace de Google Maps para «Cómo llegar» |
| `church.mapEmbedUrl` | Google Maps → Compartir → Insertar un mapa → la dirección de `src` |
| `services.analyticsId` | ID de medición de GA4: `G-XXXXXXXXXX` |
| `services.oneSignalAppId` | OneSignal → Settings → Keys & IDs |
| `services.youTubeChannelId` | ID del canal de YouTube |

## Nombres

- Código, carpetas e imágenes usan inglés, minúsculas y guiones. Los archivos con nombre de
  una persona, lugar o ministerio lo conservan (`leaders/adultos.webp`,
  `missionaries/panama.webp`).
- Los nombres estándar se mantienen: `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`,
  `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `PRODUCT.md`, `DESIGN.md`, `THIRD_PARTY_NOTICES.md`.
- Los nombres de origen se quedan como están en `vendor/`.
- Los textos de la interfaz están en español; cada texto nuevo o modificado necesita su entrada
  en inglés (sección «Traducción» de la [arquitectura](architecture.md)).

## Verificación y archivos generados

```sh
node tools/verify.mjs                   # solo comprueba, no escribe nada
node tools/verify.mjs --write-precache  # regenera service-worker/precache-manifest.js
node tools/verify.mjs --write-hashes    # actualiza los hashes de vendor/vendor.json (solo al cambiar vendor a propósito)
node --test tools/test-push*.mjs        # pruebas de avisos; no envían nada ni crean suscripciones
```

`tools/verify.mjs` es idéntico byte a byte en IBMty y RIBBI; los ajustes y comprobaciones
propios están en `tools/verify.project.mjs`. Recorre todo el árbol del proyecto, así que borra
cualquier copia extraída del paquete (por ejemplo `build/`) antes de ejecutarlo. Comprueba:

- el inventario de vendor: archivos declarados, licencias, integridad sha384 y que no haya
  archivos sin declarar;
- referencias locales con mayúsculas y minúsculas exactas en HTML, `url()` de CSS, rutas en JS,
  rutas dentro de `assets/data/*.json` y el manifiesto;
- las revisiones del precaché (falla si un archivo cambió desde el último `--write-precache`);
- el chrome repetido entre páginas (enlaces resueltos, comillas y espacios normalizados);
- la cobertura de la traducción: cada texto español del HTML estático necesita una entrada en
  inglés o en `keep`; las entradas que nadie usa se avisan;
- la sintaxis de JS y las comprobaciones del proyecto: orden y destinos de la navegación,
  cálculo de la cuenta regresiva del domingo, estado de los eventos según sus fechas, años de
  servicio de los misioneros, selección y actualización del último video, enlaces a secciones
  (también codificados o mal formados), gesto de deslizar, apertura por fragmento, «Abrir
  todo» e impresión de los paneles, que `service-worker/config.js` defina la configuración
  del worker, que cada clase de Bootstrap exista en la selección local, que cada icono usado
  en HTML, JS y datos exista en `assets/icons/ui.svg`, que las capas de
  `assets/icons/illustrations.svg` tengan referencias válidas, que ambos archivos estén en
  el precaché, que todas las páginas enlacen las mismas hojas de `assets/css/core/` y
  `assets/css/components/`, en el mismo orden y sin que falte ninguna, que todas carguen
  los scripts en el mismo orden y que las bibliotecas a demanda estén en el precaché.

No comprueba el renderizado, los textos que los scripts generan en tiempo de ejecución, los
servicios externos ni los enlaces dentro del Markdown. Recorre los flujos afectados en un
navegador (ambos temas, ambos idiomas, navegador y app instalada) y anota navegador, tamaños y
resultados. No envíes formularios reales ni cambies suscripciones durante una revisión.

## Dependencias

### Reglas

1. Todo código, fuente o recurso de terceros que se publica vive en
   `vendor/<paquete>/<versión>/`, junto a su archivo de licencia.
2. Cada archivo de `vendor/` está declarado en `vendor/vendor.json` con su hash SRI
   (`sha384-…`). `tools/verify.mjs` falla ante un archivo sin declarar, un archivo alterado o un
   paquete sin licencia.
3. Los archivos de vendor nunca se editan a mano: para cambiar algo, se reemplaza la versión.
4. Los servicios remotos (no redistribuibles o ligados a un proveedor) se registran en
   `remote` con `"offline": false`.
5. Los recursos derivados (material de terceros copiado en el proyecto) se registran en
   `derived` con su atribución. Consulta [los avisos del proyecto](../THIRD_PARTY_NOTICES.md).

### Campos de `vendor/vendor.json`

| Campo | Significado |
| --- | --- |
| `name`, `version` | Forman la ruta `vendor/<name>/<version>/` |
| `license` | Identificador SPDX, o `LicenseRef-…` si no es estándar |
| `licenseFile` | Archivo de licencia dentro de la carpeta de la versión |
| `source`, `homepage` | Origen exacto de la descarga y proyecto |
| `notes` | Dependencias incluidas y condiciones especiales |
| `files` | Ruta relativa → hash SRI |

### Agregar o actualizar un paquete

1. Descarga los archivos de una versión fija (por ejemplo desde
   `https://cdn.jsdelivr.net/npm/<paquete>@<versión>/…`) en una carpeta nueva
   `vendor/<paquete>/<versión>/`, con su `LICENSE`. Si el paquete no trae una, crea `LICENSE.md`
   con el aviso y la URL de los términos (como en GSAP).
2. Agrega o actualiza la entrada en `vendor/vendor.json` con los hashes vacíos.
3. Actualiza las referencias en el HTML, `assets/css/core/fonts.css`, el precaché y cualquier
   otro consumidor. `components/map.js` carga Leaflet y `components/animations.js` carga GSAP y
   ScrollTrigger. Sus rutas están en `extra` de `service-worker/precache-manifest.js`. Borra la
   versión anterior cuando nada la use.
4. Actualiza los [avisos de terceros](../THIRD_PARTY_NOTICES.md) y, al preparar una versión,
   `assets/js/core/version.js`.
5. Ejecuta en orden `node tools/verify.mjs --write-hashes`, `node tools/verify.mjs
   --write-precache` y `node tools/verify.mjs`. El primero solo actualiza el inventario; no
   hace la verificación completa.

### Iconos de la interfaz

Busca primero el símbolo en `assets/icons/ui.svg`. Si falta, revisa la biblioteca de
RIBBI o dibújalo según [DESIGN.md](../DESIGN.md#icons-images-and-motion). Usa el nombre del
símbolo en los datos, sin prefijos de fuente. Revisa el dibujo en ambos temas, regenera
el precaché y ejecuta el verificador. Estos cambios dejan intacto el inventario de `vendor/`.

### Ilustraciones

Para ilustrar una sección, revisa primero `assets/icons/illustrations.svg` y los dibujos
de RIBBI. Agrupa las capas en el orden de lectura visual y aplica los colores de
`assets/css/components/illustrations.css`. Asigna un `data-art` propio a cada escena y usa ese
nombre en `gestures` de `assets/js/components/animations.js`. Los argumentos de cada gesto
siguen el orden de los elementos del SVG. Mantén el dibujo completo en el HTML y sigue
[las pautas de movimiento](../DESIGN.md#icons-images-and-motion). Comprueba la escena en
ambos temas, con movimiento reducido, sin JavaScript y sin conexión tras regenerar el precaché.

### Casos que requieren atención

- **GSAP** no es MIT: usa la licencia estándar «No Charge» de GSAP. Revísala antes de agregar
  plugins.
- **OneSignal** usa una licencia MIT modificada ligada a su servicio; se queda remoto.
- **OpenStreetMap**: datos ODbL con atribución visible; la política de teselas prohíbe las
  descargas masivas (solo se guardan en caché las teselas vistas).
- **Fuentes** (OFL-1.1): conserva el texto de la licencia al redistribuirlas.
- Las fotos, logos y textos del sitio no están cubiertos por estas licencias; confirma los
  permisos antes de agregarlos a `assets/`.

## Publicar

1. Resuelve los puntos pertinentes del [estado](status.md); confirma contenido y configuración.
2. Sube `version` y `date` en `assets/js/core/version.js` (los nombres de caché y el aviso de
   actualización dependen de ellos), agrega la entrada en el [CHANGELOG](../CHANGELOG.md),
   regenera el precaché y ejecuta el verificador.
3. Empaqueta con una ruta de salida nueva, fuera del repositorio:

   ```sh
   sh tools/package.sh /ruta/absoluta/ibmty.tar.gz
   ```

   Ejecuta el verificador y empaqueta solo `.htaccess`, `index.html`, `pages/`, `app/`,
   `assets/`, `favicon.ico`, `sw.js`, `service-worker/`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, `social/`, `vendor/` y
   `THIRD_PARTY_NOTICES.md`. Herramientas, documentación y carpetas de agentes se quedan fuera.
   El empaquetado genera `social/` en un directorio temporal y lo incluye en el archivo.
   Para cada registro de actividades y ministerios, conserva el prefijo `evento-` o
   `ministerio-` en el identificador. En `assets/images/social/cards/`, guarda las fotos de líderes
   como `<id>.jpg` de 1200 × 675 px. Para carteles y volantes usa `<id>-preview.jpg`
   de 1600 × 1440 y 1600 × 960 px respectivamente. Centra el original sin recortarlo
   sobre un fondo difuminado y limita su tamaño a 1344 × 756 o 752 × 752 px para
   admitir recortes centrados de 1:1 a 2:1. Conserva `flyer` y `flyerAlt` para volantes.
   Revisa el título, la descripción y el texto alternativo en el diccionario en inglés.
   Para comprobar las tarjetas, sirve el paquete en Apache con `mod_rewrite` y compara
   el HTML inicial de la misma ruta con `?lang=es` y `?lang=en`. No despliega.
4. Sirve por HTTPS con rutas relativas y el worker en la raíz del sitio (una subruta funciona).
   Después de publicar, comprueba instalación, actualización y recuperación sin conexión, y
   revisa las redirecciones de las rutas antiguas (abajo).
5. Comprueba que el servidor entregue `robots.txt` y `sitemap.xml` en la raíz con estado 200.
   El mapa contiene una URL por página pública, con la misma dirección HTTPS que su enlace
   canónico. Inicio usa la raíz. Las variantes de idioma conservan la misma URL canónica.
   Al agregar una página pública, incluye su URL en el mapa. Las pantallas de `app/`
   llevan `noindex, follow` y quedan fuera del mapa. Permite el rastreo de estas pantallas
   para que el buscador pueda leer la directiva.

### Despliegue por SFTP

Cada push a `main` ejecuta [deploy.yml](../.github/workflows/deploy.yml): `node tools/verify.mjs`
y las pruebas de avisos; el `config.js` real, desde el secreto `IBMTY_CONFIG_JS`, y el precaché que le
corresponde; `tools/package.sh` hacia la carpeta temporal del runner; extracción en
`build/site/`; una revisión del contenido, que falla si el paquete trae `docs/`, `tools/`, carpetas de agentes,
`.github/`, Markdown que no sea un aviso de licencia o `.DS_Store`, o si le falta `.htaccess`;
y por último `lftp` (de los repositorios de Ubuntu, sin acciones de terceros) sube `build/site/`
por SFTP. Solo agrega o actualiza archivos: lo que se quite del sitio se borra a mano en el
servidor.

- Secretos del repositorio: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` e `IBMTY_CONFIG_JS`. Variable
  del repositorio: `FTP_SERVER_DIR` (carpeta remota terminada en `/`). Nunca subas credenciales.
- `IBMTY_CONFIG_JS` contiene el archivo `config.js` completo, con los valores reales. Actualízalo cuando
  cambie un valor o la estructura del archivo. Si falta o tiene un error de sintaxis, el despliegue se
  detiene antes de subir nada.
- La acción `actions/checkout` va fijada por el SHA de su commit; el nombre del paso dice la versión.
- Usa SFTP (SSH, puerto 22): credenciales y archivos viajan cifrados. El hosting debe aceptar
  SFTP con usuario y contraseña. La clave del servidor se acepta en el primer contacto
  (`sftp:auto-confirm`); para fijarla habría que guardar su huella como secreto.
- `.htaccess` responde 404 a los archivos que empiezan con punto, así que no se sirven.
- `.htaccess` redirige HTTP y `ibmty.com` a `https://www.ibmty.com` (el dominio del aviso de
  privacidad) y las [rutas antiguas](#rutas-antiguas) a su página actual, comprime HTML, CSS, JS,
  JSON y SVG cuando el hosting tiene `mod_deflate` y `mod_filter`, y envía cabeceras de
  seguridad y una CSP en modo solo informe. Si el hosting responde 500, quita su línea
  `Options`. Pasa la CSP a obligatoria (`Content-Security-Policy`) después de agregar los
  dominios de GA4 y revisar la consola en cada página.
- `.htaccess` pide a los navegadores que pregunten antes de reutilizar cada página, estilo, script,
  dato y el manifiesto (`Cache-Control: no-cache`): lo que no cambió responde 304, vacío, y una
  página nueva nunca corre con archivos de la versión anterior. Los SVG quedan fuera: los iconos
  que se agregan a una página abierta esperarían a la red y faltarían sin conexión.
- El paso a HTTPS usa el dominio fijo, nunca la cabecera `Host`, y revisa `X-Forwarded-Proto` para no
  entrar en un bucle detrás del proxy. `mod_deflate` agrega `-gzip` al ETag; sin quitarlo, cada 304
  sería una descarga completa. Cada módulo se comprueba antes de usarlo: si el hosting no lo tiene, el
  sitio se sirve igual en vez de responder 500.
- En `ibmty.com`, `sw.js` responde con `service-worker/retire.js`, que borra la copia guardada del
  sitio. Un navegador no actualiza su worker a través de una redirección: sin ese archivo, quien
  ya entró por ahí se quedaría en la versión vieja.

### Rutas antiguas

`.htaccess` redirige (301) estas rutas del sitio anterior. Los destinos son direcciones completas
porque con rutas cortas el servidor responde `http://`.

| Ruta histórica | Destino actual |
| --- | --- |
| `nosotros.html` | `pages/about.html` |
| `salvacion.html` | `pages/salvation.html` |
| `donativo.html` | `pages/donate.html` |
| `privacidad.html` | `pages/privacy.html` |
| `settings.html` | `app/settings.html` |
| `splash.html` | `app/splash.html` |
| `offline.html` | `app/offline.html` |
| `pages/events.html`, `pages/messages.html` | `index.html#eventos`, `index.html#transmision` |
| `pages/ministries.html`, `pages/missions.html`, `pages/contact.html` | `pages/about.html#ministerios`, `#misiones`, `#contacto` |

## Archivos que no se suben

Los skills y las carpetas de herramientas de IA se quedan en la computadora del propietario;
`.gitignore` las excluye. En el repositorio solo
están las instrucciones en Markdown de la raíz: `AGENTS.md`, que `CLAUDE.md` y `GEMINI.md` importan.
