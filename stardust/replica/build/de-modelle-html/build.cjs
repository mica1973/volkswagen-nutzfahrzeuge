// assemble the de-modelle-html prototype: tiles from cards.json (verbatim capture), live img src/srcset/sizes from imgs.json,
// icon sprite shared with de-html (../de-html/sprite.html) plus this page's ArrowRight glyph.
const fs=require('fs');const d=__dirname;
const cards=JSON.parse(fs.readFileSync(d+'/cards.json','utf8'));
const imgs=JSON.parse(fs.readFileSync(d+'/imgs.json','utf8'));
const page=JSON.parse(fs.readFileSync(d+'/../../../current/pages/de-modelle-html.json','utf8'));
let h=fs.readFileSync(d+'/src.html','utf8');
const sprite=fs.readFileSync(d+'/../de-html/sprite.html','utf8');const sym={};
sprite.replace(/<symbol id="([^"]+)" viewBox="[^"]+">([\s\S]*?)<\/symbol>/g,(m,id,inner)=>{sym[id]=inner});
sym['i-arrowright']='<path d="m15.99 5.377-.887.99a81 81 0 0 1 4.782 4.635H1.991v1.33h17.877a88 88 0 0 1-4.764 4.583l.886.99c.06-.054 6-5.386 6-6.239 0-.876-5.94-6.235-6-6.289"/>';
const esc=s=>s.replace(/&(?!(amp|nbsp|lt|gt|quot);)/g,'&amp;').replace(/"/g,'&quot;');
const img=(alt)=>{const e=imgs.find(i=>i.alt===alt);if(!e)throw new Error('no image '+alt);
  return `<img src="${esc(e.src)}"${e.srcset?` srcset="${esc(e.srcset.replace(/\s+/g,' ').trim())}"`:''}${e.sizes?` sizes="${esc(e.sizes.replace(/\s+/g,' ').trim())}"`:''} alt="${esc(alt)}">`};
const svg=id=>`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><use href="#${id}"/></svg>`;
const tag=t=>{const [txt,k]=t.split('#');return `<div class="tag${k?' tag--'+k:''}"><div>${txt}</div></div>`};
const tile=c=>{const L=[];
  L.push(`   <div class="mtile" role="button" tabindex="0" aria-label="${c.label}">`);
  L.push(`    <div class="mtile__top"><div class="mtile__tags"><div>${c.tags.map(tag).join('')}</div></div>${c.elec?`<div class="mtile__icon">${svg('i-electric')}</div>`:''}</div>`);
  L.push(`    <div class="mtile__media"><div class="mtile__img">${img(c.label)}</div></div>`);
  L.push(`    <div class="mtile__body"><div class="mtile__info"><h3 class="mtile__h"><div>${c.label}</div></h3><div class="mtile__prices">${c.prices.map((p,i)=>`<div class="price${i===0?' price--b':''}">${p[0]}<sup><button class="fn" type="button">${p[1]}</button></sup></div>`).join('')}</div></div>`);
  if(c.cons)L.push(`     <section class="mtile__cons"><dl aria-label="Combined efficiencies"><dt><span>Verbrauch kombiniert </span></dt><dd><span>10,7 - 10,2 l/100km<sup><button class="fn" type="button">3</button></sup></span></dd><span aria-hidden="true">&nbsp;• </span><dt><span>CO₂-Emissionen kombiniert </span></dt><dd><span>282 - 267 g/km<sup><button class="fn" type="button">3</button></sup></span></dd></dl></section>`);
  L.push(`    </div>`,`   </div>`);return L.join('\n')};
const promo=`   <div class="mpromo" aria-label="Der neue VW Caddy">
    <div class="mpromo__media">${img('Ein grüner VW Caddy auf einem Platz vor einer Messe.')}</div>
    <div class="mpromo__top"><div class="mpromo__tags"><div class="tag tag--new"><div>Neu</div></div></div><div class="mpromo__title"><div>Bereit für Ihre Ideen. Der neue Caddy ist da.</div></div></div>
    <div class="mpromo__bottom"><div class="mpromo__copy"><div>Er bleibt so vielseitig, wie Sie ihn kennen – mit frischem Look und mehr Gepäckvolumen schafft er Platz für große Pläne. </div></div><a class="mpromo__link" href="https://www.volkswagen-nutzfahrzeuge.de/de/modelle/caddy.html" target="_blank" rel="noopener noreferrer"><span>Neuen Caddy entdecken</span></a></div>
   </div>`;
const out=cards.map(tile);out.splice(2,0,promo);
const links=[['Volkswagen PKW Modelle','https://www.volkswagen.de/de/modelle.sso.html'],['Modelle vergleichen','https://www.volkswagen-nutzfahrzeuge.de/de/modelle/vergleichen.html'],['Umbaulösungen und Aufbauhersteller finden','https://www.volkswagen-nutzfahrzeuge.de/de/branchenloesungen-und-gewerbekunden/umbauten-finden.html'],['Neu- und Gebrauchtwagen suchen','https://www.volkswagen-nutzfahrzeuge.de/de/modelle/schnell-verfuegbare-neu-jahres-und-gebrauchtwagen.html'],['Aktionen und Angebote','https://www.volkswagen-nutzfahrzeuge.de/de/kauf-und-finanzierung/aktionen-und-angebote.html'],['Vorgängermodelle','https://www.volkswagen-nutzfahrzeuge.de/de/modelle/vorgaengermodelle-und-oldtimer/vorgaengermodelle.html']]
  .map(([t,u])=>`    <a class="more__link" aria-label="${t}" href="${u}"><div><span>${svg('i-arrowright')}</span><span><span>${t}</span></span></div></a>`).join('\n');
h=h.replace('{{cards}}',out.join('\n')).replace('{{links}}',links)
 .replace(/\{\{desc\}\}/g,esc(page.description)).replace('{{ogtitle}}',esc(page.og.title)).replace('{{ogimage}}',esc(page.og.image));
h=h.replace('{{sprite}}\n','').replace('{{sprite}}','');
h=h.replace(/<use href="#([^"]+)"\/>/g,(m,id)=>{if(!sym[id])throw new Error('no symbol '+id);return sym[id]});
if(/\{\{/.test(h))throw new Error('unresolved '+h.match(/\{\{[^}]*\}\}/)[0]);
fs.writeFileSync(d+'/../../../prototypes/de-modelle-html-proposed.html',h);console.log('built',h.length);
