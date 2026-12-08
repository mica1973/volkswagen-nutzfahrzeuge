// assemble the de-formulare-probefahrtanfrage-html prototype (form archetype): header/footer markup as in the gated
// archetypes, icon sprite shared with de-html, model options + car placeholder svg extracted verbatim from the capture.
const fs=require('fs');const d=__dirname;
const page=JSON.parse(fs.readFileSync(d+'/../../../current/pages/de-formulare-probefahrtanfrage-html.json','utf8'));
let h=fs.readFileSync(d+'/src.html','utf8');
const sprite=fs.readFileSync(d+'/../de-html/sprite.html','utf8');const sym={};
sprite.replace(/<symbol id="([^"]+)" viewBox="[^"]+">([\s\S]*?)<\/symbol>/g,(m,id,inner)=>{sym[id]=inner});
const esc=s=>s.replace(/&(?!(amp|nbsp|lt|gt|quot);)/g,'&amp;').replace(/"/g,'&quot;');
const models=['Der neue Caddy','Der ID. Buzz','Der neue Multivan','Der ID. California Cruise','Der neue Caddy California','Der neue California','Der Caravelle','Der e-Caravelle','Der Transporter Kombi','Der e-Transporter Kombi','Der neue Caddy Cargo / Caddy Flexible','Der ID. Buzz Cargo','Der Transporter Kasten','Der e-Transporter Kasten','Der Crafter','Der Amarok','Der Transporter Pritsche DoKa','Der e-Transporter Pritsche DoKa','Taxi / Funkmietwagen'];
const chev='<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 18.999c-.45 0-.873-.178-1.189-.5L1.025 8.502l.95-.93 9.785 9.996a.34.34 0 0 0 .48-.001l9.784-9.995.951.93-9.785 9.996c-.317.324-.74.501-1.19.501"/></svg>';
h=h.replace('{{models}}',models.map(m=>`<option>${m}</option>`).join(''))
 .replace(/\{\{chev\}\}/g,chev).replace('{{car}}',fs.readFileSync(d+'/car.svg','utf8').trim())
 .replace('{{title}}',page.title).replace('{{scrollicon}}','<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="m7.783 2.418-.888.99c.802.718 1.472 1.37 1.98 1.885H1.01v1.33h7.878a49 49 0 0 1-1.992 1.886l.887.99c3.272-2.93 3.272-3.349 3.272-3.528 0-.515-1.78-2.217-3.272-3.553"/></svg>')
 .replace(/\{\{desc\}\}/g,esc(page.description)).replace('{{ogtitle}}',esc(page.og.title)).replace('{{ogimage}}',esc(page.og.image));
h=h.replace('{{sprite}}\n','').replace('{{sprite}}','');
h=h.replace(/<use href="#([^"]+)"\/>/g,(m,id)=>{if(!sym[id])throw new Error('no symbol '+id);return sym[id]});
if(/\{\{/.test(h))throw new Error('unresolved '+h.match(/\{\{[^}]*\}\}/)[0]);
fs.writeFileSync(d+'/../../../prototypes/de-formulare-probefahrtanfrage-html-proposed.html',h);console.log('built',h.length);
