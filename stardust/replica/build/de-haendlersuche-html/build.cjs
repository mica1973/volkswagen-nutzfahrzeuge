// assemble the de-haendlersuche-html prototype (unique / app-shell archetype: dealer search map). Header + footer as the
// de-rechtliches-impressum-html build (identical live chrome); the dealer-search feature app ships its settled DOM as
// content (geo-resolved dealer ABB Autohaus Görlitz selected, map at zoom 18); map tiles are the live Google raster
// tiles referenced as URLs (dynamic-features #12 dealer-map: media-as-url), laid out on the captured 6×4 tile grid.
const fs=require('fs');const d=__dirname;const SLUG='de-haendlersuche-html';
const page=JSON.parse(fs.readFileSync(d+`/../../../current/pages/${SLUG}.json`,'utf8'));
let h=fs.readFileSync(d+'/src.html','utf8');
const sprite=fs.readFileSync(d+'/../de-html/sprite.html','utf8');const sym={};
sprite.replace(/<symbol id="([^"]+)" viewBox="[^"]+">([\s\S]*?)<\/symbol>/g,(m,id,inner)=>{sym[id]=inner});
const esc=s=>s.replace(/&(?!(amp|nbsp|lt|gt|quot);)/g,'&amp;').replace(/"/g,'&quot;');
// tile grid as captured at 1440 (zoom 18): columns x 141968…141973 from left -50, rows y 87557…87560 from top -231
// (relative to the map box); column 141968 was served at map version 805572966, the others at 805573038.
const tile=(x,y,v)=>`https://maps.googleapis.com/maps/vt?pb=!1m5!1m4!1i18!2i${x}!3i${y}!4i256!2m3!1e0!2sm!3i${v}!3m18!2sde-DE!3sDE!5e18!12m5!1e68!2m2!1sset!2sRoadmap!4e2!12m3!1e37!2m1!1ssmartmaps!12m4!1e26!2m2!1sstyles!2zcy50OjMzfHMuZTpsfHAudjpvZmY!4e0!5m1!1e3!23i46991212!23i47054750`;
// emitted in the live DOM order (the map library's load order: centre outwards) so image pairing stays by order
const order=[[3,2],[2,2],[3,1],[2,1],[4,1],[4,2],[4,3],[3,3],[1,2],[1,3],[2,3],[3,0],[1,0],[4,0],[5,0],[1,1],[2,0],[5,2],[5,1],[5,3],[0,3],[0,2],[0,1],[0,0]];
const tiles=[];for(const [c,r] of order){const x=141968+c,y=87557+r,v=x===141968?805572966:805573038;
  tiles.push(`    <img src="${esc(tile(x,y,v))}" alt="" width="256" height="256" style="left:${-50+256*c}px;top:${-231+256*r}px" decoding="async">`)}
const star='<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><use href="assets/icons/StarFilled/small.svg#main"/></svg>';
h=h.replace('{{tiles}}',tiles.join('\n')).replace('{{stars}}','<div class="hs-stars__row">'+Array(5).fill(`<span>${star}</span>`).join('')+'</div>');
h=h.replace('{{title}}',esc(page.title)).replace(/\{\{desc\}\}/g,esc(page.description)).replace('{{ogtitle}}',esc(page.og.title)).replace('{{ogimage}}',esc(page.og.image));
h=h.replace('{{sprite}}\n','');
h=h.replace(/<use href="#([^"]+)"\/>/g,(m,id)=>{if(!sym[id])throw new Error('no symbol '+id);return sym[id]});
if(/\{\{/.test(h))throw new Error('unresolved '+h.match(/\{\{[^}]*\}\}/)[0]);
fs.writeFileSync(d+`/../../../prototypes/${SLUG}-proposed.html`,h);console.log('built',h.length);
