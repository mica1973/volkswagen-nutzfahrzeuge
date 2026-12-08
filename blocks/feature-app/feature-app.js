/**
 * feature-app — embedded application surfaces of the source (feature apps). The authored cells
 * carry the app's headings and copy; the app's controls are rendered here. Integrations are
 * not wired (stardust/dynamic-features.md): controls render in their settled zero state.
 * Variants:
 * - `quicksearch`: one cell [heading] — quick search for vehicles available at dealers.
 * - `trade-in`: rows [title, subtitle] [account title, benefit list, login label]
 *   [card title, text, duration] x2 — vehicle trade-in valuation.
 * - `conversions`: conversion search results (settled zero state). Rows, classified by content:
 *   intro [h1, copy]; tabs [label | label]; results head [h2, note, filter-toggle label];
 *   filter group
 *   [title | list of option labels]; result card [picture | badge (bold + text), vehicle base,
 *   h3, price, italic availability, spec list (bold label + value), bold partner status,
 *   company, CTA label]; more [label].
 * - `form` (`inline`: one-line field + button, source configuration loader): a form surface,
 *   submission not wired (stardust/dynamic-features.md row 8). One row per control, classified by
 *   content: [label | kind (| placeholder)] with kind input / textarea <max> / checkbox / button;
 *   [h3] fieldset title; [<em>step tab</em>]; [<strong>legend</strong>]; [note paragraph].
 * - `band`: dark band, one cell [heading, copy, button label (last paragraph)] — vehicle-based
 *   configuration entry (source feature app, integration not wired). Looks `advisor` (program
 *   e-vehicle advisor teaser: bold heading, white button) and `config` (program configurator
 *   teaser band): the program pages' 24-column band geometry.
 * - `solutions` (program custom-solutions teaser, random set per visit on the source):
 *   rows [h2, lead] then one card per row [picture | same card cell as `conversions` + company
 *   paragraph] then [more label]. Three cards from 1024px / two 560-1023 / one below (the source
 *   app's teaser grid); a bold first paragraph = the checked-vehicle bar.
 * - `visualizer` (program 360° visualizer, settled first frame): rows [stage picture | hint]
 *   [<strong>group label</strong> | list of option pictures (alt = option name)]… [model label |
 *   list of model names]. Options select (state only); rotation / colour switching not wired.
 * - `stock-search` (dealer used-car quick search, source GSL quicksearch on a dealer page): rows
 *   [heading] → the light title above the band; [heading, lead heading, result label, detail
 *   label] → the dark band: head, the settled filter fields (Modelle / Kraftstoff / Preis bis,
 *   integration not wired) and the two labels as pills (filled, outlined).
 * - `saved` (program saved-configurations tile, settled zero state): one row [h2 (light line),
 *   h2 (bold line), count paragraph (bold number + text), link paragraph | picture] — white tile with the
 *   picture in the right half from 960px, dark full-bleed tile with the picture as a dimmed cover below.
 * - `offers` (program dealer offers / stock app, settled empty state): rows [intro paragraph]
 *   [list of tab labels] [empty-state message] [all-offers label]; `plain` = no intro and no tabs
 *   (full-bleed). Tabs select (state only); the offer search is not wired.
 * - `trims` (program trim-line overview, source model overview app): rows [compare link] then one
 *   card per trim [picture | h3, price label + bold price (+ sup ref) paragraphs, feature list,
 *   equipment CTA label]; horizontal card slider with prev / next arrows. Equipment layer not wired.
 * @ew-exempt form kind cells (input / textarea / checkbox / button) and placeholder cells: control
 *   configuration, rendered as the control type and the placeholder attribute.
 * @ew-exempt app controls (filter, field, option, tab and button labels): integration UI of a
 *   live feature app, not authored body text.
 * @ew-exempt visualizer selected-option name and model select options: app state rendered from the
 *   authored option alts and model list.
 * Decode tier: template-slotted.
 */

const ICON = {
  search: '<svg width="48" height="48" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m22.47 21.53-5.9-5.9A8.3 8.3 0 0 0 18.67 10 8.67 8.67 0 1 0 10 18.67a8.3 8.3 0 0 0 5.63-2.1l5.9 5.9zM2.67 10A7.33 7.33 0 1 1 10 17.33 7.34 7.34 0 0 1 2.67 10"/></svg>',
  add: '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M11 5.3H6.7V1H5.3v4.3H1v1.4h4.3V11h1.4V6.7H11z"/></svg>',
  chevron: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 18.999c-.45 0-.873-.178-1.189-.5L1.025 8.502l.95-.93 9.785 9.996a.34.34 0 0 0 .48-.001l9.784-9.995.951.93-9.785 9.996c-.317.324-.74.501-1.19.501"/></svg>',
  locate: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M23 11.45h-2a9 9 0 0 0-8.3-8.31v-2h-1.37v2A9 9 0 0 0 3 11.45H1v1.33h2a9 9 0 0 0 8.3 8.3v2h1.34v-2a9 9 0 0 0 8.3-8.3h2zm-10.33 8.3v-2.64h-1.34v2.64a7.69 7.69 0 0 1-7-7H7v-1.3H4.36a7.69 7.69 0 0 1 7-7v2.66h1.34V4.47a7.69 7.69 0 0 1 7 7H17v1.33h2.64a7.69 7.69 0 0 1-6.97 6.95"/></svg>',
  checkbox: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M20 3.33H4c-.37 0-.67.3-.67.67v16c0 .37.3.67.67.67h16c.37 0 .67-.3.67-.67V4c0-.37-.3-.67-.67-.67M4 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" clip-rule="evenodd"/></svg>',
  info: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.67 11.999c0-4.841-3.339-8.67-8.67-8.669S3.33 7.159 3.33 12s3.339 8.67 8.67 8.67 8.67-3.83 8.67-8.671m-7.767 3.669H16v1.33H7.997v-1.33h3.576v-4.33h-2.07v-1.33h3.4zM12 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2m10 5.999c0 5.523-3.882 10-10 10.001S2 17.523 2 12 5.882 2 12 2s10 4.476 10 9.999"/></svg>',
  arrow: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m15.99 5.377-.887.99a81 81 0 0 1 4.782 4.635H1.991v1.33h17.877a88 88 0 0 1-4.764 4.583l.886.99c.06-.054 6-5.386 6-6.239 0-.876-5.94-6.235-6-6.289"/></svg>',
};

/* program feature apps (custom solutions teaser, 360° visualizer): source glyphs */
const PICON = {
  ok: '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M5.424 5.852 7.745 3.53l.941.941-3.262 3.262-2.056-2.055.941-.941zM11 2.044v4.534a3.64 3.64 0 0 1-1.387 2.867L6.607 11.79a.98.98 0 0 1-1.214 0L2.387 9.445A3.64 3.64 0 0 1 1 6.578V2.044a1.01 1.01 0 0 1 1-1.022A8.1 8.1 0 0 0 5.4.276L6 0l.6.276a8.1 8.1 0 0 0 3.4.746 1.01 1.01 0 0 1 1 1.022m-1.33.3a9.4 9.4 0 0 1-3.625-.861L6 1.464l-.045.021a9.4 9.4 0 0 1-3.625.861v4.232A2.32 2.32 0 0 0 3.206 8.4L6 10.577 8.794 8.4a2.32 2.32 0 0 0 .876-1.822z"/></svg>',
  pill: '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M10.67 6c0-2.632-1.786-4.67-4.67-4.67S1.33 3.37 1.33 6.001 3.116 10.671 6 10.67c2.884 0 4.67-2.038 4.67-4.67M6.665 9h-1.33V6h1.33zM6 3a.8.8 0 1 1 0 1.6A.8.8 0 0 1 6 3m6 3c0 3.314-2.33 6-6 6S0 9.315 0 6.001 2.33.001 6 0c3.67 0 6 2.686 6 6"/></svg>',
  base: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M3.334 5.668c-1.251 0-2.208 1.084-2.298 2.26-.152 1.977-.25 6.008-.277 6.745-.031.866.302 1.937 1.348 2.182.274.064.544.104.761.13a2.415 2.415 0 0 0 4.762.007c3 .031 5.8.028 8.739-.001a2.415 2.415 0 0 0 4.766-.025l.905-.198.018-.005c.827-.232 1.348-1.049 1.274-1.89-.13-1.739-.542-3.653-2.291-4.744-.47-.293-.974-.52-1.429-.84-1.035-.943-2.067-1.89-3.109-2.826-.636-.571-1.383-.795-2.314-.795zm17.64 9.971.739-.161a.47.47 0 0 0 .294-.49l-.001-.011c-.113-1.508-.428-2.72-1.336-3.479H2.19c-.052 1.457-.087 2.804-.102 3.223-.009.238.011.766.322.839.21.049.425.082.606.103a2.415 2.415 0 0 1 4.466-.003c3.106.034 5.993.03 9.036-.001a2.415 2.415 0 0 1 4.456-.02M2.242 10.17H12.33L11.989 7H3.334c-.448 0-.878.375-.974 1.05a70 70 0 0 0-.117 2.12ZM13.326 7l.34 3.17h4.935c-.995-.907-1.986-1.817-2.987-2.716-.334-.3-.735-.455-1.426-.455h-.862Zm-9.162 9.584a1.085 1.085 0 1 1 2.169 0 1.085 1.085 0 0 1-2.17 0Zm14.585-1.085a1.085 1.085 0 1 0-.001 2.17 1.085 1.085 0 0 0 0-2.17Z" fill-rule="evenodd" clip-rule="evenodd"/></svg>',
  partner: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 7.9c-.7 0-1.3.6-1.3 1.3s.6 1.3 1.3 1.3 1.3-.6 1.3-1.3-.6-1.3-1.3-1.3m0-1.3c1.5 0 2.7 1.2 2.7 2.7S13.5 12 12 12s-2.7-1.2-2.7-2.7 1.2-2.7 2.7-2.7m0-4.7c-4.4 0-7.3 3-7.3 7.5 0 2.8 2.2 6.8 6.5 11.9l.3.4.3.4c.1.1.1.1.2 0h.1l.3-.4c4.6-5.3 6.9-9.5 6.9-12.3 0-4.6-2.9-7.5-7.3-7.5m0-1.3c5.2 0 8.7 3.6 8.7 8.8 0 3.3-2.5 7.8-7.5 13.6 0 .1-.1.1-.1.1-.6.5-1.5.5-2 0L11 23l-.3-.4c-5-5.6-7.4-10-7.4-13.2C3.3 4.1 6.8.6 12 .6"/></svg>',
  ring: '<svg viewBox="0 0 720 40" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M220 36 Q 20 33 2 20 Q 20 6 360 4 Q 700 6 718 20 Q 700 33 500 36"/><path d="M228 31 l-9 5 9 5"/><path d="M492 31 l9 5 -9 5"/></svg>',
  close: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m21.474 3.467-.942-.941L12 11.059 3.466 2.526l-.94.941L11.059 12l-8.533 8.532.94.942L12 12.941l8.532 8.533.942-.942L12.941 12z"/></svg>',
  interior: '<svg width="24" height="24" viewBox="10 10 24 24" aria-hidden="true" fill="currentColor"><path d="M12.8918 24.061C12.5124 24.2838 11.6301 24.8951 11.6301 25.77C11.6307 27.4994 15.5036 29.2876 21.9836 29.2876C22.2949 29.2876 22.5994 29.2802 22.9026 29.2719C22.565 28.9366 22.1257 28.5066 21.5403 27.9448L22.4612 26.9858C25.0062 29.4258 25.0129 29.518 25.0354 29.8198C25.054 30.1047 25.062 30.2338 22.8987 33.0014L21.8508 32.1831C22.3887 31.4952 22.7741 30.9878 23.0637 30.5991C22.7086 30.6104 22.3485 30.6177 21.9827 30.6177C14.9955 30.6176 10.3005 28.6691 10.3 25.77C10.3 24.2076 11.6422 23.2525 12.219 22.9145L12.8918 24.061ZM31.6272 22.9077C31.7098 22.9435 33.6106 23.8109 33.6106 25.7788C33.6103 27.7885 30.8985 29.6265 27.0149 30.2466L26.8059 28.9341C30.1874 28.3931 32.2801 26.8755 32.2805 25.7788C32.2805 24.6829 31.1347 24.1448 31.0842 24.1216L31.6272 22.9077ZM30.261 11.6665C29.9679 16.0485 29.2074 18.9897 28.4143 21.0063C27.6258 23.0112 26.7882 24.1199 26.4729 24.6665L26.2815 24.9985H17.0491L16.9016 24.5346L16.0657 21.895C15.8054 21.0729 16.2316 20.0121 17.2766 19.8823C18.515 19.7288 19.7206 19.9943 20.7629 20.1665C21.6767 20.3174 22.5132 20.4095 23.3586 20.2427V19.9546C23.3586 19.4738 23.5666 19.0072 23.7756 18.6128C23.9807 18.2259 24.2877 17.7366 24.5315 17.3081C25.0569 16.3847 25.5295 15.3538 25.5295 14.1196C25.5295 13.6463 25.5108 13.1695 25.4875 12.7632C25.433 11.8065 26.184 10.9575 27.1741 10.9575H30.3079L30.261 11.6665ZM27.1741 12.2876C26.9801 12.2876 26.8021 12.4617 26.8147 12.687C26.8388 13.1096 26.8596 13.6133 26.8596 14.1196C26.8596 15.7046 26.2466 16.9814 25.6868 17.9653C25.388 18.4904 25.1523 18.8549 24.9504 19.2358C24.7527 19.6091 24.6887 19.8251 24.6887 19.9546V21.2466L24.2239 21.393C22.8969 21.8116 21.6551 21.6622 20.5461 21.479C19.3986 21.2894 18.4377 21.079 17.4407 21.2026C17.4003 21.2076 17.3718 21.2245 17.3479 21.268C17.3196 21.3196 17.3055 21.4028 17.3342 21.4936L18.0227 23.6684H25.5276C25.9386 23.0173 26.5502 22.1102 27.176 20.519C27.8702 18.7539 28.5651 16.1588 28.8811 12.2876H27.1741Z"/></svg>',
  zoomIn: '<svg width="5" height="5" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M5.25 0C8.46176 -0.000201288 10.5 2.35051 10.5 5.25C10.5 6.47643 10.1336 7.60338 9.46973 8.49707L12 11.0303L11.5303 11.501L11.0596 11.9707L8.53809 9.44629C7.67682 10.1076 6.56151 10.4999 5.25 10.5C2.03835 10.5002 0.000149098 8.15033 0 5.25098C0 2.35148 2.03824 0.000201741 5.25 0ZM5.25 1.33008C2.82481 1.33023 1.33008 3.03288 1.33008 5.25098C1.33026 7.46888 2.82496 9.17007 5.25 9.16992C7.67519 9.16977 9.16992 7.46809 9.16992 5.25C9.16988 3.03195 7.67516 1.32993 5.25 1.33008ZM5.89941 4.58008H7.66504V5.91016H5.89941V7.67578H4.56934V5.91016H2.83496V4.58008H4.56934V2.8457H5.89941V4.58008Z"/></svg>',
  zoomOut: '<svg width="5" height="5" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M5.25 6.10352e-05C8.46176 -0.000140253 10.5 2.35057 10.5 5.25006C10.5 6.47649 10.1336 7.60344 9.46973 8.49713L12 11.0303L11.5303 11.501L11.0596 11.9708L8.53809 9.44635C7.67684 10.1075 6.56143 10.5 5.25 10.5001C2.03849 10.5001 0.000149094 8.15031 0 5.25104C0 2.35162 2.03838 0.000381913 5.25 6.10352e-05ZM5.25 1.33014C2.82495 1.33041 1.33008 3.03302 1.33008 5.25104C1.33026 7.46886 2.8251 9.17002 5.25 9.16998C7.67519 9.16983 9.16992 7.46816 9.16992 5.25006C9.16988 3.03201 7.67516 1.32999 5.25 1.33014ZM7.66504 5.92584H2.83496V4.59576H7.66504V5.92584Z"/></svg>',
  rotL: '<svg width="5" height="5" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M9 .94 4.39 5.76a.37.37 0 0 0 0 .48L9 11.06l-.93.94-4.6-4.82a1.71 1.71 0 0 1 0-2.36L8.07 0z"/></svg>',
  rotR: '<svg width="5" height="5" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M9 6a1.7 1.7 0 0 1-.47 1.18L3.93 12 3 11.06l4.61-4.82a.36.36 0 0 0 0-.48L3 .94 3.93 0l4.6 4.82A1.72 1.72 0 0 1 9 6"/></svg>',
  a11y: '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M5.94308 7.87513L4.67346 11.514C4.64225 11.6052 4.5938 11.689 4.53095 11.7605C4.4681 11.832 4.39212 11.8898 4.30747 11.9304C4.18031 11.9923 4.03831 12.0136 3.89947 11.9916C3.76063 11.9696 3.63119 11.9054 3.52758 11.8071C3.42396 11.7087 3.35082 11.5807 3.31743 11.4392C3.28403 11.2977 3.29189 11.1491 3.34 11.0122L4.22519 8.4696C4.29544 8.27827 4.35094 8.08146 4.39117 7.88102C4.42694 7.67751 4.45251 7.47222 4.46777 7.26596C4.50181 6.89369 4.52593 6.49051 4.54437 6.10352C4.56281 5.71654 4.57558 5.34132 4.58551 5.03085C4.59828 4.64386 4.49756 4.61884 4.19824 4.54527L4.13582 4.53056L1.5824 4.03174C1.49056 4.01494 1.40282 3.97952 1.3242 3.92751C1.24558 3.87549 1.17761 3.80791 1.1242 3.72862C1.04484 3.60851 1.00164 3.46668 1.00005 3.32108C0.998454 3.17548 1.03855 3.03266 1.11526 2.91072C1.19196 2.78877 1.30183 2.69317 1.43095 2.63603C1.56006 2.57889 1.70262 2.56278 1.84058 2.58973L4.58409 3.12386C4.69332 3.13416 4.79971 3.14741 4.91178 3.16065C5.24939 3.20863 5.58957 3.23468 5.93032 3.23863C6.35448 3.23004 6.77786 3.19713 7.19852 3.14005C7.32619 3.12533 7.44677 3.10915 7.56735 3.09738L10.1562 2.59415C10.3399 2.55464 10.5312 2.5922 10.6882 2.69862C10.766 2.75324 10.8326 2.82336 10.8841 2.9049C10.9356 2.98644 10.9709 3.07778 10.9881 3.17362C11.0052 3.26945 11.0039 3.36786 10.984 3.46314C10.9642 3.55842 10.9263 3.64866 10.8726 3.72862C10.8199 3.80841 10.7526 3.87664 10.6745 3.92941C10.5963 3.98218 10.5089 4.01845 10.4173 4.03615L7.94327 4.51879C7.86099 4.53791 7.78722 4.55116 7.72197 4.56146C7.46379 4.60707 7.33612 4.63062 7.35172 5.01172C7.36307 5.28982 7.3957 5.62236 7.43826 5.96962C7.48791 6.37721 7.55316 6.80981 7.62125 7.20563C7.66523 7.46607 7.70637 7.67502 7.76311 7.87513C7.81985 8.07525 7.87517 8.27978 7.96029 8.52551L8.82704 11.0122C8.87515 11.1491 8.88301 11.2977 8.84962 11.4392C8.81622 11.5807 8.74308 11.7087 8.63947 11.8071C8.53585 11.9054 8.40642 11.9696 8.26757 11.9916C8.12873 12.0136 7.98673 11.9923 7.85957 11.9304C7.77492 11.8898 7.69894 11.832 7.63609 11.7605C7.57324 11.689 7.52479 11.6052 7.49358 11.514L6.2197 7.88249L6.07785 7.61322L5.93599 7.87513H5.94308ZM5.99841 6.92648e-07C6.28822 -0.000254866 6.56914 0.103734 6.79332 0.294248C7.01749 0.484762 7.17105 0.750012 7.22781 1.0448C7.28457 1.33959 7.24103 1.64567 7.10461 1.91089C6.96819 2.17611 6.74733 2.38406 6.47966 2.4993C6.21199 2.61454 5.91408 2.62994 5.63669 2.54287C5.35931 2.45581 5.11961 2.27167 4.95844 2.02184C4.79727 1.772 4.7246 1.47193 4.75283 1.17275C4.78105 0.873566 4.90842 0.593794 5.11322 0.381103C5.22924 0.260159 5.36718 0.16422 5.5191 0.0988132C5.67102 0.0334064 5.83392 -0.000175874 5.99841 6.92648e-07Z"/></svg>',
  navPrev: '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M9 .94 4.39 5.76a.37.37 0 0 0 0 .48L9 11.06l-.93.94-4.6-4.82a1.71 1.71 0 0 1 0-2.36L8.07 0z"/></svg>',
  tick: '<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M11.506 3.05 5.277 9.57a1.165 1.165 0 0 1-1.676.01L.528 6.43l.952-.929 2.954 3.027 6.11-6.396z" fill-rule="evenodd" clip-rule="evenodd"/></svg>',
  navNext: '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><path d="M9 6a1.7 1.7 0 0 1-.47 1.18L3.93 12 3 11.06l4.61-4.82a.36.36 0 0 0 0-.48L3 .94 3.93 0l4.6 4.82A1.72 1.72 0 0 1 9 6"/></svg>',
  discl: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 6.493c.442 0 .774.295.774.811s-.332.811-.774.811-.774-.295-.774-.811.332-.811.774-.811M12.783 15.656v-5.649H9.414v1.33h2.039v4.319H8.419v1.33l6.967-.001v-1.33z"/><path d="M12 2.33c5.603 0 9.67 4.067 9.67 9.67s-4.067 9.67-9.67 9.67S2.33 17.603 2.33 12 6.397 2.33 12 2.33M12 1C5.626 1 1 5.626 1 12s4.626 11 11 11 11-4.626 11-11S18.374 1 12 1"/></svg>',
};

const PRICES = ['5.000 €', '7.500 €', '10.000 €', '12.500 €', '15.000 €', '20.000 €', '25.000 €',
  '30.000 €', '40.000 €', '50.000 €', '60.000 €', '75.000 €', '90.000 €', '105.000 €',
  '120.000 €'];
const RADII = [10, 15, 25, 50, 75, 100, 125, 150, 175, 200, 250, 300, 350, 400, 450, 500];
const BRANDS = [
  'Volkswagen', 'Audi', 'Cupra', 'Porsche', 'Seat', 'Skoda', 'Abarth', 'Aiways', 'Alfa Romeo',
  'Alpina', 'Alpine', 'BMW', 'Borgward', 'Brilliance', 'BYD', 'Cadillac', 'Changan', 'Chevrolet',
  'Chrysler', 'Citroën', 'Corvette', 'Dacia', 'Daihatsu', 'Denza', 'Dodge', 'DS Automobiles',
  'e.GO', 'Fiat', 'Fisker', 'Ford', 'Geely', 'Genesis', 'GWM (Great Wall Motor)', 'Honda',
  'Hyundai', 'Ineos', 'Infiniti', 'Isuzu', 'Iveco', 'Jaecoo', 'Jaguar', 'Jeep', 'KGM', 'Kia',
  'Lada', 'Lancia', 'Land Rover', 'Leapmotor', 'LEVC', 'Lexus', 'Lotus', 'Lucid', 'Lynk & Co',
  'Maserati', 'Maxus', 'Mazda', 'Mercedes-Benz', 'MG', 'Mini', 'Mitsubishi', 'Nio', 'Nissan',
  'Omoda', 'Opel', 'Ora', 'Peugeot', 'Polestar', 'Renault', 'Saab', 'Silence', 'Smart',
  'Ssangyong', 'StreetScooter', 'Subaru', 'Suzuki', 'Tesla', 'Togg', 'Toyota', 'Vinfast',
  'Volvo', 'Xpeng', 'Zeekr',
];

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function text(tag, className, value) {
  const node = el(tag, className);
  node.textContent = value;
  return node;
}

function select(className, label, values, opts = {}) {
  const wrap = el('label', className);
  const sel = el('select');
  if (opts.disabled) sel.disabled = true;
  if (label) sel.append(new Option(label, ''));
  values.forEach(([v, t]) => {
    const o = new Option(t, v);
    if (opts.selected === v) o.selected = true;
    sel.append(o);
  });
  const chev = el('span', 'fa-chev');
  chev.innerHTML = ICON.chevron;
  if (opts.small) wrap.append(text('span', 'fa-small', opts.small));
  wrap.append(sel, chev);
  return wrap;
}

function check(label, value, info = true) {
  const wrap = el('label', 'fa-check');
  const input = el('input', '', { type: 'checkbox', value });
  const box = el('span', 'fa-box');
  box.innerHTML = ICON.checkbox;
  const lbl = el('span', 'fa-lbl');
  lbl.append(text('span', '', label));
  if (info) {
    const btn = el('button', 'fa-info', { type: 'button', 'aria-label': `Info: ${label}` });
    btn.innerHTML = ICON.info;
    lbl.append(btn);
  }
  wrap.append(input, box, lbl);
  return wrap;
}

function quicksearch(block) {
  const grid = el('div', 'fa-grid');
  const head = el('div', 'fa-head');
  head.append(...block.querySelectorAll(':scope > div > div > *'));
  const form = el('form', 'fa-filters');
  form.addEventListener('submit', (e) => e.preventDefault());
  const types = el('div', 'fa-types');
  ['Neuwagen', 'Gebrauchtwagen'].forEach((t) => {
    const b = el('button', 'fa-type', { type: 'button', 'aria-pressed': 'false' });
    b.innerHTML = ICON.add;
    b.append(text('span', '', t));
    b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'));
    types.append(b);
  });
  const fields = el('div', 'fa-fields');
  const multi = el('div', 'fa-field fa-multi', { role: 'button', tabindex: '0' });
  const mrow = el('div', 'fa-multi-row');
  mrow.append(text('span', 'fa-mlabel', 'Modelle'));
  mrow.insertAdjacentHTML('beforeend', ICON.chevron);
  multi.append(mrow);
  const price = select('fa-field fa-select', 'Preis bis', PRICES.map((p) => [p, p]));
  const geo = el('div', 'fa-geo');
  const loc = el('div', 'fa-field fa-loc');
  const locate = el('button', 'fa-locate', { type: 'button', 'aria-label': 'Standort ermitteln' });
  locate.innerHTML = ICON.locate;
  const input = el('input', '', { type: 'text', 'aria-label': 'Postleitzahl, Ort', placeholder: 'Postleitzahl, Ort' });
  loc.append(locate, input);
  const radius = select('fa-field fa-select fa-radius', '', RADII.map((r) => [`${r}`, `+${r} km`]), {
    disabled: true, selected: '50', small: 'Radius',
  });
  geo.append(loc, radius);
  fields.append(
    multi,
    price,
    geo,
    check('Zertifizierte Gebrauchtwagen', '1'),
    check('MwSt. ausweisbar für Gewerbekunden', '1'),
    check('Online kaufbar', 'vwndeodp'),
    check('Online kaufbar', 'all', false),
  );
  form.append(types, fields);
  const ctas = el('div', 'fa-ctas');
  const results = el('button', 'fa-results', { type: 'button', disabled: '' });
  results.append(text('span', '', 'Keine Treffer'));
  const detail = el('button', 'fa-detail', { type: 'button' });
  detail.append(text('span', '', 'Detailsuche öffnen'));
  ctas.append(results, detail);
  grid.append(head, form, ctas);
  [...block.children].forEach((r) => r.remove());
  block.append(grid);
}

function tradeIn(block) {
  const rows = [...block.children];
  const cells = rows.map((r) => [...r.querySelectorAll(':scope > div > *')]);
  const [headNodes = [], garageNodes = [], ...cardNodes] = cells;
  const head = el('div', 'ti-head');
  head.append(...headNodes);
  const status = text('div', 'ti-status', 'Loading trade-in data, please wait...');
  status.setAttribute('role', 'status');
  const tabs = el('div', 'ti-tabs', { role: 'tablist' });
  ['FIN eingeben', 'Manuell eingeben', 'MyVolkswagen'].forEach((t, i) => {
    const b = text('button', '', t);
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    tabs.append(b);
  });
  const layout = el('div', 'ti-layout');
  const garage = el('div', 'ti-garage');
  garageNodes.forEach((n) => {
    if (n.matches('p') && n === garageNodes[garageNodes.length - 1]) {
      const login = el('div', 'ti-login', { role: 'button', tabindex: '0' });
      login.append(n);
      login.insertAdjacentHTML('beforeend', ICON.arrow);
      garage.append(login);
    } else garage.append(n);
  });
  const panel = el('div', 'ti-panel');
  const cardsBox = el('div', 'ti-cards');
  cardNodes.forEach((nodes, i) => {
    const card = el('div', `ti-card ${i === 0 ? 'ti-card-fin' : 'ti-card-man'}`);
    const dur = nodes.length > 2 ? nodes[nodes.length - 1] : null;
    nodes.filter((n) => n !== dur).forEach((n) => card.append(n));
    const form = el('div', 'ti-form');
    if (i === 0) {
      const row = el('div', 'ti-vinrow');
      const lbl = el('label', 'ti-input');
      const box = el('span', 'ti-in-box');
      const input = el('input', '', {
        type: 'text', maxlength: '17', 'aria-label': 'Fahrzeug-Identifikationsnummer (FIN)', placeholder: 'Fahrzeug-Identifikationsnummer (FIN)*',
      });
      box.append(input);
      const counter = text('span', 'ti-counter', '0 / 17');
      input.addEventListener('input', () => { counter.textContent = `${input.value.length} / 17`; });
      lbl.append(box, counter);
      const info = el('button', 'ti-infobtn', { type: 'button', 'aria-label': 'Infobox öffnen' });
      info.innerHTML = ICON.info;
      row.append(lbl, info);
      form.append(row);
    } else {
      form.append(
        select('ti-select', 'Marke*', BRANDS.map((b) => [b, b])),
        select('ti-select is-disabled', 'Modell*', [], { disabled: true }),
      );
    }
    const go = el('div', 'ti-go');
    const proceed = el('button', 'ti-proceed', { type: 'button', disabled: '' });
    proceed.append(text('span', '', 'Fortfahren'));
    go.append(proceed);
    card.append(form, go);
    if (dur) {
      const d = el('div', 'ti-dur');
      const line = el('div', 'ti-line');
      line.append(el('div'));
      d.append(line, dur);
      card.append(d);
    }
    cardsBox.append(card);
  });
  panel.append(cardsBox);
  layout.append(garage, panel);
  rows.forEach((r) => r.remove());
  block.append(status, head, tabs, layout);
}

function conversions(block) {
  const intro = el('div', 'cv-intro');
  const tabs = el('div', 'cv-tabs', { role: 'tablist' });
  const head = el('div', 'cv-head');
  const layout = el('div', 'cv-layout');
  const filters = el('form', 'cv-filters');
  filters.addEventListener('submit', (e) => e.preventDefault());
  const results = el('ul', 'cv-results');
  const more = el('div', 'cv-more');
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    if (row.querySelector('img, picture')) {
      const li = el('li', 'cv-card');
      const body = el('div', 'cv-body');
      const media = el('div', 'cv-media');
      media.append(...cells[0].children);
      const nodes = [...(cells[1] || cells[0]).children];
      const h = nodes.findIndex((n) => /^H[1-6]$/.test(n.tagName));
      const before = nodes.slice(0, h);
      const after = nodes.slice(h + 1);
      if (before.length > 1) {
        const badge = el('div', 'cv-badge');
        badge.append(before.shift());
        li.append(badge);
      }
      li.append(media);
      const base = el('div', 'cv-base');
      base.append(...before);
      body.append(base, nodes[h]);
      after.forEach((n, i) => {
        if (n.tagName === 'UL') n.classList.add('cv-specs');
        else if (i === after.length - 1) n.classList.add('cv-cta');
        else if (n.querySelector(':scope > em')) n.classList.add('cv-avail');
        else if (n.querySelector(':scope > strong') && !n.textContent.replace(n.querySelector('strong').textContent, '').trim()) {
          n.classList.add('cv-partner');
        } else if (i === 0) n.classList.add('cv-price');
        body.append(n);
      });
      const cta = body.querySelector('.cv-cta');
      if (cta) li.append(body, cta);
      else li.append(body);
      if (li.querySelector('.cv-badge')) li.classList.add('is-checked');
      results.append(li);
    } else if (row.querySelector('h1')) {
      intro.append(...cells[0].children);
    } else if (row.querySelector('h2, h3')) {
      const nodes = [...cells[0].children];
      const toggle = nodes[nodes.length - 1];
      toggle.classList.add('cv-toggle');
      const arrow = el('span', 'cv-arrow');
      arrow.innerHTML = ICON.arrow;
      toggle.prepend(arrow);
      head.append(...nodes);
    } else if (row.querySelector('ul')) {
      const group = el('div', 'cv-group');
      const open = filters.children.length > 0;
      group.classList.toggle('is-open', open);
      const title = el('div', 'cv-group-title');
      title.append(...cells[0].children);
      const chev = el('span', 'fa-chev');
      chev.innerHTML = ICON.chevron;
      const sum = el('div', 'cv-group-head', {
        role: 'button', tabindex: '0', 'aria-expanded': String(open),
      });
      sum.append(title, chev);
      const toggle = () => {
        const now = !group.classList.contains('is-open');
        group.classList.toggle('is-open', now);
        sum.setAttribute('aria-expanded', String(now));
      };
      sum.addEventListener('click', toggle);
      sum.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
      const list = el('ul', 'cv-options');
      [...cells[1].querySelectorAll('li')].forEach((item) => {
        const opt = el('li');
        const lab = el('label', 'cv-check');
        const box = el('span', 'fa-box');
        box.innerHTML = ICON.checkbox;
        const lbl = el('span', 'cv-lbl');
        lbl.append(...item.childNodes);
        lab.append(el('input', '', { type: 'checkbox' }), box, lbl);
        opt.append(lab);
        list.append(opt);
      });
      group.append(sum, list);
      filters.append(group);
    } else if (cells.length > 1 && !tabs.children.length) {
      cells.forEach((c, i) => {
        const tab = el('div', 'cv-tab', { role: 'tab', 'aria-selected': i === 0 ? 'true' : 'false' });
        tab.append(...c.children);
        tabs.append(tab);
      });
    } else {
      more.append(...cells[0].children);
    }
    row.remove();
  });
  layout.append(filters, results);
  block.append(intro, tabs, head, layout);
  if (more.children.length) block.append(more);
}

/** form surface: authored label / legend / note paragraphs are moved into the controls */
function formApp(block) {
  const wrap = el('form', 'ff-form', { novalidate: '', 'aria-label': 'Formular' });
  wrap.addEventListener('submit', (e) => e.preventDefault());
  let parent = wrap;
  let tabs = null;
  let actions = null;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const first = cells[0];
    const kind = (cells[1]?.textContent || '').trim().toLowerCase();
    const label = first?.querySelector('p, h3, h4');
    if (!label) { row.remove(); return; }
    if (!kind) {
      if (label.matches('h3, h4')) {
        parent = el('fieldset', 'ff-set');
        const head = el('div', 'ff-set-head');
        head.append(...first.childNodes);
        parent.append(head);
        wrap.append(parent);
      } else if (label.querySelector('em')) {
        if (!tabs) { tabs = el('div', 'ff-tabs'); wrap.prepend(tabs); }
        const tab = el('div', 'ff-tab');
        tab.append(...first.childNodes);
        tabs.append(tab);
      } else {
        const box = el('div', label.querySelector('strong') ? 'ff-legend' : 'ff-note');
        box.append(...first.childNodes);
        parent.append(box);
      }
    } else if (kind === 'button') {
      if (!actions) actions = el('div', 'ff-actions');
      const btn = el('div', 'ff-submit', { role: 'button', tabindex: '0', 'aria-disabled': 'true' });
      btn.append(...first.childNodes);
      actions.append(btn);
    } else if (kind === 'checkbox') {
      const lab = el('label', 'ff-check');
      const input = el('input', '', { type: 'checkbox' });
      const txt = el('span', 'ff-check-text');
      txt.append(...first.childNodes);
      lab.append(input, txt);
      parent.append(lab);
    } else {
      const area = kind.startsWith('textarea');
      const lab = el('label', `ff-field${area ? ' ff-area' : ''}`);
      const txt = el('span', 'ff-label');
      txt.append(...first.childNodes);
      const ctl = el(area ? 'textarea' : 'input', 'ff-control', area ? { rows: '3' } : { type: 'text' });
      const ph = (cells[2]?.textContent || '').trim();
      if (ph) ctl.setAttribute('placeholder', ph);
      lab.append(txt, ctl);
      parent.append(lab);
      const max = (kind.match(/\d+/) || [])[0];
      if (area && max) {
        ctl.setAttribute('maxlength', max);
        const count = el('span', 'ff-count');
        count.textContent = `0 / ${max}`;
        ctl.addEventListener('input', () => { count.textContent = `${ctl.value.length} / ${max}`; });
        parent.append(count);
      }
    }
    row.remove();
  });
  if (actions) {
    if (block.classList.contains('inline')) {
      const line = el('div', 'ff-line');
      const field = wrap.querySelector('.ff-field');
      if (field) field.replaceWith(line);
      if (field) line.append(field);
      line.append(actions);
    } else {
      wrap.prepend(actions);
      if (tabs) wrap.prepend(tabs);
    }
  }
  block.append(wrap);
}

/** dark band: heading, copy and the button label paragraph */
function band(block) {
  const inner = el('div', 'fb-inner');
  const cells = [...block.querySelectorAll(':scope > div > div')];
  cells.forEach((cell) => inner.append(...cell.childNodes));
  const paras = [...inner.querySelectorAll(':scope > p')];
  const last = paras[paras.length - 1];
  if (last && paras.length > 1) {
    const btn = el('div', 'fb-button', { role: 'button', tabindex: '0', 'aria-disabled': 'true' });
    last.replaceWith(btn);
    btn.append(last);
  }
  [...block.children].forEach((row) => row.remove());
  block.append(inner);
}

function stockSearch(block) {
  const title = el('div', 'fs-title');
  const panel = el('div', 'fs-band');
  const head = el('div', 'fs-head');
  const ctas = el('div', 'fs-ctas');
  [...block.children].forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    const only = nodes.length === 1 && /^H[1-6]$/.test(nodes[0].tagName);
    if (only && !head.children.length) {
      title.append(nodes[0]);
      return;
    }
    nodes.forEach((n) => {
      if (/^H[1-6]$/.test(n.tagName)) head.append(n);
      else {
        const pill = el('div', ctas.children.length ? 'fs-cta fs-cta-outline' : 'fs-cta');
        pill.append(n);
        ctas.append(pill);
      }
    });
  });
  const fields = el('div', 'fs-fields', { 'aria-hidden': 'true' });
  ['Modelle', 'Kraftstoff', 'Preis bis'].forEach((label) => {
    const f = el('div', 'fs-field');
    f.append(text('span', 'fs-label', label));
    f.insertAdjacentHTML('beforeend', ICON.chevron);
    fields.append(f);
  });
  [...block.children].forEach((row) => row.remove());
  panel.append(head, fields, ctas);
  if (title.children.length) block.append(title);
  block.append(panel);
}

/** program custom-solutions teaser: head, card grid (cso cards), all-solutions button */
function conversionsTeaser(block) {
  const head = el('div', 'ct-head');
  const list = el('ul', 'ct-list');
  const all = el('div', 'ct-all');
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (row.querySelector('img, picture')) {
      const li = el('li', 'ct-card');
      const nodes = [...(cells[1] || cells[0]).children];
      const h = nodes.findIndex((n) => /^H[1-6]$/.test(n.tagName));
      const before = nodes.slice(0, h);
      const after = nodes.slice(h + 1);
      const first = before[0];
      if (first && first.querySelector(':scope > strong')) {
        const bar = el('div', 'ct-bar');
        const ok = el('span', 'ct-ok');
        ok.innerHTML = PICON.ok;
        ok.append(before.shift());
        bar.append(ok);
        li.append(bar);
      } else li.classList.add('is-plain');
      const media = el('div', 'ct-img');
      media.append(...cells[0].children);
      li.append(media);
      const body = el('div', 'ct-body');
      const bases = el('ul', 'ct-bases');
      before.forEach((n) => {
        const b = el('li');
        const icon = el('span', 'ct-base-icon');
        icon.innerHTML = PICON.base;
        b.append(icon, n);
        bases.append(b);
      });
      if (bases.children.length) body.append(bases);
      const t = el('div', 'ct-title');
      t.append(nodes[h]);
      body.append(t);
      const foot = el('div', 'ct-foot');
      const partner = el('div', 'ct-partner');
      const pico = el('span', 'ct-pico');
      pico.innerHTML = PICON.partner;
      const ptext = el('div', 'ct-ptext');
      after.forEach((n, i) => {
        if (n.tagName === 'UL') {
          n.classList.add('ct-specs');
          const sp = el('div', 'ct-sp');
          sp.append(n);
          body.append(sp);
        } else if (i === after.length - 1) {
          const cta = el('div', 'ct-cta', { role: 'button', tabindex: '0', 'aria-disabled': 'true' });
          cta.append(n);
          foot.append(cta);
        } else if (n.querySelector(':scope > em')) {
          const badges = el('div', 'ct-badges');
          n.classList.add('ct-badge');
          badges.append(n);
          body.append(badges);
        } else if (n.querySelector(':scope > strong') && !n.textContent.replace(n.querySelector('strong').textContent, '').trim()) {
          n.classList.add('ct-pt');
          ptext.append(n);
        } else if (ptext.children.length) {
          n.classList.add('ct-company');
          ptext.append(n);
        } else {
          n.classList.add('ct-price');
          body.append(n);
        }
      });
      li.append(body);
      if (ptext.children.length) {
        partner.append(pico, ptext);
        foot.prepend(partner);
      }
      li.append(foot);
      list.append(li);
    } else if (row.querySelector('h1, h2, h3')) {
      const nodes = [...cells[0].children];
      const h = el('div', 'ct-h');
      const lead = el('div', 'ct-lead');
      nodes.forEach((n) => (/^H[1-6]$/.test(n.tagName) ? h : lead).append(n));
      head.append(h, lead);
    } else {
      const btn = el('div', 'ct-all-btn', { role: 'button', tabindex: '0', 'aria-disabled': 'true' });
      btn.append(...cells[0].children);
      all.append(btn);
    }
    row.remove();
  });
  block.append(head, list);
  if (all.children.length) block.append(all);
}

/** program 360° visualizer: settled first frame under the drag hint, option rows, model select */
function visualizer(block) {
  const stage = el('div', 'vz-stage', { 'aria-label': 'Car viewer' });
  const bar = el('div', 'vz-bar');
  const groups = [];
  [...block.children].forEach((row, ri) => {
    const cells = [...row.children];
    if (ri === 0) {
      const pic = cells[0].querySelector('picture') || cells[0].querySelector('img');
      if (pic) stage.append(pic);
      const hint = el('div', 'vz-hint', { 'aria-hidden': 'true' });
      const ring = el('span', 'vz-ring');
      ring.innerHTML = PICON.ring;
      hint.append(ring);
      if (cells[1]) hint.append(...cells[1].children);
      const dis = el('div', 'vz-dis');
      const close = el('button', '', { type: 'button', 'aria-label': 'Schließe den Disclaimer' });
      close.innerHTML = PICON.close;
      dis.append(close);
      const int = el('button', 'vz-int', { type: 'button', 'aria-label': 'Zum Interieur wechseln' });
      int.innerHTML = PICON.interior;
      const a11yw = el('div', 'vz-a11yw');
      const a11ybar = el('div', 'vz-a11ybar');
      [['zoomIn', 'Abbildung vergrößern'], ['zoomOut', 'Abbildung verkleinern'], ['rotL', 'Rotate left'], ['rotR', 'Rotate right']]
        .forEach(([k, label]) => {
          const b = el('button', '', { type: 'button', 'aria-label': label });
          b.innerHTML = PICON[k];
          a11ybar.append(b);
        });
      const a11y = el('button', 'vz-a11y', { type: 'button', 'aria-label': 'Display accessibility buttons' });
      a11y.innerHTML = PICON.a11y;
      a11yw.append(a11ybar, a11y);
      stage.append(hint, dis, int, a11yw);
      return;
    }
    const opts = cells[1] ? [...cells[1].querySelectorAll('li')] : [];
    if (opts.length && opts[0].querySelector('img')) {
      const grp = el('div', 'vz-grp');
      const wrap = el('div', 'vz-rowwrap');
      const rowEl = el('div', 'vz-row');
      const lbl = el('div', 'vz-lbl');
      const name = el('span', 'vz-name');
      opts.forEach((li, i) => {
        const img = li.querySelector('img');
        const opt = el('div', `vz-opt${i === 0 ? ' is-sel' : ''}`, {
          role: 'button', tabindex: '0', 'aria-label': img ? img.alt : '', 'aria-pressed': i === 0 ? 'true' : 'false',
        });
        opt.append(...li.childNodes);
        const tick = el('span', 'vz-tick');
        tick.innerHTML = PICON.tick;
        opt.append(tick);
        rowEl.append(opt);
        opt.addEventListener('click', () => {
          rowEl.querySelectorAll('.vz-opt').forEach((o) => {
            o.classList.toggle('is-sel', o === opt);
            o.setAttribute('aria-pressed', o === opt ? 'true' : 'false');
          });
          name.textContent = opt.getAttribute('aria-label');
        });
      });
      name.textContent = opts[0].querySelector('img')?.alt || '';
      const fadeL = el('span', 'vz-fade vz-fade-l');
      const fadeR = el('span', 'vz-fade vz-fade-r');
      const prev = el('button', 'vz-nav', { type: 'button', 'aria-label': 'Show previous options' });
      const next = el('button', 'vz-nav', { type: 'button', 'aria-label': 'Show more options' });
      prev.innerHTML = PICON.navPrev;
      next.innerHTML = PICON.navNext;
      prev.addEventListener('click', () => rowEl.scrollBy({ left: -168, behavior: 'smooth' }));
      next.addEventListener('click', () => rowEl.scrollBy({ left: 168, behavior: 'smooth' }));
      fadeL.append(prev);
      fadeR.append(next);
      wrap.append(fadeL, rowEl, fadeR);
      lbl.append(...cells[0].children, name);
      grp.append(wrap, lbl);
      groups.push(grp);
      bar.append(grp);
    } else {
      const model = el('label', 'vz-model');
      const cap = el('span', 'vz-model-label');
      cap.append(...cells[0].children);
      const sel = el('select');
      opts.forEach((li) => {
        const o = el('option');
        o.textContent = li.textContent.trim();
        sel.append(o);
      });
      if (cells[1]) cells[1].remove();
      model.append(cap, sel);
      bar.append(model);
    }
  });
  const discl = el('button', 'vz-discl', { type: 'button', 'aria-label': 'Zeige den Disclaimer' });
  discl.innerHTML = PICON.discl;
  bar.append(discl);
  [...block.children].forEach((row) => row.remove());
  block.append(stage, bar);
}

/** program saved-configurations tile: text panel + picture panel */
function saved(block) {
  const row = block.firstElementChild;
  if (!row) return;
  const [txt, media] = row.children;
  if (txt) {
    txt.className = 'fv-text';
    const paras = [...txt.querySelectorAll(':scope > p')];
    const last = paras[paras.length - 1];
    if (last && paras.length > 1) {
      const link = el('div', 'fv-link');
      last.replaceWith(link);
      link.append(last);
      link.insertAdjacentHTML('beforeend', ICON.add);
    }
    if (paras[0] && paras.length > 1) paras[0].classList.add('fv-count');
  }
  if (media) media.className = 'fv-media';
  row.className = 'fv-tile';
}

/** program offers / stock app: dark panel, intro, tab row, empty state, all-offers pill */
function offers(block) {
  const panel = el('div', 'fo-panel');
  const rows = [...block.children];
  rows.forEach((row, i) => {
    const cell = row.firstElementChild;
    if (!cell) return;
    const list = cell.querySelector(':scope > ul');
    if (list) {
      list.classList.add('fo-tabs');
      list.setAttribute('role', 'tablist');
      [...list.children].forEach((li, j) => {
        li.setAttribute('role', 'tab');
        li.setAttribute('tabindex', j ? '-1' : '0');
        li.setAttribute('aria-selected', j ? 'false' : 'true');
        li.addEventListener('click', () => {
          [...list.children].forEach((t) => t.setAttribute('aria-selected', t === li ? 'true' : 'false'));
        });
      });
      cell.className = 'fo-tabbar';
    } else if (i === rows.length - 1) {
      cell.className = 'fo-all';
      cell.setAttribute('role', 'button');
      cell.setAttribute('tabindex', '0');
      cell.setAttribute('aria-disabled', 'true');
    } else if (i === rows.length - 2) {
      cell.className = 'fo-empty';
      cell.insertAdjacentHTML('afterbegin', ICON.search);
    } else cell.className = 'fo-intro';
    panel.append(cell);
    row.remove();
  });
  const body = el('div', 'fo-body');
  [...panel.querySelectorAll(':scope > .fo-empty, :scope > .fo-all')].forEach((n) => body.append(n));
  panel.append(body);
  block.append(panel);
}

/** program trim-line overview: compare link, card slider */
function trims(block) {
  const head = el('div', 'ft-head');
  const list = el('ul', 'ft-list');
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const hasCard = row.querySelector('h3, picture, img');
    if (!hasCard) {
      head.append(...cells);
      row.remove();
      return;
    }
    const li = el('li', 'ft-card');
    const [media, body] = cells.length > 1 ? cells : [null, cells[0]];
    if (media) { media.className = 'ft-media'; li.append(media); }
    if (body) {
      body.className = 'ft-body';
      const paras = [...body.querySelectorAll(':scope > p')];
      const list2 = body.querySelector(':scope > ul');
      let cta = list2 && list2.nextElementSibling && list2.nextElementSibling.matches('p') ? list2.nextElementSibling : null;
      if (!cta) cta = paras.filter((p) => !p.querySelector('strong, sup, em')).pop() || null;
      const eff = cta && cta.nextElementSibling && cta.nextElementSibling.matches('p') ? cta.nextElementSibling : null;
      paras.forEach((p) => {
        if (p.querySelector(':scope > em') && !p.previousElementSibling) p.classList.add('ft-tag');
      });
      paras.filter((p) => p.querySelector(':scope > strong')).forEach((p) => {
        const label = p.previousElementSibling;
        const line = el('div', 'ft-row');
        p.replaceWith(line);
        if (label && label.matches('p') && !label.querySelector('strong')) line.append(label);
        line.append(p);
      });
      const rowsEnd = [...body.querySelectorAll(':scope > .ft-row')].pop();
      if (rowsEnd) rowsEnd.classList.add('ft-row-last');
      if (cta) {
        const btn = el('div', 'ft-cta', { role: 'button', tabindex: '0', 'aria-disabled': 'true' });
        cta.replaceWith(btn);
        btn.append(cta);
      }
      if (eff) eff.classList.add('ft-eff');
      li.append(body);
    }
    list.append(li);
    row.remove();
  });
  const nav = el('div', 'ft-nav');
  const prev = el('button', 'ft-arrow', { type: 'button', 'aria-label': 'Zurück' });
  const next = el('button', 'ft-arrow', { type: 'button', 'aria-label': 'Weiter' });
  prev.innerHTML = PICON.navPrev;
  next.innerHTML = PICON.navNext;
  prev.addEventListener('click', () => list.scrollBy({ left: -list.clientWidth, behavior: 'smooth' }));
  next.addEventListener('click', () => list.scrollBy({ left: list.clientWidth, behavior: 'smooth' }));
  nav.append(prev, next);
  const stage = el('div', 'ft-stage');
  stage.append(list, nav);
  if (head.children.length) block.append(head);
  block.append(stage);
}

export default function decorate(block) {
  if (block.dataset.app) return; // re-entrant
  if (block.classList.contains('trade-in')) {
    block.dataset.app = 'trade-in';
    tradeIn(block);
  } else if (block.classList.contains('solutions')) {
    block.dataset.app = 'solutions';
    conversionsTeaser(block);
  } else if (block.classList.contains('visualizer')) {
    block.dataset.app = 'visualizer';
    visualizer(block);
  } else if (block.classList.contains('conversions')) {
    block.dataset.app = 'conversions';
    conversions(block);
  } else if (block.classList.contains('form')) {
    block.dataset.app = 'form';
    formApp(block);
  } else if (block.classList.contains('band')) {
    block.dataset.app = 'band';
    band(block);
  } else if (block.classList.contains('stock-search')) {
    block.dataset.app = 'stock-search';
    stockSearch(block);
  } else if (block.classList.contains('trims')) {
    block.dataset.app = 'trims';
    trims(block);
  } else if (block.classList.contains('saved')) {
    block.dataset.app = 'saved';
    saved(block);
  } else if (block.classList.contains('offers')) {
    block.dataset.app = 'offers';
    offers(block);
  } else if (block.classList.contains('quicksearch')) {
    block.dataset.app = 'quicksearch';
    quicksearch(block);
  } else {
    block.dataset.app = 'generic';
  }
}
