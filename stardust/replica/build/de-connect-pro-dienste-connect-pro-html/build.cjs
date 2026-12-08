// assemble the connect-pro article prototype: shared chrome (header/footer lifted from the de-html build), page main,
// icon sprite inlined, image placeholders resolved to the live URLs as captured (imgmap.json), teasers generated.
const fs = require('fs'); const d = __dirname;
const SLUG = 'de-connect-pro-dienste-connect-pro-html';
const map = JSON.parse(fs.readFileSync(d + '/imgmap.json', 'utf8'));
const rd = (f) => fs.readFileSync(d + '/' + f, 'utf8');

const teasers = [
  { href: '/de/connect-pro-dienste/proactive-service.html', img: 'Sonstige_Sideshots_0040_v6_1x1', alt: 'VW Connect Boxenstopp Team tauscht Reifen eines Caddy Cargo.',
    title: 'Proactive Service<sup class="fn-sup">&#8288;<button class="fn" type="button" aria-label="Fußnoten-Nummerierung anzeigen 1">1</button></sup><sup class="fn-sup">&#8288;<button class="fn" type="button" aria-label="Fußnoten-Nummerierung anzeigen 2">2</button></sup>',
    more: 'Mehr zu Proactive Service' },
  { href: '/de/connect-pro-dienste/fleet-interface-data.html', img: 'Sideshot_11_Group_0037_v5_noConnectPro_4x3', alt: 'Servicekräfte mit Tablet und Monitoren neben einem Volkswagen ID. Buzz in der Boxengasse.',
    title: 'Fleet Interface Data', more: 'Mehr zu Fleet Interface Data' },
  { href: '/de/connect-pro-dienste/myvolkswagen-business.html', img: 'Motiv_04_Lollipop_v7_3x4', alt: 'VW Connect Pro Boxenstopp-Team arbeitet an einem VW Transporter Kastenwagen.',
    title: '<span class="nb">myVolkswagen</span> <span class="nb">Business</span>', more: 'Mehr zu myVolkswagen Business' },
];
const body = (t, ti) => `<div class="et__txt"><div class="et__kicker t-body t-bold"><a class="tlink tlink--plain" href="/de/connect-pro-dienste.html"${ti}><span><span>Connect Pro Dienste</span></span></a></div>` +
  `<div class="et__title"><h3 class="t-h3 rt"><span><b>${t.title}</b></span></h3></div></div>` +
  `<div class="et__more t-body t-bold"><a class="tlink" href="${t.href}"${ti}><span>${t.more}</span></a></div>`;
const pic = (t) => `<picture><source media="(max-width: 559px)" srcset="{{img:${t.img}@360}}"><img src="{{img:${t.img}@1440}}" alt="${t.alt}"></picture>`;
const desk = teasers.map((t) => `    <div class="et__col"><a class="et__img" href="${t.href}">${pic(t)}</a>\n     ${body(t, '')}</div>`).join('\n');
const mob = teasers.map((t, i) => `     <div class="et__slide" aria-hidden="${i ? 'true' : 'false'}"><a class="et__img" href="${t.href}" tabindex="-1">${pic(t).replace(/ alt="[^"]*"/, ' alt=""')}</a>${body(t, i ? ' tabindex="-1"' : '')}</div>`).join('\n');

let h = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Connect Pro</title>
<meta name="description" content="Mit Connect Pro verwalten Sie Ihre Flotte digital und behalten Fahrzeugstatus, Standorte und Wartungsinformationen zentral im Blick. ">
<meta property="og:description" content="Mit Connect Pro verwalten Sie Ihre Flotte digital und behalten Fahrzeugstatus, Standorte und Wartungsinformationen zentral im Blick. ">
<meta property="og:title" content="Connect Pro">
<meta property="og:type" content="website">
<link rel="icon" href="assets/favicon.png">
<link rel="stylesheet" href="canon.css">
<link rel="stylesheet" href="${SLUG}-proposed.css">
</head>
<body class="vwn">
{{sprite}}
` + rd('header.html') + '\n' + rd('main.html') + '\n' + rd('footer.html') + rd('script.html') + '</body>\n</html>\n';

h = h.replace('{{teasers:desk}}', desk).replace('{{teasers:mob}}', mob);
const sprite = rd('sprite.html'); const sym = {};
sprite.replace(/<symbol id="([^"]+)" viewBox="[^"]+">([\s\S]*?)<\/symbol>/g, (m, id, inner) => { sym[id] = inner; });
h = h.replace('{{sprite}}\n', '');
h = h.replace(/<use href="#([^"]+)"\/>/g, (m, id) => { if (!sym[id]) throw new Error('no symbol ' + id); return sym[id]; });
const pick = (k, w) => { const e = map[k]; if (!e) throw new Error('no image ' + k); return e[w] || e[1440] || e[360]; };
h = h.replace(/\{\{img:([^@}]+)@(\d+)\}\}/g, (m, k, w) => pick(k, w).replace(/&/g, '&amp;'));
if (/\{\{/.test(h)) throw new Error('unresolved ' + h.match(/\{\{[^}]*\}\}/)[0]);
fs.writeFileSync(d + `/../../../prototypes/${SLUG}-proposed.html`, h); console.log('built', h.length);
