# Estado y pendientes

Revisión del código: **2026-12-30**, versión 9.0.2 sin publicar; la 9.0.1 está publicada
([version.js](../assets/js/core/version.js)). Los cambios de cada versión están en el
[CHANGELOG](../CHANGELOG.md).
Este es el único lugar para pendientes y evidencia: lo resuelto se borra de aquí.

## Implementado

| Área | Alcance |
| --- | --- |
| Páginas principales | Inicio, Nosotros, Salvación, Donativos y Privacidad ([arquitectura](architecture.md)) |
| Interfaz compartida | Temas, español e inglés, navegación de navegador y PWA, preferencias, copiar, compartir, avisos, pestañas y paneles |
| Inicio | Horarios presenciales y acceso a la ubicación, carrusel de eventos (JSON), cuenta regresiva y selección de la transmisión de YouTube |
| Nosotros | Propósito, historia, misioneros, selector de ministerios, horarios, ubicación y opciones de contacto |
| Salvación | Camino, modal de oración, bienvenida y formulario opcional de seguimiento |
| Donativos | Elección de fondo, datos bancarios y copia; sin procesamiento de pagos |
| Privacidad | Aviso bajo la ley federal de 2025: paneles nativos, apertura por fragmento, impresión y correo ARCO desde la configuración; aviso simplificado junto a ambos formularios; enlace en el aviso de cookies |
| PWA | Registro, precaché, recuperación sin conexión, actualizaciones e instalación desde preferencias cuando el navegador ofrece el evento |
| Publicación | `.htaccess` (cabeceras, caché, HTTPS, una sola dirección con `www`, rutas antiguas, archivos ocultos) y despliegue por SFTP con la configuración real ([desarrollo](development.md#despliegue-por-sftp)) |

Esto describe la implementación, no una prueba funcional completa. Los servicios remotos
necesitan red y una configuración válida en [config.js](../assets/js/core/config.js).

## Pendientes

| Cuándo | Pendiente | Listo cuando |
| --- | --- | --- |
| Cuanto antes | Dirección registrada en OneSignal | El panel indica `https://www.ibmty.com`. Si indica `https://ibmty.com`, la redirección a `www`, ya publicada, dejaría sin avisos a los suscriptores actuales |
| Al quitar una actividad o ministerio | Borrar en el servidor sus dos páginas de `social/cards/` | El despliegue no borra archivos; mientras queden, su enlace compartido muestra una copia vieja de la página |
| Decisión | Salvación en la app con el teléfono en horizontal | Al abrir, la barra de pestañas tapa en parte «Sigue leyendo» y «Compartir»; al desplazarse se ven completos |
| Antes de 2027 | Mes de salida de un misionero | Un registro de `assets/data/missionaries.json` tiene solo el año en `since` (2026): desde enero mostrará «1 año» aunque no lo haya cumplido. Listo con mes y año, como los demás |
| Contenido | Próximas fechas | Los cinco de `assets/data/events.json` ya pasaron y dicen «Concluido». Listo al agregar los siguientes, con fecha, cartel e inglés |
| Antes de publicar | Probar los formularios de contacto y seguimiento | En el sitio publicado envían de verdad. Probar éxito y error con datos autorizados; en Formspree, activar la restricción de dominio y la protección contra spam |
| Antes de publicar | Restringir la clave de la API de YouTube | En Google Cloud: sitios `https://www.ibmty.com/*`, solo YouTube Data API v3 y un tope diario de cuota |
| En el hosting | CSP obligatoria | `.htaccess` la envía en modo solo informe y le faltan los dominios de GA4, que está activo en el sitio publicado. Agregarlos, revisar la consola de cada página y cambiarla a `Content-Security-Policy` |
| Antes de publicar | Confirmar datos y contenido editorial | Entrega por WhatsApp sin probar. Pendientes de revisión del propietario: textos de Salvación (incluida la oración redactada) y Donativos, los títulos «Elige un fondo» y «Copia los datos», y «Abrir todo / Cerrar todo» en Privacidad |
| Antes de publicar | Revisión legal del aviso de privacidad: texto, finalidades necesarias y adicionales, cláusula de transferencias, consentimiento de datos sensibles en Salvación y menores | Reescrito a partir del texto de la ley; sin revisión de un abogado. Confirmar que la casilla basta como «consentimiento expreso y por escrito» para datos sensibles (art. 8) |
| Antes de publicar | Revisar la traducción al inglés | Revisión del propietario, incluido el aviso de privacidad informativo (prevalece la versión en español) |
| Antes de publicar | Hosting, migración e indexación | Comprobar en el hosting las redirecciones de las [rutas antiguas](development.md#rutas-antiguas) y de `ibmty.com` a `www`, publicadas con la 9.0.0; borrado manual de los archivos del sitio anterior en el servidor; verificar la publicación de `robots.txt` y `sitemap.xml`, enviar el mapa en Google Search Console y revisar la indexación de las cinco URL públicas |
| Antes de declarar compatibilidad | Validar la PWA en dispositivos | Safari/iOS, Firefox, reinicio de la app instalada, almacenamiento bloqueado y dispositivos reales ([PWA](offline-pwa.md)) |
| Decisión | Precisión del mapa de misioneros | `assets/data/missionaries.json` publica coordenadas con 4 decimales (unos 11 m); confirmar que son puntos de ciudad y que cada misionero aceptó aparecer |

## Límites conocidos

- Con el texto al doble a 320 px, las palabras grandes con mayúscula («Settings», «Support») se
  cortan sin guion: Chrome no separa con guion palabras con mayúscula. El texto normal no se ve
  afectado. A ese tamaño, el botón flotante de WhatsApp puede tapar texto (posición fija).
- Sin validar: instalación y reinicio reales, Safari/iOS, Firefox, Android, VoiceOver,
  TalkBack y NVDA, ampliación de texto del sistema y zoom completo, gestos táctiles físicos,
  teclados virtuales, impresión en papel, rendimiento en equipos modestos, entrega real de los
  proveedores, subtítulos o transcripciones, y pruebas de uso con personas.
- Las comprobaciones automáticas son `node tools/verify.mjs` y las pruebas de avisos
  (`node --test tools/test-push*.mjs`); las dos corren antes de cada publicación. La interfaz se
  prueba a mano.
- En teléfono, las tarjetas de eventos con poco texto dejan un hueco antes de los botones: todas
  miden lo mismo y el cartel no se recorta.
- En iOS 15 (iPhone 6s, 7 y SE de 2016) no cargan eventos, ministerios ni misioneros, y no se
  envían los formularios: `AbortSignal.timeout` llegó en iOS 16. Decisión del propietario.
- Al recargar, Inicio y Nosotros pueden quedar unos 750 px lejos de donde estaban: el navegador
  restaura la posición antes de que se dibujen las listas de los JSON.
- Al cambiar el tema, otra pestaña del sitio ya abierta lo toma hasta que se recarga.
- Cada navegador guarda su propia respuesta de YouTube, así que la cuota diaria se gasta más rápido
  con más visitas. Si no alcanza, hace falta una caché compartida en el servidor.
- La consola de Chrome puede mostrar dos mensajes que no afectan el uso: «Unrecognized feature:
  'browsing-topics'», por la `Permissions-Policy` de `.htaccess`, y `InvalidStateError`, si se salta
  el fundido hacia Inicio mientras la app se guarda por primera vez.
- Quien instaló la app desde `ibmty.com` la verá abrir con la barra del navegador cuando se
  publique la redirección: tiene que instalarla de nuevo desde `www.ibmty.com`.

## Evidencia vigente

### Vistas previas bilingües

- En Apache local se verificaron las 28 variantes de las cinco actividades y los nueve
  ministerios. Chrome comprobó el mensaje compartido, la copia y los campos sociales
  en ambos idiomas, modos y temas. Se abrieron 32 enlaces con y sin fragmento para
  confirmar la selección y posición del carrusel.

- En Apache local se comprobó el HTML inicial del paquete para las ocho páginas en
  español e inglés y se descargaron las 16 imágenes. Coincidieron los campos de
  Open Graph y X. Las URL internas de `social/` respondieron 404 al acceso directo.
- En Chrome se probaron 32 combinaciones de página, idioma, tema y modo de uso y
  180 acciones de compartir simuladas, incluidos los fragmentos de las tarjetas.
  Falta comprobar las vistas previas reales de los servicios externos tras la publicación.

### Indexación

- La portada local pasó de 66 a 100 en la categoría SEO de Lighthouse. Las cinco
  páginas públicas alcanzaron 100. Se probaron los metadatos en ambos temas e idiomas,
  en navegador y modo instalado simulado.
- Se comprobó que las cinco direcciones de `sitemap.xml` coinciden con sus enlaces
  canónicos, que el paquete incluye el mapa y que el servidor local devuelve 200.
  En la revisión previa al despliegue, el sitio público aún impedía el rastreo,
  incluía `noindex` en las cinco páginas y respondía 404 al solicitar el mapa.

### Auditoría de textos en español e inglés

| Pantalla | Qué se ajustó |
| --- | --- |
| Inicio | Se conservó el lema. La cantata invita a buscar las fotos de la familia. «Información sobre el tema» distingue los carteles anteriores de las fechas en preparación. El horario y las acciones de YouTube y YouVersion se leen por separado. |
| Nosotros | La primera visita empieza por los horarios. El selector de ministerios identifica a quién va dirigido cada uno. Las invitaciones incorporan lugar y horario cuando se indican en la tarjeta. |
| Salvación | Cada paso distingue la explicación de la cita literal. La oración expresa confianza en Jesús. El consentimiento para el seguimiento identifica el dato sensible. |
| Donativos | Se precisaron el fondo, los datos que se deben verificar y el nombre en el concepto. El sitio aclara que no procesa pagos. Se conservaron las cuentas y el titular. |
| Ajustes y avisos | Los mensajes distinguen el permiso, la conexión y la disponibilidad del servicio. Las flechas indican qué apartados se pueden desplegar. |
| Privacidad | Se revisaron el resumen y los doce apartados. Se conservaron el contacto, las finalidades, las medidas de seguridad, los derechos ARCO y sus plazos, las transferencias, los proveedores, el consentimiento, los menores y los cambios al aviso. Se mantiene la fecha del aviso hasta la aprobación de la nueva redacción. |
| Sin conexión y entrada | Se aclaró qué se puede consultar sin internet y cómo volver al recuperar la conexión. La entrada conserva solo la identificación de la iglesia. |

- Se comparó el texto mostrado con los capítulos de [RVR1960](https://www.bible.com/es/versions/149-rvr1960-biblia-reina-valera-1960)
  y [KJV](https://www.bible.com/versions/1-kjv-king-james-version) para Marcos 16:15,
  Romanos 3:23, Romanos 6:23, Juan 1:12, Apocalipsis 3:20 y Romanos 10:9. Las partes
  de Romanos 6:23 se cotejaron juntas. Coincidieron palabras, mayúsculas y puntuación.
- Se verificaron las 17 invitaciones con el menú de compartir simulado en cuatro
  combinaciones de idioma y ancho. También se probaron la copia al portapapeles y la
  alternativa manual en Inicio, Nosotros y Salvación. Se comprobó un mínimo de 44 × 44 px
  en los botones de compartir.
- En Chrome se alternaron los idiomas a 320, 390 y 1366 px. Se revisaron la selección por
  edad, el cambio de fondo y la copia simulada, la referencia del diálogo de Salvación,
  la apertura individual de los apartados y «Abrir todo / Cerrar todo» en Privacidad.
- Pasaron 136 casos de navegación y presentación en Chrome y WebKit, con temas claro y
  oscuro, navegador y app simulada. Se incluyeron casos sin JavaScript, con movimiento
  reducido y con la biblioteca de animación bloqueada. Se bloquearon servicios externos
  y no se enviaron formularios ni mensajes. El verificador pasó sin advertencias de
  traducción y pasaron las 36 pruebas de avisos.

### Movimiento por sección (29 de diciembre de 2026)

| Pantalla y sección | Resultado de la revisión |
| --- | --- |
| Inicio · Portada y fotos | La flecha señala los horarios una vez. Al seguir el enlace, gira el reloj. El destello de la cámara, las fotos y las notas acompañan la cantata sin desplazar su invitación. |
| Inicio · Eventos | El año se asienta con el boleto de preparación. En próximos eventos el acento recorre la perforación hasta el reloj. Los boletos de eventos pasados tienen un borde rasgado y reciben el sello «Concluido». El cartel, el título y las acciones conservan su posición. |
| Inicio · Transmisión y Biblia | Las cifras entran en orden al volver a la sección. Las unidades quedan fijas. La señal y el separador del libro acompañan los títulos. El QR permanece quieto. |
| Nosotros · Propósito y visita | El subrayado sigue la pestaña elegida y el contenido se actualiza en su sitio. El marcador señala la ubicación y los horarios aparecen en orden. |
| Nosotros · Historia y misiones | El año y la antigüedad se mueven juntos. Al cambiar de familia se mueve el marcador del lugar y se actualiza el mapa. La foto y los nombres quedan fijos. |
| Nosotros · Ministerios y contacto | El logo se acomoda junto al nombre y el retrato. La respuesta en el dibujo de contacto acompaña al primer mensaje. |
| Salvación · Portada y pasos | La caja se inclina, salta la tapa y aparece el corazón. La flecha y un aro cian invitan a seguir leyendo. Al regresar, el regalo sigue abierto. La línea guía un dibujo a la vez en ambos sentidos. |
| Salvación · Oración | «Ya oré» lanza confeti desde los dos lados de la pantalla. El texto y las acciones quedan delante. El formulario de contacto se puede abrir sin repetir el efecto. |
| Donativos · Fondo, transferencia y cierre | Una línea señala el fondo elegido junto a la CLABE. La copia correcta de la cuenta o CLABE activa el paso del concepto. La firma y el corazón acompañan el cierre. |
| Privacidad · Resumen y aviso | Los accesos destacan el icono del tema elegido. Al abrir una respuesta, cambian la flecha y la etiqueta del control. |
| Ajustes · Página y panel | La palomita confirma el tema o idioma. Cada interruptor y desplegable muestra su propio cambio de estado. |
| Sin conexión · Recuperación | Al volver la señal se despeja la nube y la flecha señala «Reintentar». Las páginas guardadas siguen disponibles. |
| Apertura y navegación | Se conserva el brillo breve del rombo. Al saltar entre secciones se da prioridad al destino. El pie se desplaza como una sola pieza. |

- En Chrome y WebKit, a 375, 390 y 1366 px, «Sigue leyendo» llevó al primer dibujo.
  Se recorrieron los pasos en ambos sentidos y se registró un máximo de un dibujo
  de paso en movimiento a la vez. En «Nuestro propósito», el subrayado cambió de
  Misión a Visión en 160 ms y la selección fue instantánea con movimiento reducido.
- Se comprobó el regalo en Chrome y WebKit de 320 a 1366 px, incluida la orientación
  horizontal a 844 × 390 px. Se probó volver a la portada, interrumpir la apertura con
  movimiento reducido y cargar la página sin JavaScript o con GSAP bloqueado.
- Se verificó la bienvenida en ambos temas e idiomas. En las capturas de Chrome a
  390 y 1000 px se detectó confeti fuera del diálogo en ambos lados a los 90 ms y
  el lienzo quedó limpio antes de los dos segundos. El título conservó el foco y la
  página mantuvo su posición. Con movimiento reducido no se dibujaron partículas.
  También se probó cerrar, volver a abrir, interrumpir el efecto, pasar a la bienvenida
  de inmediato y abrir el formulario opcional. A 320 px se simularon una descarga fallida
  y otra tardía, con la bienvenida y el cierre disponibles en ambos casos.
- Con el portapapeles simulado se comprobaron el error, la copia correcta y el cambio
  de fondo. También se probaron el teclado en pestañas y ajustes, el acceso directo a
  un tema de privacidad y la recuperación de la conexión.

- En Chrome y WebKit de Playwright se recorrieron las siete páginas de contenido a 390
  y 1366 px y con la app simulada a 375 px. Se revisaron los cambios de tarjeta, los
  elementos que permanecen fijos y la limpieza de los estilos al terminar cada gesto.
- En ambos motores se simuló un evento próximo y se probaron un salto entre meses,
  el desplazamiento horizontal, la vuelta a una tarjeta ya vista, el enlace directo y el
  cambio a movimiento reducido durante el recorrido de la línea. Se verificó que el
  boleto de preparación se oculta cuando hay un próximo evento.
- En los dos estados del boleto, a 390 y 1366 px, se comprobó el regreso desde arriba y
  desde abajo. El gesto quedó quieto al volver enseguida y al dejar el talón apenas
  12 px fuera de la pantalla. En esas pruebas hubo como máximo dos gestos de sección
  e ilustración a la vez. Se revisó el sello con texto al 200 % desde 320 px.
- A 320, 390 y 1366 px se comprobó que el pie ocupa todo el ancho y sigue el desplazamiento
  vertical en ambos sentidos. La opacidad, la escala y la altura del documento se mantuvieron
  constantes. Se revisaron el foco, la impresión, el movimiento reducido y la ausencia del
  pie en la app simulada.
- En recorridos de 4,2 segundos de Inicio y Salvación a 390 y 1366 px se midió el intervalo
  entre llamadas a `requestAnimationFrame`. La mediana fue de 16,7 ms en Chrome y 13 ms
  en WebKit. El percentil 95 no superó los 16,8 ms. La medición se hizo en navegadores
  automatizados con recursos locales. Los fotogramas presentados en un dispositivo físico
  dependen también de su pantalla y del trabajo del compositor.

### Movimiento de las ilustraciones (29 de diciembre de 2026)

- En Chrome y WebKit de Playwright a 390 y 1366 px se comprobó que la palomita del
  calendario vuelve a animarse al regresar en ambos sentidos. Quedó quieta al volver
  de inmediato, al detenerse después de ese regreso y al salir solo 12 px de la pantalla.
  También se comprobó la firma al volver a Donativos a 390 px, el cambio de preferencia
  durante una repetición y la reapertura del diálogo de oración sin repetir los gestos.
- Se revisaron los 26 dibujos de las páginas y del diálogo y los tres de los avisos.
  En Chrome y WebKit de Playwright a 390 y 1366 px se comprobaron los cambios de las
  capas SVG y su posición final al recorrer la página y regresar al inicio. Los avisos
  se simularon con los dibujos del sitio.
- A 375 y 1280 px se comprobó la interrupción al activar movimiento reducido, la posición
  de lectura al reactivarlo y el límite de dos ilustraciones simultáneas al recorrer
  Salvación con rapidez. Con ScrollTrigger bloqueado, los dibujos y la oración funcionaron.
- Pasaron 136 casos de navegación y presentación con los dos temas, español e inglés,
  modo instalado simulado, movimiento reducido y casos sin GSAP o sin JavaScript.
  También se comprobó la carga de las siete páginas de contenido desde la caché local
  de Chrome sin red. No se probaron dispositivos físicos ni servicios externos.

### Movimiento en las ocho pantallas (29 de diciembre de 2026)

En Chrome a 390 px se contaron las instancias de ScrollTrigger tras cargar cada página.
El pie comparte la instancia de las entradas.

| Página | Antes | Con las ilustraciones | Con las entradas y el pie |
| --- | ---: | ---: | ---: |
| Inicio | 35 | 0 | 1 |
| Nosotros | 25 | 0 | 1 |
| Donativos | 12 | 0 | 1 |
| Salvación | 23 | 1 | 2 |
| Privacidad | 8 | 0 | 1 |

- El verificador pasó con 144 recursos de precaché y pasaron las 36 pruebas de avisos.
- Pasaron 136 casos de página en Chrome y WebKit de Playwright entre 320 y 1366 px.
  Se combinaron español e inglés, ambos temas, navegador y modo instalado simulado.
  También se probaron movimiento reducido, GSAP bloqueado y navegación sin JavaScript.
- A 375 y 1280 px se comprobó el avance y retroceso por los pasos, el cambio de movimiento
  reducido durante la lectura, el foco del diálogo y enlaces directos a cuatro secciones.
  Se simuló el portapapeles. En escritorio no quedaron animaciones en bucle en reposo.
- Chrome cargó las siete páginas de contenido sin conexión con el service worker local.
  Se verificó el confeti de bienvenida sin red desde el precaché junto con GSAP y ScrollTrigger.
- Las pruebas usaron recursos locales, con proveedores externos bloqueados y teselas simuladas.
  Firefox no pudo abrir su perfil de prueba. No se probaron dispositivos físicos, Safari,
  entregas de formularios, suscripciones reales ni el despliegue.

### Rediseño de las ocho pantallas

Se conservaron los textos y destinos de los controles del contenido principal.
En Chrome pasaron 252 comprobaciones de presentación en siete páginas, con anchos de
320 a 1280 px, ambos idiomas y temas, navegador y modo instalado simulado, incluidas
pruebas adicionales sin JavaScript y con texto al 200 %. Se revisaron las animaciones
y el movimiento reducido a 390 y 1280 px, la entrada de la app y los recorridos con
teclado. Las pruebas locales excluyeron proveedores externos, el service worker y la
instalación en dispositivos físicos. No se enviaron formularios ni se cambiaron suscripciones.

### Reorganización del CSS (29 de diciembre de 2026)

La reorganización no cambió ningún píxel en 196 estados de Chrome: páginas, avisos, formularios,
pestañas, temas, idiomas, app simulada y sin JavaScript. Tampoco cambiaron de forma visible 14
anchos, la impresión, el contraste alto ni los colores forzados. Después se corrigieron diez
detalles visuales; fuera de ellos no hubo diferencias. En WebKit se compararon las siete páginas
completas, en móvil y escritorio y en ambos temas. Las pruebas usaron el paquete que se publica,
con proveedores simulados: sin errores de consola, recursos faltantes ni desbordes de 320 a
1920 px. En axe solo aparecen el contraste de marca de los botones y la nota sin conexión fuera
de una región. Sin probar: Firefox, teléfonos reales y lectores de pantalla.

### Orden y carga del JavaScript (29 de diciembre de 2026)

Antes de renovar el movimiento se unificó el orden de los scripts y se aplazó la descarga
del mapa, las fotos de misioneros y el confeti. En esa medición, la primera visita sin
desplazarse bajó de unos 1350 a unos 760 KB en Nosotros y de 461 a 437 KB en Salvación
(sin comprimir). No
hubo cambios visibles en 196 estados de Chrome ni en las 136 capturas de referencia. En Chrome y
WebKit se probaron la elección de familia antes y durante la descarga del mapa, los fallos de
Leaflet y de las teselas (la página se mueve 1 px como mucho), los gestos, las flechas en los
selectores, el confeti con movimiento reducido, la detección de iPhone, iPad y app instalada, y
los encabezados de `.htaccess`. Con el worker real y el servidor apagado funcionaron el mapa ya
visto, las nueve fotos y el confeti de aquella versión. Los selectores de tema e idioma siguen siendo botones: con
radios nativos, Safari los salta con Tab y no da la vuelta con las flechas. Sin probar: Firefox,
teléfonos reales y lectores de pantalla.

### Revisión de integración (29 de diciembre de 2026)

Se probó junto el paquete que se publica, en Chrome y WebKit, con Apache local, `.htaccess` y
proveedores simulados:

- **Páginas:** 339 enlaces, navegación, pestañas, carruseles, mapa, diálogos, copiar, compartir,
  preferencias, temas, idiomas, teclado, movimiento reducido y las ocho páginas sin JavaScript.
- **Formularios:** éxito, datos mal escritos, error del servicio, sin red, 20 s sin respuesta y doble
  envío. El primer toque en el botón siempre cuenta y el resultado queda a la vista.
- **App instalada simulada, con el worker real:** datos de instalación, 144 archivos guardados, las
  páginas con el servidor apagado y la actualización desde el código de la 8.3.1, con «Más tarde»,
  «Actualizar», otra pestaña abierta y un formulario a medias.

Fuera de lo corregido no hubo cambios visibles en 196 estados de Chrome ni en las 136 capturas de
referencia. En axe solo aparecen el contraste de marca de los botones y la nota sin conexión fuera
de una región. Sin probar: Firefox, teléfonos reales, lectores de pantalla, envíos y hosting reales.

### Versión 9.0.0 (29 de diciembre de 2026)

Se quitaron 289 comentarios y se igualó el formato de 103 archivos. Un comparador revisó cada uno
antes y después (árbol de sintaxis, DOM o JSON) y no encontró otro cambio. Con el paquete final se
repitieron la revisión de integración, los 196 estados y las 136 capturas: solo cambian el número de
versión y lo que ve quien no tiene JavaScript en la cuenta regresiva y en las solicitudes ARCO. Se
probaron las actualizaciones de la 8.3.1 a la 9.0.0 y de esta a una 9.0.1 de prueba, y las 49
comprobaciones de `.htaccess` en Apache local. Los pasos del despliegue se ejecutaron en local con
una configuración inventada, salvo la subida; se detienen si el secreto falta o está mal escrito. Sin
probar: Firefox, teléfonos reales, lectores de pantalla, envíos, hosting y GitHub Actions reales.

### Paquete de publicación (30 de diciembre de 2026)

Después de los cambios de logo, textos, movimiento y vistas previas se volvió a armar el paquete (206
archivos). Pasaron 112 capturas sin errores de consola, archivos faltantes ni desbordes, la
actualización desde la 8.3.1, el uso sin conexión, los formularios simulados, 339 enlaces, el uso sin
JavaScript y, en Apache local, `.htaccess` y las vistas previas en ambos idiomas. Los pasos del
despliegue se ejecutaron en local, salvo la subida. No se repitió la auditoría completa.

### Versión 9.0.1 (30 de diciembre de 2026)

Con el paquete final (248 archivos) pasaron en Apache local `.htaccess` y las vistas previas de las
cinco actividades y los nueve ministerios en ambos idiomas. En Chrome y WebKit pasaron la apertura de
cada tarjeta compartida, la actualización desde la 9.0.0, compartir, carrusel, pestañas, app instalada
y uso sin JavaScript. Las 64 capturas no tuvieron errores de consola ni desbordes, y en ocho tamaños
los botones flotantes no tapan el pie ni las acciones de la portada. Sin probar: Firefox, teléfonos
reales, lectores de pantalla y envíos. En el sitio publicado, las vistas previas por tarjeta respondieron
bien.

### Versión 9.0.2 (30 de diciembre de 2026)

Con el paquete final pasaron en Apache local `.htaccess` y las vistas previas; un enlace a una tarjeta
que no existe muestra la página normal. En Chrome y WebKit pasaron la actualización desde la 9.0.1,
compartir, navegación, app instalada, formularios, Ajustes y uso sin JavaScript. Las 64 capturas no
tuvieron errores de consola ni desbordes. Se corrigieron dos círculos de la portada de Salvación que
no se dibujaban. Sin probar: Firefox, teléfonos reales, lectores de pantalla, envíos, hosting y
GitHub Actions.

### Revisión visual del 28 de diciembre de 2026

El recorrido abarcó Inicio, Nosotros, Donativos, Salvación, Privacidad, Ajustes, Sin conexión y la pantalla de arranque. La prioridad responde al coste de equivocarse y a las tareas de [PRODUCT.md](../PRODUCT.md). La confianza es alta sobre el comportamiento reproducido en Chrome. El efecto sobre las decisiones de los visitantes es una hipótesis.

| Prioridad | Evidencia y ubicación | Posible dificultad | Principio | Cambio aplicado | Comprobación |
| --- | --- | --- | --- | --- | --- |
| Alta | En Donativos, cualquier copia marcaba el paso 3 y el cambio de fondo conservaba la marca. | Confundir el dato copiado con el del fondo actual. | Modelo mental, memoria de trabajo | Una palomita identifica el fondo. La cuenta o CLABE activa el paso siguiente. Cambiar de fondo limpia el estado y descarta confirmaciones tardías. | Cambiar con las flechas y con el enlace a un fondo durante una copia simulada. |
| Alta | El fallo de copia solo se anunciaba a lectores de pantalla. | Reintentar sin saber qué hacer. | Atención selectiva, regla del pico y final | Mostrar la instrucción de copia manual junto al botón y anunciarla. | Simular rechazo y reintento correcto en los dos idiomas. |
| Media | En Nosotros, «Horarios y ubicación» tenía el mismo peso que los otros cuatro enlaces. El bloque aparecía después de misiones y ministerios. | Recorrer varias secciones antes de planear la visita. | Posición serial, Fitts, Von Restorff | Dar prioridad al acceso a horarios y situar la visita después de las pestañas de propósito. | En la captura móvil de 390 px, el inicio del bloque pasó de 5659 a 1325 px desde el inicio de la página. La distancia depende de los datos y del dispositivo. |
| Media | La portada mostraba tres horarios y el horario de transmisión se aclaraba más abajo. Eventos quedaba después de la cantata. | Dudar qué servicio se transmite o dónde consultar las fechas. | Proximidad, reconocimiento, Hick | Marcar las 11 con YouTube y texto accesible. Añadir «Ver eventos» y explicar cuándo solo hay fechas pasadas. | Abrir los tres destinos con teclado, elegir otro mes, probar agenda vacía, próxima, pasada y fallo con reintento. |
| Media | En Visión la serie de años aparecía dos veces. En los controles ampliados se desbordaban texto y fechas. | Perder la relación entre plazo y destino. | Agrupación, carga cognitiva | Una fila por plazo con destino e icono. Adaptar el orden al ancho disponible y permitir el ajuste de etiquetas. | Alternar las tres pestañas. Revisar el texto al 200 % y las dos traducciones. |
| Menor | Privacidad tenía dos rótulos consecutivos para el resumen. Ajustes usaba «Esta app». | Leer más para encontrar el apartado. | Occam, similitud | Dejar «Aviso simplificado» como título único y nombrar «Estado de la app». | Abrir el aviso desde sus accesos y cambiar idioma y tema por teclado. |
| Menor | El texto de Salvación repetía la introducción de la oración. Sin conexión reiteraba las acciones visibles. | Impedir una lectura rápida en móvil. | Flujo, atención selectiva | Acortar ambas invitaciones y conservar el acceso a la oración y al reintento. | Abrir y cerrar la oración con Escape, reintentar desde Sin conexión y comprobar el paso del arranque al inicio. |

#### Cobertura de los 30 principios de Laws of UX

| Criterio | Evaluación |
| --- | --- |
| Familiaridad | **Aplican** Jakob por los patrones de navegación, modelo mental por el fondo activo y paradoja del usuario activo por los accesos directos desde la primera pantalla. |
| Decisión y memoria | **Aplican** sobrecarga de opciones y Hick al índice, agrupación y Miller a los plazos, carga cognitiva y memoria de trabajo a los datos bancarios, Occam al resumen y Tesler a la selección por enlace. **Sin verificar** el sesgo cognitivo de los visitantes, que requiere observar sus decisiones. |
| Percepción | **Aplican** región común y proximidad a los horarios, Prägnanz a las siluetas, similitud a los enlaces, conexión uniforme a la línea de pasos, atención selectiva a los errores y Von Restorff al acceso de visita. **Sin verificar** el efecto estética-usabilidad sobre la facilidad percibida. |
| Interacción | **Aplican** Fitts a los enlaces táctiles y Doherty a la respuesta al copiar. **No aplican** Postel y Parkinson al ajuste de estos controles, que no piden introducir ni reformatear datos. |
| Recorrido | **Aplican** flujo a la oración, gradiente de meta al progreso al copiar, posición serial al orden de secciones y pico y final a la recuperación. **No aplica** Zeigarnik al recorrido revisado sin borradores. **Sin verificar** Pareto por falta de datos de frecuencia. |

En Chrome se comprobaron 224 combinaciones de página, ancho, tema, idioma y modo de pantalla, además de 14 vistas sin JavaScript y 14 con texto al 200 %. Se simuló la instalación y se probaron conexiones fallidas y el portapapeles con respuestas controladas. El arranque se revisó aparte. La revisión no incluyó una instalación física, envíos, suscripciones reales ni pruebas con visitantes. Para validar la comprensión, observar si alguien identifica qué servicio puede ver desde casa y qué dato tendría que volver a copiar al cambiar de fondo, sin indicarle dónde pulsar.

### Revisiones anteriores

- **2026-12-23, acentos cian en ilustraciones.** Se revisaron los nueve dibujos
  en claro y oscuro. En Chrome pasaron 252 comprobaciones de renderizado con
  ambos idiomas y el modo instalado simulado. El verificador mantuvo los ocho
  avisos de traducción existentes y pasaron las 36 pruebas de notificaciones.
- **2026-12-23, ilustraciones en local.** Se revisaron 31 escenas (18 nuevas y 13
  adaptadas de RIBBI) en las siete páginas de contenido y sus avisos. En Chrome se
  probaron 224 combinaciones de ancho, idioma, tema y modo de visualización, con
  instalación simulada, además de 14 pruebas sin JavaScript y 14 con movimiento.
  Se revisaron el texto al 200 %, las tres pestañas de propósito y los avisos breves.
  Las siete páginas cargaron sin red y axe no detectó infracciones en 28 estados.
  El verificador comprobó 58 capas y mantuvo los ocho avisos previos de traducción.
  Pasaron las 36 pruebas de notificaciones. Sin envíos ni cambios de suscripción.
- **2026-12-23, iconografía de las siete páginas de contenido.** En Chrome se revisaron
  224 combinaciones de página, ancho (320, 390, 768 y 1280 px), idioma, tema y modo de
  visualización, con la instalación simulada. Se añadieron 14 pruebas sin JavaScript
  y 14 con movimiento. Los símbolos visibles se dibujaron sin desbordar la página.
  Se comprobó el texto al 200 % en móvil y axe no detectó infracciones en 28 estados.
  Se probaron los cambios de tema e idioma por teclado, el menú, los doce apartados del
  aviso, la oración y la confirmación de copia con un portapapeles simulado. El archivo
  SVG estaba en el precaché y se abrió cada página sin red. El verificador revisó 65
  símbolos y mantuvo los ocho avisos previos de traducción. Pasaron las 36 pruebas de
  avisos. Sin envíos de formularios ni cambios de suscripción.

- **2026-12-23, auditoría visual de las ocho páginas en local.** Se revisaron 256
  combinaciones en Chrome a 320, 390, 768 y 1280 px, con ambos temas, preferencias de idioma,
  navegador y modo instalado simulado. La apertura conserva el nombre propio en español.
  Sin desborde horizontal de página ni errores de ejecución. En 28 estados de las siete
  páginas de contenido, axe dejó de señalar las dos regiones de carrusel con nombre repetido.
  Se probaron los enlaces a la ubicación y al servicio, el selector de ministerios, los
  cambios de fondo, la oración, el teclado, el cambio de idioma, la recuperación sin red y
  los paneles de privacidad. Se hicieron pruebas adicionales sin JavaScript y con texto al
  200 %. El verificador pasa con ocho avisos previos de traducción de mensajes para
  compartir. Se comprobó que los nueve mensajes de ministerios sí se traducen en ejecución.
  Siguen pendientes las pruebas en dispositivos físicos, con lectores de pantalla y servicios reales.

- **2026-12-23, revisión visual de Inicio, Nosotros, Salvación, Donativos y Sin conexión (sin
  publicar).** Los contratos que cambiaron están en [DESIGN.md](../DESIGN.md). `node tools/verify.mjs`
  pasa y las 36 pruebas de avisos también. Chromium y WebKit de Playwright contra un servidor local,
  sin servicios reales: 112 estados de página (tema, idioma, navegador y app instalada simulada, con
  datos falsos) sin errores, desbordes ni imágenes rotas; enlaces a 9 secciones en 5 situaciones,
  solo en Chromium, igual que lo siguiente: axe sin fallos WCAG A/AA en 30 estados; flechas y
  deslizamiento de los carruseles; las siete páginas sin conexión (las seis imágenes ausentes
  en la prueba local son teselas remotas de Leaflet), y copiado en inglés. Capturas miradas a 320, 390, 768, 1024,
  1200, 1280 y 1600 px, sin JavaScript y con los diálogos abiertos. Sin probar: Firefox, Safari,
  iPhone y Android reales, lectores de pantalla, texto ampliado y envíos reales.

- **2026-12-23, arreglos de la auditoría de 8.3.1 (sin publicar).** `node tools/verify.mjs` pasa
  aquí y en RIBBI con el mismo archivo; las 36 pruebas de avisos pasan en Node 20, 22, 24 y 26.
  Las comprobaciones nuevas (fechas de eventos, años de servicio, enlaces a secciones y SDK de
  avisos bloqueado) fallan con el código anterior. Chromium y WebKit de Playwright contra un
  servidor local, sin servicios reales: 112 estados de página (tema, idioma, navegador y app
  instalada simulada, configuración vacía y con datos falsos) sin errores, desbordes ni imágenes
  rotas; enlaces a 9 secciones desde otra página en 5 situaciones (teléfono, escritorio, mapa
  bloqueado, movimiento reducido y sin GSAP), también si la persona se desplaza justo al llegar
  (en `#misiones`, pulsar Inicio en la primera décima de segundo puede quedarse a medias, como
  antes); datos que no llegan; formulario sin respuesta (avisa a los 20 s y conserva el texto);
  clics rápidos en los carruseles; mapa con teselas fallidas; compartir con una imagen lenta;
  oración con la barra espaciadora; estado de los eventos desde tres zonas horarias, y títulos que
  entran sin parpadeo. Solo en Chromium: axe sin fallos WCAG A/AA en 30 estados; uso sin conexión,
  y worker con OneSignal bloqueado en la primera visita y en una versión nueva, con y sin
  suscripción. Apache 2.4 local con el paquete: rutas antiguas, paso de `ibmty.com` a `www` y
  retiro de la copia guardada. Se compararon a la vista 12 de las 23 imágenes recomprimidas. Sin
  probar: el hosting real, Firefox, Safari, iPhone y Android reales, envíos y avisos reales, y
  lectores de pantalla.

- En ninguna revisión se enviaron formularios reales, suscripciones ni mensajes.

La evidencia de las versiones ya publicadas está en el historial de Git de este archivo.
