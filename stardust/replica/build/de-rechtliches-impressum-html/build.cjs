// assemble the de-rechtliches-impressum-html prototype (static / legal archetype): solid header + footer as the
// de-modelle-html build (identical live chrome), content verbatim from the capture; icon sprite shared with de-html.
const fs=require('fs');const d=__dirname;const SLUG='de-rechtliches-impressum-html';
const page=JSON.parse(fs.readFileSync(d+`/../../../current/pages/${SLUG}.json`,'utf8'));
let h=fs.readFileSync(d+'/src.html','utf8');
const sprite=fs.readFileSync(d+'/../de-html/sprite.html','utf8');const sym={};
sprite.replace(/<symbol id="([^"]+)" viewBox="[^"]+">([\s\S]*?)<\/symbol>/g,(m,id,inner)=>{sym[id]=inner});
const esc=s=>s.replace(/&(?!(amp|nbsp|lt|gt|quot);)/g,'&amp;').replace(/"/g,'&quot;');
h=h.replace('{{title}}',esc(page.title)).replace(/\{\{desc\}\}/g,esc(page.description)).replace('{{ogtitle}}',esc(page.og.title)).replace('{{ogimage}}',esc(page.og.image));
h=h.replace('{{sprite}}\n','');
h=h.replace(/<use href="#([^"]+)"\/>/g,(m,id)=>{if(!sym[id])throw new Error('no symbol '+id);return sym[id]});
if(/\{\{/.test(h))throw new Error('unresolved '+h.match(/\{\{[^}]*\}\}/)[0]);
fs.writeFileSync(d+`/../../../prototypes/${SLUG}-proposed.html`,h);console.log('built',h.length);
