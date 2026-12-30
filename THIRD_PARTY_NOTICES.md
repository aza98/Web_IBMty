# Avisos de terceros — IBMty

Sitio: Iglesia Bautista de Monterrey (IBMty). Revisión del inventario: **2026-12-29**.

El inventario de referencia, legible por máquina, es [`vendor/vendor.json`](vendor/vendor.json);
este documento lo resume. Rigen las licencias originales que acompañan a cada paquete.

## Distribuido localmente (`vendor/`)

| Componente | Versión | Licencia | Titular | Texto |
| --- | --- | --- | --- | --- |
| Bootstrap (solo CSS) | 5.3.9 | MIT | The Bootstrap Authors | [LICENSE](vendor/bootstrap/5.3.9/LICENSE) |
| GSAP Core y ScrollTrigger | 3.15.0 | Standard "No Charge" GSAP License (no es MIT) | GreenSock | [LICENSE.md](vendor/gsap/3.15.0/LICENSE.md) |
| Leaflet | 1.9.4 | BSD-2-Clause | Volodymyr Agafonkin, CloudMade | [LICENSE](vendor/leaflet/1.9.4/LICENSE) |
| Leaflet.markercluster | 1.5.3 | MIT | David Leaver | [LICENSE.txt](vendor/leaflet-markercluster/1.5.3/LICENSE.txt) |
| Workbox (incluye idb, ISC) | 7.4.1 | MIT | Google LLC | [LICENSE](vendor/workbox/7.4.1/LICENSE) |
| canvas-confetti | 1.9.4 | ISC | Kiril Vatev | [LICENSE](vendor/canvas-confetti/1.9.4/LICENSE) |
| Poppins (Fontsource) | 5.3.0 | SIL OFL 1.1 | The Poppins Project Authors | [LICENSE](vendor/poppins/5.3.0/LICENSE) |
| League Spartan (Fontsource) | 5.3.0 | SIL OFL 1.1 | The League Spartan Project Authors | [LICENSE](vendor/league-spartan/5.3.0/LICENSE) |

Notas:

- Las versiones de las fuentes son las del paquete de Fontsource, no las de la tipografía.
- Los módulos de Workbox 7.4.1 de npm llevan marcas internas `7.4.0`.
- El módulo de expiración de Workbox incluye `idb` (ISC, copyright 2016 Jake Archibald).
- Las páginas cargan una selección de Bootstrap 5.3.9 (Copyright 2011-2026 The Bootstrap Authors,
  MIT) en `bootstrap-subset.css` y `utilities.css`, dentro de `assets/css/core/`. El CSS completo
  se queda en el repositorio como referencia del verificador y no se publica.

## Recursos derivados

La lista `derived` de `vendor/vendor.json` está vacía. Los proyectos hermanos RIBBI e IBMty
comparten parte de los iconos de `assets/icons/ui.svg`. Las ilustraciones de
`assets/icons/illustrations.svg` combinan dibujos originales de IBMty con adaptaciones de
RIBBI para los títulos, las pestañas de propósito y los avisos de la aplicación.

## Servicios remotos (no disponibles sin conexión)

Estado de cada servicio en [config.js](assets/js/core/config.js) y en el
[estado del proyecto](docs/status.md). Los formularios usan Formspree; GA4 requiere
consentimiento y OneSignal requiere activar los avisos en cada navegador o app instalada.
Cada integración depende de su configuración. Esta revisión no vuelve a validar los términos
externos ni confirma la entrega de los proveedores.

| Servicio | Términos |
| --- | --- |
| OneSignal Web SDK v16 | [Modified MIT License](https://github.com/OneSignal/OneSignal-Website-SDK/blob/main/LICENSE): liga el uso a los servicios de OneSignal; no es MIT estándar |
| Teselas de OpenStreetMap | Datos © colaboradores de OpenStreetMap, [ODbL](https://www.openstreetmap.org/copyright); [política de uso de teselas](https://operations.osmfoundation.org/policies/tiles/). Solo se guardan en caché las teselas vistas |
| Google Maps (iframe de ubicación) | Términos del servicio |
| YouTube (Data API y youtube-nocookie.com) | Términos del servicio |
| Google Analytics 4 | Términos del servicio; solo con consentimiento |
| Formspree | Términos del servicio |

## Contenido editorial

Estas licencias cubren solo los componentes listados, no las fotos, textos, videos ni logos del
sitio, cuyos derechos pertenecen a sus titulares.
