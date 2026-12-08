// assemble the program-archetype prototype (de-modelle-transporter-html) from src.html:
//  <use href="#id"/>        -> inline symbol from the shared de-html sprite + sprite.html here
//  {{pic:stem[~k][|cls][|eager]}} -> <picture> with the live <source media/srcset/sizes> lifted as captured (k-th picture of that asset)
//  {{src:stem[~k]}}         -> the largest rendition URL of that asset (video posters, plain imgs)
//  {{in:tag~text prefix[~k]}} -> verbatim inline content of the k-th <tag> whose text starts with the prefix (b/strong/sup/a/br/p/ul/ol/li, safe words -> span.nb)
//  {{svg:path-prefix[|w|h]}} -> a live inline icon (first <svg> whose first path starts with the prefix), re-authored as currentColor
const fs=require('fs');const path=require('path');const cheerio=require('/app/node_modules/cheerio');
const d=__dirname;const root=path.resolve(d,'../../../..');
const LIVE=process.env.LIVE||path.join(root,'stardust/.work/de-modelle-transporter-html/live-1440.html');
const $=cheerio.load(fs.readFileSync(LIVE,'utf8'));
let h=fs.readFileSync(d+'/src.html','utf8');
const sym={};for(const f of [path.join(d,'../de-html/sprite.html'),d+'/sprite.html'])if(fs.existsSync(f))fs.readFileSync(f,'utf8').replace(/<symbol id="([^"]+)" viewBox="[^"]+">([\s\S]*?)<\/symbol>/g,(m,id,inner)=>{sym[id]=inner});
h=h.replace(/<use href="#([^"]+)"\/>/g,(m,id)=>{if(!sym[id])throw new Error('no symbol '+id);return sym[id]});
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/ /g,'&nbsp;');
const attr=t=>String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const clean=u=>(u||'').replace(/[?&]myDealerId=20315/,'');
const norm=t=>t.replace(/[\s ⁠]+/g,' ').trim();
// pictures by asset stem
const pics={};$('picture').each((i,p)=>{const imgs=$(p).find('source').map((j,s)=>s.attribs.srcset||s.attribs['data-srcset']||'').get().join(' ');const st=new Set([...imgs.matchAll(/volkswagenag\/([^?\s]+)\?/g)].map(m=>m[1]));for(const k of st)(pics[k]=pics[k]||[]).push(p)});
function pic(stem,k,cls,eager){const list=pics[stem];if(!list||!list[k])throw new Error('no picture '+stem+'~'+k);const p=list[k];
 const srcs=$(p).find('source').map((j,s)=>{const a=s.attribs;const ss=a.srcset||a['data-srcset'],sz=a.sizes||a['data-sizes'];return `<source${a.type?` type="${a.type}"`:''}${a.media?` media="${attr(a.media)}"`:''} srcset="${attr(ss)}"${sz?` sizes="${attr(sz)}"`:''}>`}).get().join('');
 const img=$(p).find('img')[0];const ls=$(p).find('source').last();const last=ls.attr('srcset')||ls.attr('data-srcset')||'';const fb=last.split(',').map(s=>s.trim().split(/\s+/)[0]).filter(Boolean).pop()||'';
 return `<picture>${srcs}<img${cls?` class="${cls}"`:''} src="${attr(fb)}" alt="${attr(img&&img.attribs.alt||'')}"${eager?'':' loading="lazy"'}></picture>`}
function img(stem,k,cls){const im=$('img').filter((i,x)=>(x.attribs.srcset||'').includes('/'+stem+'?'))[k];if(!im)throw new Error('no img '+stem);const a=im.attribs;return `<img${cls?` class="${cls}"`:''} src="${attr(a.src)}" srcset="${attr(a.srcset)}" sizes="${attr(a.sizes||'100vw')}" alt="${attr(a.alt||'')}" loading="lazy">`}
function src(stem,k){const p=(pics[stem]||[])[k];if(!p)throw new Error('no picture '+stem);const ls=$(p).find('source').last();const last=ls.attr('srcset')||ls.attr('data-srcset')||'';return attr(last.split(',').map(s=>s.trim().split(/\s+/)[0]).pop())}
function ser(el){if(el.type==='text')return esc(el.data.replace(/[ \t\r\n]+/g,' '));if(el.type!=='tag')return '';
 const n=el.name,c=el.attribs.class||'';if(['script','style','noscript','template'].includes(n))return '';
 if(n==='svg'){const tt=$(el).find('title').text();return $(el).closest('a').length?`<span class="ext"><svg width="14" height="11" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${tt?'<title>'+tt+'</title>':''}<use href="#i-external"/></svg></span>`:''}
 if(n==='button'){const t=norm($(el).text());return /^\d+$/.test(t)?`<button class="fn" type="button" aria-label="${attr(el.attribs['aria-label']||'')}">${t}</button>`:''}
 const inner=(el.children||[]).map(ser).join('');
 if(n==='br')return '<br>';
 if(n==='sup'){if($(el).find('button').length){const b=$(el).find('button').map((i,x)=>ser(x)).get().join('');return `<sup class="fn-sup">&#8288;${b}</sup>`}return `<sup>${inner}</sup>`}
 if(['b','strong','i','em','sub','p','ul','ol','li'].includes(n))return `<${n}>${inner}</${n}>`;
 if(n==='a')return `<a href="${attr(clean(el.attribs.href))}"><span>${inner}</span></a>`;
 if(/StyledSafeWord/.test(c))return `<span class="nb">${inner}</span>`;
 if(norm($(el).text())==='Öffnet einen externen Link'&&!$(el).find('svg').length)return '<span class="sr">Öffnet einen externen Link</span>';
 return inner}
function rich(tag,prefix,k){const hits=$(tag).filter((i,el)=>norm($(el).text()).startsWith(prefix)&&!$(el).children(tag).toArray().some(c=>norm($(c).text()).startsWith(prefix)));if(!hits[k])throw new Error(`no ${tag} "${prefix}" #${k} (have ${hits.length})`);
 return (hits[k].children||[]).map(ser).join('').replace(/ {2,}/g,' ').trim().replace(/<p> /g,'<p>').replace(/ <\/p>/g,'</p>')}
function svg(prefix,w,hh){const s=$('svg').filter((i,el)=>($(el).find('path').first().attr('d')||'').startsWith(prefix)).first();if(!s.length)throw new Error('no svg '+prefix);
 const vb=s.attr('viewBox')||s.attr('viewbox')||'0 0 24 24';const paths=s.find('path').map((i,p)=>{const a=p.attribs;return `<path d="${a.d}"${a['fill-rule']?` fill-rule="${a['fill-rule']}"`:''}${a['clip-rule']?` clip-rule="${a['clip-rule']}"`:''}/>`}).get().join('');
 return `<svg width="${w||24}" height="${hh||w||24}" viewBox="${vb}" aria-hidden="true" fill="currentColor">${paths}</svg>`}
h=h.replace(/\{\{pic:([^}|~]+)(?:~(\d+))?(?:\|([^}|]*))?(\|eager)?\}\}/g,(m,s,k,c,e)=>pic(s,+(k||0),c,!!e));
h=h.replace(/\{\{img:([^}|~]+)(?:~(\d+))?(?:\|([^}|]*))?\}\}/g,(m,s,k,c)=>img(s,+(k||0),c));
h=h.replace(/\{\{src:([^}~]+)(?:~(\d+))?\}\}/g,(m,s,k)=>src(s,+(k||0)));
h=h.replace(/\{\{in:([a-z0-9]+)~([^}~]+)(?:~(\d+))?\}\}/g,(m,t,p,k)=>rich(t,p,+(k||0)));
h=h.replace(/\{\{svg:([^}|]+)(?:\|(\d+))?(?:\|(\d+))?\}\}/g,(m,p,w,hh)=>svg(p,w,hh));
const M=require('./macros.cjs')({$,ser,pic,svg,attr,clean,norm});
h=h.replace(/\{\{m:([a-z]+)(?::([^}]+))?\}\}/g,(m,n,a)=>{if(!M[n])throw new Error('no macro '+n);return M[n](a)});
h=h.replace(/<use href="#([^"]+)"\/>/g,(m,id)=>{if(!sym[id])throw new Error('no symbol '+id);return sym[id]});
if(/\{\{/.test(h))throw new Error('unresolved '+h.match(/\{\{[^}]*\}\}/)[0]);
fs.writeFileSync(path.join(root,'stardust/prototypes/de-modelle-transporter-html-proposed.html'),h);console.log('built',h.length);
