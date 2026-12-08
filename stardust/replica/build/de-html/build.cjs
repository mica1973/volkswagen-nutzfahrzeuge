// assemble the prototype: inline the icon sprite and resolve image placeholders to the live URLs as captured
const fs=require('fs');const d=__dirname;const map=JSON.parse(fs.readFileSync(d+'/imgmap.json','utf8'));
let h=fs.readFileSync(d+'/src.html','utf8');
const sprite=fs.readFileSync(d+'/sprite.html','utf8');const sym={};sprite.replace(/<symbol id="([^"]+)" viewBox="[^"]+">([\s\S]*?)<\/symbol>/g,(m,id,inner)=>{sym[id]=inner});
h=h.replace('{{sprite}}\n','').replace('{{sprite}}','');
h=h.replace(/<use href="#([^"]+)"\/>/g,(m,id)=>{if(!sym[id])throw new Error('no symbol '+id);return sym[id]});
const pick=(k,w)=>{const e=map[k];if(!e)throw new Error('no image '+k);return e[w]||e[1440]||e[360]};
h=h.replace(/\{\{img:([^@}]+)@(\d+)\}\}/g,(m,k,w)=>pick(k,w).replace(/&/g,'&amp;'));
h=h.replace(/\{\{imgq:([^@}]+)@([^@}]+)@(\d+)\}\}/g,(m,name,ref,w)=>{const u=pick(ref,w);return (u.replace(/\/[^/?]+\?/,'/'+name+'?')).replace(/&/g,'&amp;')});
if(/\{\{/.test(h))throw new Error('unresolved '+h.match(/\{\{[^}]*\}\}/)[0]);
fs.writeFileSync(d+'/../../../prototypes/de-html-proposed.html',h);console.log('built',h.length);
