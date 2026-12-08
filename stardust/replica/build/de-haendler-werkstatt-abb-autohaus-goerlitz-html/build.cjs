// assemble the de-haendler-werkstatt-abb-autohaus-goerlitz-html prototype (dealer archetype).
// header/footer markup reused from the gated form archetype (top-state header: no --scrolled/--solid), icon sprite from de-html,
// live icons in icons.json (inline svgs + the site's /icons/<Name>/<variant>.svg files), image renditions in media.json
// (src/srcset/sizes and <picture> sources as served), map band = static crop of the settled Google map (crop.mjs).
const fs=require('fs');const d=__dirname;const slug='de-haendler-werkstatt-abb-autohaus-goerlitz-html';
const page=JSON.parse(fs.readFileSync(d+'/../../../current/pages/'+slug+'.json','utf8'));
const icons=JSON.parse(fs.readFileSync(d+'/icons.json','utf8'));const media=JSON.parse(fs.readFileSync(d+'/media.json','utf8'));
const form=fs.readFileSync(d+'/../de-formulare-probefahrtanfrage-html/src.html','utf8');
const header=form.slice(form.indexOf('<div class="topbar-sticky'),form.indexOf('\n\n<main')).replace(' topbar--scrolled topbar--solid','');
const footer=form.slice(form.indexOf('<footer'),form.indexOf('</footer>')+9);
let h=fs.readFileSync(d+'/src.html','utf8');
const sprite=fs.readFileSync(d+'/../de-html/sprite.html','utf8');const sym={};
sprite.replace(/<symbol id="([^"]+)" viewBox="[^"]+">([\s\S]*?)<\/symbol>/g,(m,id,inner)=>{sym[id]=inner});
const esc=s=>s.replace(/&(?!(amp|nbsp|lt|gt|quot);)/g,'&amp;').replace(/"/g,'&quot;');
// site icon files (u_<Name>-<variant>) ship as the live does: <use href="…/icons/<Name>/<variant>.svg#main">, file harvested to assets/icons
const iconDir=d+'/../../../current/assets/icons/';
const useIcon=k=>{const [,n,v]=k.match(/^u_([^-]+)-(.+)$/);const raw=icons[k];const vb=(raw.match(/viewBox="([^"]+)"/)||[])[1];const inner=raw.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
 const f=iconDir+n+'/'+v+'.svg';if(!fs.existsSync(f)){fs.mkdirSync(iconDir+n,{recursive:true});const g=inner.startsWith('<g>')?inner.replace('<g>','<g id="main">'):'<g id="main">'+inner+'</g>';
  fs.writeFileSync(f,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="currentColor">${g}</svg>`);}
 return `<svg viewBox="${vb}" aria-hidden="true" fill="currentColor"><use href="assets/icons/${n}/${v}.svg#main"/></svg>`};
const ic=k=>{const v=icons[k];if(!v)throw new Error('no icon '+k);return /^u_/.test(k)?useIcon(k):v};
const img=(k,alt)=>{const m=media[k];if(!m)throw new Error('no media '+k);return `<img src="${esc(m.src)}"${m.srcset?` srcset="${esc(m.srcset)}"`:''}${m.sizes?` sizes="${m.sizes}"`:''} alt="${esc(alt)}">`};
const pic=(k,alt)=>{const m=media[k];if(!m||!m.sources)throw new Error('no picture '+k);const last=m.sources[m.sources.length-1];
 const fb=(last.match(/srcset="([^"\s]+)/)||[])[1];return `<picture>${m.sources.join('')}<img src="${fb}" alt="${esc(alt)}"></picture>`};
const smallStar=ic('u_StarFilled-small');const star5=Array(5).fill(smallStar).join('');
const offers=[
 ['Inspektion-HT','Eine Mechanikerin begutachtet ein Volkswagen Fahrzeug.','Inspektionsservice','Profis am Werk: Lassen Sie alle Wartungsarbeiten von uns durchführen. Unsere Mitarbeiter kennen die Anforderungen Ihres Fahrzeugs und werden regelmäßig geschult. Im Rahmen einer Inspektion wird Ihr Fahrzeug von unseren Service-Spezialisten sorgfältig geprüft.','Mehr zum Inspektionsservice','https://www.volkswagen-nutzfahrzeuge.de/de/besitzer-und-service/reparatur-und-service/reparatur-pflege-und-inspektion.html#inspektion'],
 ['Volkswagen_Nutzfahrzeuge_UVV_Siegel_HT-2027','Ein UVV-Prüfsiegel wird an einem VW Fahrzeug angebracht.','UVV Prüfung: für mehr Sicherheit','Damit Ihr gewerblich genutztes Fahrzeug den gesetzlichen Vorschriften entspricht, haben Sie als Gewerbetreibender die Pflicht, alle Fahrzeuge in Ihrem Fuhrpark mindestens einmal jährlich durch einen sachkundigen Prüfer auf einen betriebssicheren Zustand hin kontrollieren zu lassen.','Mehr zur UVV-Prüfung','https://www.volkswagen-nutzfahrzeuge.de/de/besitzer-und-service/reparatur-und-service/reparatur-pflege-und-inspektion.html#uvv'],
 ['Raeder-Reifen-HT','Ein Mechaniker in einem Reifenlager.','Räder und Reifen: damit es rund läuft','Ob schneller Reifenwechsel nach einer Panne, Einlagerung von Sommer- und Winterrädern oder unkomplizierte Altreifenentsorgung: Profitieren Sie von den vielen Vorteilen der Services von Volkswagen Nutzfahrzeuge rund um Ihre Räder und Reifen.','Mehr zum Reifen Service','https://www.volkswagen-nutzfahrzeuge.de/de/besitzer-und-service/reparatur-und-service/raeder-und-reifen.html'],
 ['Glasreparatur-Service-HT','Ein Mechanikerin und eine Kundin unterhalten sich über die Windschutzscheibe eines Fahrzeugs.','Glasreparatur Service: Steinschlag, was nun?','Zeit und Geld sparen: Bei einem Steinschlag muss nicht immer gleich die ganze Scheibe ausgetauscht werden. Deshalb prüfen wir zunächst, ob eine einfache Glasreparatur ausreicht. In diesem Fall ist Ihr Volkswagen Nutzfahrzeug zeitnah wieder einsatzbereit.','Mehr zu Glasreparatur Service erfahren','https://www.volkswagen-nutzfahrzeuge.de/de/besitzer-und-service/reparatur-und-service/reparatur-pflege-und-inspektion.html#glasreparatur']
].map(([k,alt,t,p,cta,href],i)=>`    <li class="dl-offer" aria-label="offer ${esc(t)}" role="group" id="teaser-slider__slide-${i}">
     <a class="dl-offer__media" href="${href}" aria-label="Klicken Sie hier, um mehr Informationen zu erhalten">${img(k,alt)}</a>
     <div class="dl-offer__copy"><h4 class="dl-offer__h">${t}</h4><div class="dl-offer__p">${p}</div><a class="dl-offer__a" href="${href}" aria-label="Klicken Sie hier, um mehr Informationen zu erhalten"><span>${cta}</span></a></div>
    </li>`).join('\n');
const deps=[['Service',[['Lukas Zenker','Serviceberater','03581-382418','lukas.zenker@ambestenbuechner.de'],['Madeleine Rätze','Serviceleitung','03581-382416','madeleine.raetze@autohausgoerlitz.de'],['Sarah Tur','Serviceassistentin','03581-38240','sarah.tur@ambestenbuechner.de']]],
 ['Gebrauchtwagenverkauf',[['Steffen Rost','Verkaufsleitung Gebrauchtwagen','03581-382441','steffen.rost@autohausgoerlitz.de'],['Jens Kämpfe','Gebrauchtwagenverkauf','03581-382442','jens.kraempfe@autohausgoerlitz.de']]],
 ['Teile und Zubehör',[['Thomas Buttig','Teildienstmitarbeiter','03581-382452','thomas.buttig@ambestenbuechner.de']]],
 ['Werkstatt',[['Thomas Hülsenitz','Werkstattleiter','03581-382415','thomas.huesenitz@autohausgoerlitz.de']]],
 ['Karosserie',[['Sandro Spenke','Serviceberater K&amp;L','03581-382417','sandro.spenke@autohausgoerlitz.de']]]];
const people=deps.map(([dep,ps],i)=>`  <div class="dl-panel" role="tabpanel" id="departments-content-${i}"${i?' hidden':''}>
   <section class="dl-people__track" aria-label="Ein Slider um durch die Kontakte zu scrollen" role="region" id="Gallery-${dep}"><ul>
${ps.map(([n,r,t,m],j)=>`    <li class="dl-person" aria-label="contact ${j}" role="group"><div class="dl-person__av">${ic('avatar')}</div><div class="dl-person__id"><div class="dl-person__n">${n}</div><div class="dl-person__r">${r}</div></div><a class="dl-ilink" href="tel:${t}" aria-label="Die Telefonnummer des Kontakts"><span class="dl-ilink__i">${ic('u_Phone-default')}</span><span class="dl-ilink__t">${t}</span></a><a class="dl-ilink" href="mailto:${m}" aria-label="Die EMail Adresse des Kontakts"><span class="dl-ilink__i">${ic('u_Mail-default')}</span><span class="dl-ilink__t">E-Mail schreiben</span></a></li>`).join('\n')}
   </ul></section>
   ${'<div class="dl-dots dl-dots--'+ps.length+'">'+ps.map((p,j)=>`<button type="button" role="radio" aria-checked="${!j}"${j?' tabindex="-1"':''} aria-label="carousel slide  ${j+1}"${j?'':' class="is-on"'}></button>`).join('')+'</div>'}
  </div>`).join('\n');
const editorial=[
 ['as0451-vw-roadside-assistance','/de/besitzer-und-service/reparatur-und-service/notdienst-und-pannenhilfe.html?myDealerId=20315','Volkswagen Notdienst und Pannenhilfe','<strong>24/7 Hilfe</strong> bei Pannen und Unfällen'],
 ['as1117-vw-service-packages','/de/kauf-und-finanzierung/wartungsvertraege.html?myDealerId=20315','Wartungsverträge für Volkswagen Nutzfahrzeuge','Entspannt in die Werkstatt <strong>mit dem passenden Wartungsvertrag</strong>'],
 ['as0775-vw-service-mechanic-customer','/de/besitzer-und-service/reparatur-und-service/reparatur-pflege-und-inspektion.html?myDealerId=20315','Reparatur und Service','Und was dürfen wir <strong>für Sie tun?</strong>']
].map(([k,href,kick,t])=>`   <div class="dl-edc"><a class="dl-edc__media" href="${href}">${pic(k,'')}</a><a class="dl-kicker" href="${href}"><span>${kick}</span></a><a class="dl-edc__h" href="${href}"><h3><span>${t}</span></h3></a></div>`).join('\n');
const tiles=JSON.parse(fs.readFileSync(d+'/tiles.json','utf8')).map(u=>{const [,x,y]=u.match(/!2i(\d+)!3i(\d+)/);
 return `   <div class="dl-map__tile" style="left:${-170+256*(x-141968)}px;top:${-231+256*(y-87557)}px"><img alt="" role="presentation" src="${esc(u)}"></div>`}).join('\n');
// in-page anchor row of the scrolled header state (live 'Seiteninterne Navigation', observed in the scrolled state 2026-12-07)
const anchors=[['uebersicht','Übersicht'],['service-teile-zubehoer','Service, Teile und Zubehör'],['mydealer-ansprechpartner','Kontakt und Über uns']];
const anchorRow=`  <nav class="topbar__anchors" aria-label="Seiteninterne Navigation"><ul id="InPageNavBarList">${anchors.map(([id,t])=>`<li><a href="#${id}" aria-current="false"><span>${t}</span></a></li>`).join('')}</ul><button class="topbar__anchors-mob" id="InPageNavDropdownButton" type="button" aria-expanded="false" aria-label="Seiteninterne Navigation öffnen"><span class="topbar__anchors-cur">Übersicht</span>${icons.chevDown.replace('<svg ','<svg width="24" height="24" aria-hidden="true" ')}</button></nav>\n </header>`;
const headerA=header.replace(/\n <\/header>/,'\n'+anchorRow);if(headerA===header)throw new Error('no header end');
h=h.replace('{{header}}',headerA).replace('{{tiles}}',tiles).replace('{{footer}}',footer)
 .replace('{{offers}}',offers).replace('{{people}}',people).replace(/\{\{editorial\}\}/g,editorial)
 .replace(/\{\{star5r?\}\}/g,star5)
 .replace('{{radioOn}}',icons.radioA.join(''))
 .replace('{{radioOff}}',icons.radioA[0])
 .replace('{{bookmark}}',ic('u_Bookmark-default').replace('<svg ','<svg role="img" aria-label="bookmark" ').replace(' aria-hidden="true"','')).replace('{{glogoSrc}}',esc(icons.googleLogo.src)).replace('{{glogoHref}}',esc(icons.googleLogo.href))
 .replace(/\{\{raw:([^}]+)\}\}/g,(m,k)=>icons[k])
 .replace(/\{\{i:([^}]+)\}\}/g,(m,k)=>ic(k))
 .replace(/\{\{img:([^|}]+)\|([^}]*)\}\}/g,(m,k,a)=>img(k,a))
 .replace(/\{\{pic:([^|}]+)\|([^}]*)\}\}/g,(m,k,a)=>pic(k,a))
 .replace('{{extT}}',ic('ext').replace(/^<svg ([^>]*)>/,'<svg $1 role="img"><title>Öffnet einen externen Link</title>'))
 .replace('{{title}}',page.title).replace('{{ogtitle}}',esc(page.og.title)).replace('{{ogimage}}',esc(page.og.image));
h=h.replace(/<use href="#([^"]+)"\/>/g,(m,id)=>{if(!sym[id])throw new Error('no symbol '+id);return sym[id]});
if(/\{\{/.test(h))throw new Error('unresolved '+h.match(/\{\{[^}]*\}\}/)[0]);
fs.writeFileSync(d+'/../../../prototypes/'+slug+'-proposed.html',h);console.log('built',h.length);
