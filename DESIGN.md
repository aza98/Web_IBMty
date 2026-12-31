---
name: Iglesia Bautista de Monterrey
description: Una iglesia que piensa en ti (a church that thinks of you). Welcoming church site and installable app for members and visitors.
colors:
  brand-cyan: "#00c0f6"
  brand-cyan-strong: "#006887"
  brand-cyan-tint: "#e8f8ff"
  brand-cyan-tint-strong: "#c6edfb"
  on-brand: "#ffffff"
  paper: "#ffffff"
  stone-surface: "#f0f4f6"
  stone-surface-deep: "#e4ebee"
  ink: "#182127"
  text: "#2f3b43"
  text-secondary: "#3c4b55"
  text-muted: "#53646e"
  hairline: "#d2dde2"
  band: "#182127"
  band-deep: "#10171b"
  on-band: "#ffffff"
  on-band-muted: "#bbc7ce"
  sand: "#81531c"
  sand-surface: "#fff7e9"
  success-strong: "#136944"
  danger: "#b82838"
typography:
  display:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.8125rem + 1.6vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.022em"
  display-compact:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.75rem + 1.35vw, 2.625rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.022em"
  numeral:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 2.375rem + 1.75vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.022em"
    fontFeature: "tnum"
  headline:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 1.4375rem + 1.25vw, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.012em"
  headline-compact:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.375rem + 0.9vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.012em"
  title:
    fontFamily: "League Spartan, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.25rem + 0.5vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.012em"
  lead:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  label-compact:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.3
  label-small:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.45
rounded:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  pill: "999px"
  circle: "50%"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "1rem"
  "4": "1.5rem"
  "5": "2.5rem"
  "6": "4rem"
  section: "clamp(3.5rem, 6vw + 1.5rem, 7rem)"
---

# Design — Iglesia Bautista de Monterrey

The frontmatter keeps the light-theme reference values.
Executable values for both themes live in [tokens.css](assets/css/core/tokens.css). Audience:
[PRODUCT.md](PRODUCT.md). Review criteria and sizes: [design review](docs/design-review.md).

## Identity

- «The line of the year»: answer what comes next before presenting the institution. The
  logo's diamond connects months, steps and markers; keep it as the shared motif,
  without arbitrary ornaments.
- League Spartan for headings and numbers; Poppins for reading and controls. Photos and
  posters provide content; never invent testimonials or figures.
- White, mist gray and graphite frame the IBMty cyan. Use pale cyan for selection and
  the album sheet. Sand accents distinguish verse references, dates and small details.
- Use white on IBMty cyan for filled controls, progress numbers and checks. This brand
  pairing has a contrast ratio of 2.13:1, below AA for text. When the device requests
  more contrast, `--color-action` uses deep cyan with white (6.31:1). Keep logos and
  decorative cyan unchanged. Use the theme's strong cyan for links and focus.
- Service marks retain their own colors in both themes. The YouTube play mark stays
  red on a white channel button. Use WhatsApp green for the shortcut and the dedicated
  contact action, with a white glyph and a dark label where present. Use Facebook blue
  and monochrome Instagram controls in carousels.
- Two token layers in tokens.css: primitives (`--stone-*`, `--cyan-*`, `--sand-*`, `--clay-*`…), equal in
  both themes, and `--color-*` roles assigned per theme. Pages use roles; primitives only
  where a color must not follow the theme (theme previews, Leaflet popups, photos and
  the faces in the choir). Illustration paint roles live in `illustrations.css`.
- Use graphite for the dark theme. Raise surfaces in lightness and keep dark sections
  and the footer a step deeper than the canvas.
- Dark bands (`--gradient-band`, `--color-on-band*`, `--color-band-raised`,
  `--color-band-line`) in broadcast, visit, decision, thanks and footer. Inside them focus uses
  bright cyan (`--color-focus`). Band classes re-map the roles in `base.css`, so a component
  inside a band needs no override of its own.
- Home carries the largest title (3.5rem maximum). Use the display scale for interior
  pages and its compact variant for Settings, Privacy and Offline. Section titles cap
  at 2.125rem. Use the compact section scale for steps and the heading scale for cards.
- Pair each heading size with its unitless leading and tracking in `tokens.css`. Allow
  wrapping and give enlarged headings a full line when illustrations compete for space.
  Use weight 700 for the main hierarchy and 600 for supporting emphasis and verse text.
- Keep reading copy at 1rem with 1.6 leading and bound long passages to `--reading-max`.
  Reserve the compact and small sizes for controls, metadata and supporting notes.
- Pill controls, rounded images, generous rhythm and bounded text. Mobile first: primary
  actions sit at the bottom of each section, card, form or modal for thumb reach.
  Offline puts Retry immediately after the recovery text, before saved destinations, in
  both keyboard and visual order. The offline and reconnected messages share a polite
  live region and the same grid space so the button stays still when connectivity changes.
  The five saved links form one navigation group beside the message on wide screens.
- Use the same `--gutter` for the container, navigation, notices and panel. At the
  default font size it grows from 16 to 24 px between 512 and 768 px, capped at 5vw.
  Use `--chrome-limit` for the space below the floating header, including safe areas.
  The installed app reserves `--tabbar-reserve` at the end of the last sheet.
- Keep labels and supporting text close (4–8 px). Leave 12–16 px between actions
  and supporting content, and `--group-space` (20–24 px) between related groups.
  Use `--column-gap` (32–48 px) for split layouts that pair text and media.
- Use `--section-space` (32–44 px per edge) for the main sheets and between guided
  steps. Use `--section-compact` (24–32 px) for Settings, Privacy and the top of the
  footer. Count visible space after overlap. Keep the footer grid and bottom row
  1rem apart. The footer looks the same on every page.
- Floating shortcuts use `--fab-size` (48 px) and the offsets that clear them. The
  1–3 px radii of small diamonds are shape details outside the spacing scale.
- Control borders (fields, switch, radios, carousel arrows, giving backgrounds) use
  `--color-control-border` (3:1 on each surface); `--color-border` is for separators.
- Pages with a hero (Settings included) stack content as sheets (`data-sheets` +
  `.sheet--*`); never cut the hero gradient abruptly. A sheet tucks under the section above by
  the corner radius. The preceding section includes the same `--sheet-overlap` in its
  bottom padding. Keep that overlap between the last sheet and the browser footer
  so the section background fills the corners.
- Shared pieces, one place each: `.page-hero` (`--art` for the side illustration,
  `--compact` for inline art on small task pages, `sheets.css`). When a compact header has
  16rem or less of usable width, its decorative illustration yields to the title.
  `.title-display` caps the display size at 16vw to keep long words together at larger
  text sizes. `.title-lg`, `.verse`, `.step-node` (`layout.css`; a page
  lights a node with `--node-ink/-fill/-line`); `.slide-card` for event and ministry slides
  (`carousel.css`; the event ticket and month line are in `home.css`); `.settings-switch`
  and `.segmented` for the gear panel and Settings (`controls.css`).
- Theme via `data-bs-theme`; installed mode via `data-display`. Never replace them with older
  selectors.

## Screens

| Screen | Main pattern | Specific CSS / JS |
| --- | --- | --- |
| [Inicio](index.html) | Photo hero with Sunday service times and directions, cantata photo download (seasonal), month line, events (`assets/data/events.json`), broadcast and Bible resources | `assets/css/pages/home.css`, `assets/js/pages/home.js` |
| [Nosotros](pages/about.html) | Centered introduction with the page index, purpose tabs, visit, history, the missionary stage (map + one card, JSON), ministries and contact | `assets/css/pages/about.css`, `assets/js/pages/about.js` |
| [Salvación](pages/salvation.html) | A question with the gift illustration and a direct answer, five illustrated steps, decision and prayer modal | `assets/css/pages/salvation.css`, `assets/js/pages/salvation.js` |
| [Donativos](pages/donate.html) | Choose a fund, copy details and prepare a transfer | `assets/css/pages/donate.css`, `assets/js/components/copy.js` |
| [Privacidad](pages/privacy.html) | The breadcrumb, date and four shortcuts lead into four summary facts and an ARCO contact block. The full notice groups twelve native disclosures. From 62em, section titles sit beside the reading column. | `assets/css/pages/privacy.css`, `assets/js/components/disclosure.js` |
| [Ajustes](app/settings.html) | Compact illustrated header and four groups on a stone sheet. The page keeps the selected theme and language checks visible at all widths. The privacy group reduces to a single notice link when analytics is unconfigured. From 48em, preferences and privacy occupy the left column, app status and links the right. Below 48em they stack in that order. The installed app opens this page from the last tab. Its links group contains only RIBBI and El Saucillo. | `assets/css/pages/settings.css`, `assets/js/pages/settings.js` |
| [Splash](app/splash.html) / [Offline](app/offline.html) | Entry / recovery. Splash uses the saved language and follows the theme (light: hero surface; dark: night band). Installed mode uses the same solid `--splash-start` on `html.splash-page`, `body`, `.splash` and the status bar so native safe-area fills cannot meet a different gradient color. In browser mode, the gradient is painted on `.splash` (`position: fixed; inset: 0`), including the safe areas; content keeps safe-area padding. `body` holds the end color as a canvas fallback. Avoid fixed-attachment body backgrounds, which iOS can clip before the bottom safe area. No «Entrar» link: the redirect (script plus meta refresh) is the only way in | Matching CSS and JS in `assets/*/pages/` |

Exact spacing, duration and size values live in the files; this document keeps intent and
contracts.

## Components and behavior

| Component | Contract to keep |
| --- | --- |
| Navigation | Cap the browser bar at `--nav-max` and align the settings panel with its outer edge. Center the symbol between the gear and menu button in a three-cell grid. Keep both controls stationary when opening the menu by setting the closed bar's vertical padding to (nav height − 44 px) / 2. Use 48 px minimum rows with an 8 px gap and let the links scroll in short viewports. At 768 px and above, show the horizontal logo for the active theme and an inline row of icons when the pill has 40rem of usable width. Reveal destination labels on hover or keyboard focus. Keep the labels visible in the expanded compact menu. The menu swaps its icon, accessible name and `aria-expanded` together. Without scripts keep the footer page list reachable through the menu link and omit the gear. In installed mode replace the header with a bottom tab bar inset by the bottom safe area minus one chrome gap, with an 8 px minimum. Use touch-action manipulation to suppress double-tap zoom and preserve pinch zoom. Tint the active destination and keep installed tab labels visible. Keep the shared `--shadow-chrome` and elevated dark fill on bars and gear panel, plus the `--color-focus` ring on links and controls. Every HTML copy is compared by `tools/verify.mjs`. |
| Footer | Use the horizontal logo with white lettering on the dark footer band in both themes. Cap its width at 11.5rem and center it above the tagline and four page links on phones. Use two columns below 22rem and one below 18rem. Follow with contact, partner links, privacy, copyright and the heart line. From 40rem pair the brand with navigation and contact with partners. From 60rem use horizontal links, keeping the group headings available to screen readers. The rule above the closing row spans the content column. Highlight the current page and hover with `--color-band-raised`. The installed app uses the tab bar instead. |
| Buttons | `.btn-app` and primary/outline/light variants (the outline turns light on bands through the re-mapped roles; light has no fill or border and is for the broadcast band); `.btn-app--block` is full width on phones and natural from 576 px. Below 360 px the label is compact (`--text-compact`, 1 rem side padding) so labels stay on one line from 320 px; use `overflow-wrap: anywhere` to keep enlarged labels inside their controls. IBMty primary controls keep white labels and icons on cyan, including the darker hover state. Two actions use `.btn-row`: they share the row while every label fits on one line (`flex-basis: max-content`), otherwise each takes its own full-width row; natural width from 576 px. Salvation's decision action spans the node column on phones. Preserve visible focus and readable labels in both languages. Use one filled action per section and outline or light alternatives. Give both cookie choices equal weight. Social links use round `.btn-app--icon` controls. Keep at least 44 × 44 px for each action and 6–8 px between adjacent independent targets. `.icon-btn` is the round 44 px button without a fill (navbar gear, panel close, prompt close); its component class adds only position, size of the glyph or tone. Information (times, values, statuses, notes) never takes a button's pill-and-border shape. |
| Configuration | `data-config`/`data-config-as` resolve values; an empty value hides its link (and its list item) so people never meet a control that cannot work; without JS nothing can fill or enable these, so one rule in `base.css` (`html:not([data-display])`) hides the dead controls: unset links, forms, contact shortcuts, copy buttons, carousels, the missionary stage and the countdown digits. A `<noscript>` note, the footer or the text itself takes their place, and directions carry their public address in the HTML. Links with `data-config-draft` rebuild their message in the active language when it changes. Every control hidden by configuration has a `data-config-pending` note (`.config-pending`, in `buttons.css`) naming the alternative. An unavailable form inside About's contact section omits the «Ver opciones de contacto» link to itself |
| Carousels | A native scroll-snap row (`.carousel-track` of `.carousel-slide`) that swipes without a script. Its cards come from the JSON, so without JavaScript a note replaces it. It shows the next card at the window edge except for wide ministry views, and its side padding lets the first and last card reach the centre (cards are sized from the carousel with `cqi`). `carousel.js` adds the active card (`.is-active`), the counter, slide labels and month line; the arrows loop from the last card to the first, while swiping stops at the ends; each card ends in `.slide-card__actions` (`IBMty.shareActions`): a wrapping row with «Compartir» first, short destination or download labels and icon-only social links. Show the ministry audience in the picker when available. Keep only the Share glyph and its accessible name below 36rem of viewport width, on tracks up to 15rem wide and in rows of three or more actions below 26rem of track width. Each action references the card heading for context. Append the localized room and time from ministry cards to their shared invitation. Share the invitation and a link carrying the card ID and language. Keep the original Spanish event poster or ministry flyer in both languages, falling back to the leader photo for ministries without flyers. Keep the complete artwork inside the intersection of centered square and 2:1 crops. Localize the preview heading, description and alt text. Follow Share with 44 px round outline links to profiles from the JSON `links`. Indicators follow the nearest card during scrolling, batched by animation frame. Both events and ministries center previous / count / next controls below the cards at every width; home also keeps months as pagination. Mobile and installed mode show a swipe hint with a card and horizontal arrows that hides on interaction and returns after 12 seconds of inactivity, reserving its space; ministries show the position («3 de 9», `data-carousel-count`). Their slides are rendered from JSON before `carousel.js` starts (`prepare()`) |
| Tabs | Only the underline slides. Replace the active panel in place. Use arrows, Home, End or a horizontal swipe. Without JS, read the labeled panels in sequence. |
| Map | Only About uses it, as the map half of the missionary stage (`components/map.js`). The HTML list (rendered from `missionaries.json`) feeds the markers in list order; the page owns the selection (`data-map-ready` before the page starts; `map:focus` in; `map:select`, `map:unavailable` out). The stage opens at its final size and Leaflet loads when it is half a screen away, so the cards respond before the map does. An ink ring follows the selected marker or its numbered cluster as zoom changes. The isolated active diamond grows. A dotted cyan arc runs from the Monterrey origin (ink diamond with a permanent «Monterrey» pill), longitudes kept within half a world of it so Sydney is reached across the Pacific, and each route fits a single world centered on Monterrey. The minimum zoom accounts for both dimensions on resize. No popups and no chips: the card is the detail. Phones never drag the map with one finger (scrolling stays free); pinch, zoom pill and markers still work. Enter and Space select a marker like a tap. Markers have a 44 px touch area around a 14 px diamond. Zoom is one horizontal pill (44 px targets with an 8 px gap) at the top right, clear of the floating buttons; attribution stays in a bottom corner clear of the destination, with a 44 px OpenStreetMap link and no Leaflet prefix. If Leaflet or the tiles never load, the page hides the map and returns the plain list without moving what the visitor is looking at. Viewed tiles are cached (same setting as RIBBI). The dark theme dims the tiles, never the markers |
| Forms | When disabled or missing an endpoint, replace inputs with an availability message and contact route before collecting data. Configured forms keep labels, validation, error focus, input after failure and duplicate-send protection. An error clears while the reader types, never on leaving the field: the send button would move from under the finger. The result scrolls into view, clear of the tab bar. Success only after HTTP acceptance. Updates defer while a form is edited or pending. |
| Copy | Copy numbers without spaces, confirm and keep a manual alternative. `data-copied` keeps the visual progress; displayed digits remain stable. Failed sharing exposes a selectable link inside the app and restores focus on dismissal. |
| Giving | Native radios and `:has` for selection; grouped digits with an accessible number; no payment processing. The step number sits beside the title and moves above it at 15rem or less of available width. The note spans the row on phones and aligns with the title from 768 px. Copying the CLABE is the step's primary action (full width on phones); account number and holder copies are compact outline buttons. At 14rem to under 32rem of available width show only their icons beside the values and keep the labels accessible. Every copy button names what it copies («Copiar CLABE»); the noun hides while it says «Copiado». Cap the fund group at 36rem, the width of the account block. Stack the two choices on narrow screens. A cyan tint and a check mark the active fund. Change the check and tint in place. Changing funds clears copy states and pending feedback. Only copied account details advance the line. Show a failed copy beside its button. Step 3 pairs the memo or reference field with a pen that moves briefly over the completed signature. Keep the label and explanation visible throughout, and show the complete drawing without motion |
| Privacy | Topic links sit to the right of the title from 62em. Summary facts use two columns from 48em. Each native `details[data-disclosure]` has a text action and a reading width of `--reading-max` for its answer. Open summaries stay in view on tall screens. Fragments open the matching panel, print opens every panel, and JavaScript adds Expand/Collapse all. |
| Prayer modal | A native `<dialog>` opened with `showModal()` (without JS the decision link goes to About's contact section): a bottom sheet on phones, centered from 576 px; Escape, its buttons, the close and a click outside (`closedby="any"`, where supported) close it. The welcome illustration marks the transition after prayer. Five explanatory steps and an unnumbered decision; prayer/welcome stages, focus and close. Welcome explicitly labels follow-up optional and offers Finish before any form. While follow-up is expanded, the contact action becomes primary and Finish uses an outline. Give privacy its own link below the tappable consent label. Configured follow-up requires consent and at least one contact, inside a disclosure («Quiero que me contacten») that starts closed each time. Use compact stage illustrations, update the dialog name and focus the active heading on each transition. The body starts below the close button, so the button never covers content. The decision node carries a heart, never a number |
| Cookie, install and notification prompts | Show one floating invitation at a time with the navigation chrome fill, a 44 px illustration beside the heading and full-width copy below. Follow phone gutters and cap the width at 22rem from 480 px. Use the bottom left for consent and installation, the bell side for notifications. Keep floating shortcuts out of the way. Stack actions and omit artwork when text needs the space. The two cookie choices share the same size, outline and weight. Keep the privacy link on floating consent requests. In installed mode reserve 16 px for two decorative layers under the cookie card. Only the front card has controls. Use a primary action for installation or alerts and a visible «Ahora no» for alerts. |
| Notices and settings | Review `components/notices.js` and `settings-panel.js` before changing opening, focus, installation or actions. Appearance (Claro · Oscuro · Auto) and language mount the same way in the gear panel and in `[data-appearance]` / `[data-language]` of Settings, as segmented controls (`.segmented`, buttons with role radio, arrows move the choice and wrap; native radios lose Tab and the wrap in Safari): installed mode has no gear. The browser panel opens 12 px below the navbar on the gear side and stays on the current page. Align it with the navbar edges on phones and cap it at 22rem on desktop. Preview the three palettes with icons and names. Mark the selected theme and language with a check. Keep the full Settings page accessible from the installed tab bar. Escape, a tap outside or the close button dismiss it. Settings and Privacy show a pending cookie choice inline. After the visitor answers, the panel allows them to change their choice when analytics is configured. Their web install offer appears inside the installation guide or the Privacy gear panel respectively. Other pages retain the persistent install card and floating button. Notifications (`bindPush`) also live in the gear panel on the web. Both mounts consume the same `push-change` events, revalidated on opening and return from system settings. Activation/deactivation locks both controls; an unconfirmed subscription offers a keyboard-accessible retry. Only permission plus an active OneSignal subscription with ID and token turns the switch on. iPhone/iPad browser mode explains Home Screen installation. |
| Floating shortcuts | Use 48 px shortcuts above the safe area or tab bar. Align installation to the left with a cyan tint, icon-only below 576 px. Keep WhatsApp green with a white glyph on the right and the chrome «Avisos» pill beside it on the web. In the installed app place the icon-only bell above WhatsApp and behind other controls in the stacking order. Both require a configured service. Respect the installed WhatsApp preference. Offer the bell only in the confirmed off state when the visitor has not dismissed the invitation. «Ahora no» retires the bell while Settings keeps its switch. Open the invitation on request only. When offline, replace online shortcuts with a warm slashed Wi-Fi icon and «Sin conexión». Open the explanation above the button. Keep the recovery screen free of this shortcut. Keep shortcuts visible during scrolling, including at the footer. Yield to menus, forms, keyboard focus in content, notices and prompts. Omit shortcuts on Settings, Privacy, short screens and print. |
| Broadcast band | On phones the player precedes the schedule. At 62rem of available width, place the 16:9 player on the left and the schedule on the right. Cap video width at 28rem and the clock at 21rem. Without video, place the schedule beside the channel actions on wide screens. Keep Monterrey time visible. During the scheduled window show «Horario del servicio». Only confirmed broadcasts say «En vivo ahora». A stale live entry says «Transmisión por confirmar». Hide the clock during service hours or a confirmed stream. Show the recording label and fallback note with the player. Always offer the direct channel link. Label Subscribe and show the Share caption from 36rem below the primary channel action. Share uses the selected destination. |
| Home and journeys | «Ver en vivo» leads to the broadcast section. «Cómo llegar» opens the visit section in Nosotros. The `.services` block lists in-person service times in both places. The project verifier checks their parity. Keep the separate broadcast schedule in sync with the public configuration. A YouTube glyph with an accessible label marks the streamed service. Keep «Ver en vivo» as the single primary hero action, directions as a text link and the event calendar in its own section. Nosotros opens its index with a prominent «Horarios y ubicación» action followed by four section links. Donativos names the transfer steps and offers a contact route when WhatsApp is unavailable |

- Home uses one fluid section spacing from 2.25rem to 3rem through the final sheet
  before the footer. Keep the installed tab bar clearance independent.
- Home places the name and tagline over the photo on phones. A rounded sheet overlaps
  the photo with the Sunday schedule and actions. Keep the cantata below the first phone viewport. Its arrow links to `#horarios`.
  From 52rem a diagonal cyan edge separates the photo from the text. The hero fills
  most of the stable viewport height and leaves a strip of the following sheet visible. Keep the photo,
  headings, service times and actions stationary. The arrow points toward the schedule.
- Salvation fills the first phone viewport. The gift tilts, opens and reveals the heart and rays.
  On return, replay only the settling motion. Reduced motion shows the open gift immediately.
  Frame the gift with a halo, stars and clouds above the question. At 52rem place it to the right and omit the clouds. Group the reading and sharing actions below the message.
  Give the scroll link one downward cue and an expanding cyan ring. Keep the arrow visible,
  the target still and the steps below the fold.
  Keep the numbered steps on a single reading axis. Place the illustration next to
  its title on phones and in a dedicated right column capped at 6.75rem on wide screens.
  Preserve Scripture verbatim, including punctuation. Append the version to each reference
  (RVR1960 in Spanish, KJV in English).
  Mark each step’s verse with a thin sand-colored rule and matching reference. Light the numbered node as the progress line reaches it.
  Giving keeps the phone beside the title, capped at 11rem, inside the 59rem column of the steps. Separate the bank transfer instruction from the payment disclaimer.
  Center the Giving thank-you message. Cap the hand illustration at 5rem and keep a single contact action above the footer.
  Giving groups the selected account and its holder across a dashed divider. Cap the block at 36rem and align buttons beside the data from 32rem of available width. Keep the full legal name visible. Copy only digits for account identifiers, preserving leading zeros, and letters, digits and spaces for the holder. Only the most recent copy shows confirmation. Keep progress until the fund changes.
- The Bible sheet uses one heading and one description for reading plans and notes.
  Group the YouVersion and Bible edition links together with the church statement
  below them. Keep a single column on phones. From 46rem use a left-aligned text
  column with equal-width actions beside a labeled 10rem YouVersion QR. Keep the code and its background still.
- Home events use a ticket with a full 16:9 poster, title, date, optional location
  and description. Upcoming tickets have an intact perforation, a clock and the
  active cyan tint. Ended events have a torn edge, a quieter tint and an angled
  check stamp. Keep the status readable and sharing available in both states. Stack the
  artwork on phones and move it beside the copy from 40rem of carousel width.
  The wide ticket and its month line share a 45rem maximum.
- Home's cantata sheet (`#fotos-cantata`) is seasonal: it sits under the hero while the
  memory is fresh. Its one action opens `links.cantataPhotos` (Google Drive); while that is
  empty only the pending note shows. The three prints sit on a curved musical
  staff between the mobile heading and download copy. From 48em the artwork sits
  beside the copy. Cap the prints at 17rem across sizes.
  The side prints fan out slightly and the notes lift. The middle print stays still.
- Fund selection works with CSS; copying and copy progress need JS. Never describe the whole
  transfer as JS-free.
- The installed tab bar distributes space by label width and stays centered up to 34rem.
  Below 18rem or 260 px of usable width, a native Menu disclosure shows one scrollable
  column. ResizeObserver measures the closed bar so expanding the menu keeps the page
  stationary. Reserve `--tabbar-reserve` (clearance plus 12 px) once on the last section, leaving 24 px above the bar. The installed
  theme color follows the page’s `--color-status-bar`.
- Theme and language radios use one tab stop
  and arrow-key selection in both mounts. Long labels and URLs wrap; prompts and notices
  scroll within the viewport. These safeguards still need device and zoom validation.
- About opens with a centered introduction without a photo. A two-line title starts beside
  its drawing and the pair stays centered. Its sheets use the same
  spacing as Home. Purpose, visit and history share a 58rem column. Keep the verse and missions action on the sheet
  itself. The contact directory copies the phone and email links of the footer, which
  keeps them all.
  Service times and directions are the single primary action. The four secondary
  links follow page order below the introduction. Purpose uses a dark sheet with small SVG icons.
  Each tab pairs a statement with three short actions or the four time horizons.
  On wide screens the statement and details sit side by side. Inactive panels are
  inert but reserve space to keep the next sheet still. Reduced motion skips transitions.
  Without JavaScript the three panels read in sequence. Stacked ministry photos use an 8:5 crop.
  From 40rem of carousel width, one centered card pairs a 6:5 portrait with the details.
  The group logo sits beside the name and the card is capped at 50rem. A native ministry picker follows the active slide and
  goes straight to the selected group. Its arrow keeps the inset of the field's text. It appears only for two or more slides. Meeting details
  precede the description.
  The visit section follows the purpose tabs. Its tinted Sunday schedule, address and
  directions precede the Google map. From 768 px the map sits beside them, capped at
  17rem high. Offline the address stays
  visible. When phone or email shortcuts are missing, About reuses the respective public
  links from the footer so installed users can reach the church too. Keep direct contact
  links together above the form on phones and beside it from 960 px. Email and phone
  share a row only when both fields have enough room. Without an endpoint, pair the
  availability message with the directory instead of displaying blank fields.
- About merges history and missions in one sheet («De Monterrey al mundo»): first the origin
  as its own block with the Bible study photo, 1988 and the years of service. From 768 px
  the photo sits left of the story. A native disclosure explains RIBBI and links to its site. The missionary
  stage follows, then the close (Marcos 16:15 and «Ofrendar para
  misiones», side by side from 768 px). The stage is one frame where the map and a single
  card share the selection, in departure order: map above the card on phones and beside it
  from 768 px. The portrait stays uncropped at 965×1080 next to the names. The card holds photo, destination, family,
  names, departure (sand) and years serving; its footer has the count («3 de 9», live), a
  line of diamonds marking the current family and the
  carousel arrows. Arrows, a horizontal swipe on the card, arrow keys inside it and a tap on
  a marker all choose; every card shares one grid cell, so changing never moves the page.
  Without the map (no Leaflet, feature off, tiles failing) the same list reads as a
  timeline of rows (two columns from 768 px). Cue the new location pin in the direction of travel.
  Keep portraits and names still. Reduced motion skips the cue and map transitions. Failed or empty JSON loads explain their state; Home failures offer
  Retry. Settings includes installation, offline limits and contact help without a forced tour.

## Icons, images and motion

- Navbar DOM order equals its visual order: gear → brand → menu on phones, brand → page links
  → gear on desktop. `components/navigation.js` moves the gear when the menu button changes
  visibility and preserves focus. Avoid positive tabindex. Escape returns focus to the
  trigger. Outside taps and focus leaving either menu dismiss it. With motion enabled,
  fade in the phone links with 4 px of travel. Give each action one icon gesture.
- Follow the shared `--chrome-start` and `--chrome-end` gutters. Leave `--chrome-gap`
  (12 px) between the installed bar and any message or shortcut. Keep messages below
  the browser navbar and scroll their contents on short screens.
- While a menu, the gear panel or a dialog is open, pause floating messages and shortcuts.
  Keep inline cookie choices in place. Show one floating message at a time. Sharing feedback
  takes priority. Defer updates during a focused prompt or an open notification invitation.
  Give informational messages a 44 px close control. Let update actions wrap into two rows.
- Reserve room for each visible shortcut row above the installed tab bar at the end of the page.
  On phones the Home and Salvation actions leave room on the right for installed shortcuts.
- Keep floating hit areas fixed during motion. A tap briefly moves the icon.
  Respect reduced motion and keep the offline explanation readable at 200% text size.
- The root reserves scrollbar space so full-bleed ornaments fit. The native dialog never locks
  page scroll; it contains overscroll instead.
- Lead section headings, actions, contact methods and status labels with one recognizable
  symbol. Keep visible text beside it. Icon-only controls such as Settings, close and
  carousel arrows need an accessible name. Preserve step numbers, the brand and scene art.
- The [local SVG sprite](assets/icons/ui.svg) shares RIBBI's 24-unit grid, rounded 1.75-unit
  strokes and a small filled detail. [icons.css](assets/css/core/icons.css) sets the 1.25em
  box. Inherit `currentColor` and use `--icon-node` for an optional accent. On cyan, use white. Reserve `--art-ink` for illustration details that need a dark stroke in both themes.
  Share uses a solid curved arrow. Keep its accessible name and a 44px minimum target
  when the caption is hidden on phones. Install shows a phone and Download a tray.
  Settings and Privacy use the topic and trailing chevron to indicate native disclosures.
  Keep explicit labels for consent, copying the CLABE and opening all topics.
  Reserve the red play badge for YouTube. Hearts, foliage and light use red, green
  and yellow accents respectively. Preserve the recognizable silhouette in every case.
  A pin means an address, directions means a route, a clock means a time and a calendar a date.
  Use `prayer` for Salvation, `giving` for Giving, `network` for RIBBI and `tree` for El Saucillo.
- Static markup uses `<svg class=icon aria-hidden=true><use href=assets/icons/ui.svg#home></use></svg>`
  with the page's relative path. Generated markup uses `IBMty.icon(name)`. The label belongs
  to the parent. The project verifier checks symbol references and offline inclusion.
- Use a single illustration beside a section title when it helps readers anticipate the
  subject. Keep the text heading and use small `ui.svg` icons for controls. Preserve the
  actual photos, posters, map and desktop Bible QR code. Splash displays the vertical lockup for the active theme and a localized, visually hidden heading.
  Embed the logo paths in the launch HTML so the first frame includes the name. Bring in the diamond first, then lift the name and expand the cyan outline.
  Start playback and the 1050 ms navigation timer together after the first frame. Skip both for reduced motion.
  Only Splash and Home opt into a cross-document fade, and only when motion is allowed.
  Keep navigation independent of transition support.
- [Scene artwork](assets/icons/illustrations.svg) follows RIBBI's rounded 3.2-unit line
  on a 96 × 80 grid. Use simple silhouettes, neutral shadows and open paper.
  Reserve brand cyan for recognizable details such as the badge on the yellow bell,
  the check on the calendar and the installation arrow. Use muted sky, sage and
  sunlight for broad areas.
  The [shared styles](assets/css/components/illustrations.css) set `currentColor` and
  `--art-*` on `.illustration` for the canvas and colored bands.
- Compose layers with relative `<use>` references inside a single SVG with matching
  `viewBox` and `data-art`. Exceptions to the standard grid are the cantata prints
  (340 × 224), the Monterrey panorama (520 × 150) and the compact prompts (64 × 64)
  generated by `IBMty.noticeArt(name)`. Keep all layers in the offline cache.
- Keep each floating prompt together as it opens. Its small illustration may move once.
  Inline consent keeps the small cookie icon.
- Hide decorative art from assistive technology and keep it unfocusable. The Salvation
  steps and prayer have `role="img"` and a translated accessible description on the
  whole scene. Avoid repeating individual layer names.
- Draw every illustration in its complete resting state. Keep functional controls separate
  from the illustrated switches in Settings. Offline reserves the signal and sun for changes
  in connectivity.
- Keep photo and poster proportions and loading fallbacks. Never copy personal data from the
  lists into docs or fixtures.
- Render complete pages. Keep the first viewport, anchor destinations, sheets, bank data,
  QR codes and controls in position. No looping cues or pointer parallax.
- On activation, move just one visible symbol. Let arrows indicate direction, gears turn
  and other icons compress and settle. Preserve stateful chevrons and selection checks.
  On a local jump, give priority to the destination. Use the existing check, chevron
  or switch thumb to confirm a choice. Keep the surrounding label still.
  On Giving, underline the updated fund label. Advance the track only on a successful
  account or CLABE copy. Keep the state change visible with reduced motion.
  Add hover feedback only on wide screens with a fine pointer that supports hover.
  A touch scroll should never count as a tap.
- Share one ScrollTrigger for accents below the fold. Keep headings, paragraphs,
  posters and portraits in place. Cue the detail when it enters the reading area.
  Stagger the service times on About and the broadcast digits in reading order.
  Shorten travel and stagger on touch and narrow screens. Skip details passed in a jump.
- Move the planning ticket as a unit and let its year settle. Trace the intact
  perforation toward the clock or press the stamp onto a past ticket. Wait for the
  whole stub to leave before replaying its gesture. Give a ministry logo one small turn.
  Wait for horizontal scrolling to finish before cueing a newly selected card.
  Keep the track, labels and controls in their resting positions.
- The browser footer spans the full width with rounded top corners and a flush bottom
  edge. Move it vertically as one sheet, following scroll in both directions. Keep its
  size and opacity constant. Its headings, links and icons have no individual animation.
  Hold it still on focus, in print and with reduced motion. Installed mode keeps the
  tab bar and omits the footer.
- Use [timing tokens](assets/css/core/tokens.css) for CSS feedback. Use `--dur-fast`
  for a fade, `--dur-base` for surfaces and direction changes and
  `--dur-slow` for a single illustration detail. Share the keyframes in
  [layout.css](assets/css/core/layout.css). Animate only transforms and opacity.
  Apply color state changes immediately. Native
  disclosures open at their final height. Carousels keep native touch scrolling and
  skip intermediate cards for distant destinations.
- [Motion](assets/js/components/animations.js) loads GSAP and ScrollTrigger when motion is allowed on
  pages with illustrations. Splash keeps its independent CSS launch cue. Each `data-art`
  identifies one gesture per page. Choose a detail related to the subject, such as the
  bookmark, the plane or the tip of the pen. Animate the SVG layers in place and end at
  the authored resting state. Keep the order of the layers and the gesture in sync.
- Start a gesture when 55% of the illustration is visible inside the reading area.
  Section accents use the same threshold capped at 40px. They share the limit of two
  simultaneous gestures with the illustrations. Drop waiting gestures that leave the
  area. Play each prompt and dialog illustration only once per page.
- When a section detail or page illustration travels 48px beyond either edge of the
  viewport, let it play again on return. Skip the first 50ms on repeat visits. Ignore
  returns within 1.6 seconds of its last start, even if the reader pauses there.
  Salvation uses a second ScrollTrigger. Follow the reading line and cue only the
  illustration of the current step, one at a time. The link to the steps starts with
  the first one even when several fit. Celebrate a completed prayer with a single pair
  of confetti arcs from the left and right viewport edges, behind the welcome content.
  Keep the welcome title, focus and actions
  available immediately. Skip the burst with reduced motion.
- Gate keyframes with `prefers-reduced-motion: no-preference`. Reduced motion sets the
  transition durations to zero. On a live preference change, revert the GSAP context
  without moving the reader. Keep the complete scene visible without the libraries.
- Colours that change with the theme live in [tokens.css](assets/css/core/tokens.css)
  (`--art-*`, `--settings-*`, `--splash-*` included). A component keeps a
  `[data-bs-theme="dark"]` rule only for what is not a colour: a stroke width, which preview
  tile is lit.

## Maintenance

When a component changes, update its contract here. Apply the
[design review](docs/design-review.md) matrix and record evidence in
[status](docs/status.md). This document is not an approved visual review.
