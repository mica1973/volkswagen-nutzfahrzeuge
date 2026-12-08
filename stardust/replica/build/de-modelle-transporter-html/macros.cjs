// repeated-unit generators: re-author each unit's content (texts, hrefs, renditions) from the captured live DOM into the replica markup
module.exports=function(ctx){const {$,ser,pic,svg,attr,clean,norm}=ctx;
 const R=el=>(el.children||[]).map(ser).join('').replace(/ {2,}/g,' ').trim();
 const stemOf=p=>{const m=($(p).find('source').map((j,s)=>(s.attribs.srcset||s.attribs['data-srcset']||'')).get().join(' ')).match(/volkswagenag\/([^?\s]+)\?/);return m&&m[1]};
 const picFor=(el,cls,eager)=>{const p=$(el).find('picture').first();if(!p.length)return '';const st=stemOf(p[0]);const all=$('picture').filter((i,x)=>($(x).find('source').map((j,s)=>s.attribs.srcset||s.attribs['data-srcset']||'').get().join(' ')).includes('volkswagenag/'+st+'?'));return pic(st,all.index(p[0]),cls,eager)};
 const chev='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><use href="#i-chevrondown"/></svg>';
 const M={};
 // content slider (filters, count, arrows, lentils, slides)
 M.slider=id=>{const sec=$('#contentSlider'+id);if(!sec.length)throw new Error('no slider '+id);
  const chips=sec.find('ul[aria-label=Filter] button');let o=`<section class="cs${chips.length?'':' cs--nochips'}" aria-label="Karussell" role="region" id="contentSlider${id}">`;
  if(chips.length){o+='<div class="cs__top"><ul class="cs__chips" aria-label="Filter" role="list">';
   chips.each((i,b)=>{o+=`<li><button class="cs__chip${i===0?' is-sel':''}" type="button" data-testid="${attr(b.attribs['data-testid']||'')}"${i===0?' data-selected="true"':''}>${$(b).find('svg').length?(i===0?'<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><use href="#i-check12"/></svg>':'<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor"><use href="#i-plus12"/></svg>'):''}<span>${norm($(b).text())}</span></button></li>`});
   const cnt=norm(sec.find('span:has(> strong)').first().find('strong').text())||'';o+=`</ul><span class="sr">${cnt} Details</span><span class="cs__count" aria-hidden="true"><strong>${cnt}</strong> Details</span></div>`}
  const slides=sec.find('div[role=group][id*=__slide-]');
  o+='<div class="cs__body"><div class="lentils cs__lentils"><div class="lentils__pill"><div class="lentils__row">'+slides.map((i)=>`<button class="lentil" type="button" role="radio" aria-checked="${i===0}" aria-label="carousel slide  ${i+1}"></button>`).get().join('')+'</div></div></div>';
  o+='';const arrows='<div class="cs__arrows"><button class="cs__arrow" type="button" aria-label="Zum vorherigen Inhalt" disabled><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><use href="#i-chevronleft"/></svg></button><button class="cs__arrow" type="button" aria-label="Zum nächsten Inhalt"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><use href="#i-chevronright"/></svg></button></div>';
  o=o.replace(/^(<section[^>]*>)/,'$1'+arrows);
  o+='<div class="cs__track">';
  slides.each((i,s)=>{const a=$(s).find('a[href]').first();const href=attr(clean(a.attr('href')));const h3=$(s).find('h3')[0];
   o+=`<div class="cs__slide" role="group" id="${attr(s.attribs.id)}"><div class="cs__card"><div class="cs__media"><div class="cs__btnwrap"><a class="cs__open" href="${href}" aria-hidden="true" tabindex="-1">${svg('M20.671 1.664',24)}</a></div><a class="cs__img" href="${href}" aria-hidden="true" tabindex="-1">${picFor(s)}</a></div>`+
    `<a class="cs__title" href="${href}"><h3 class="t-h4l rt"><span>${R(h3)}</span></h3></a></div></div>`});
  return o+'</div></div></section>'};
 // highlight feature accordion (sticky media left, items right)
 M.hf=id=>{const sec=$('#'+id).parent();const heads=sec.find('button[id$=_head]');let o='<div class="hf">';
  const firstBody=sec.find('[id$=_body]').first();
  o+=`<div class="hf__mobgal" aria-label="Mediengalerie" role="group">${picFor(firstBody)}</div><div class="hf__spacer"></div><div class="hf__list">`;
  heads.each((i,hd)=>{const bid=hd.attribs.id.replace(/_head$/,'_body');const body=sec.find('#'+bid);const open=body.attr('aria-hidden')==='false';
   const h3=body.find('h3')[0];const ps=body.find('p').filter((j,p)=>!$(p).parents('p').length);
   const ctas=body.find('a[href]').filter((j,a)=>!$(a).parents('p').length);
   const btn=ctas.map((j,a)=>{const cls=a.attribs.class||'';const t=norm($(a).text());return /cSNABc/.test(cls)?`<a class="btn btn--primary" href="${attr(clean(a.attribs.href))}"><span>${t}</span></a>`:`<a class="tlink t-body" href="${attr(clean(a.attribs.href))}"><span><span>${t}</span></span></a>`}).get().join('');
   o+=`<div class="hf__item${open?' is-open':''}"><button class="hf__head" type="button" id="${attr(hd.attribs.id)}" aria-expanded="${open}" aria-controls="${attr(bid)}"><span class="t-body"><b>${norm($(hd).text())}</b></span><span class="hf__chev">${chev}</span></button>`+
    `<div class="hf__body" id="${attr(bid)}" role="region"${open?'':' hidden'}><div class="hf__inner"><div class="hf__img" aria-label="Mediengalerie" role="group"><div class="hf__sticky">${picFor(body)}</div></div>`+
    `<h3 class="t-h2 rt"><span>${R(h3)}</span></h3><div class="hf__copy"><div class="t-body rt">${ps.map((j,p)=>'<p>'+R(p)+'</p>').get().join('')}</div>${btn?`<div class="hf__btns">${btn}</div>`:''}</div></div></div></div>`});
  return o+'</div></div>'};
 // custom-solutions feature app (settled DOM of the reference session)
 M.csol=()=>{const root=$('#sectiongroup_122092340_featureappsection_17').parent();const h2=root.find('h2')[0];let pp=root.find('[data-testid=cspfa_Texts_Static_ID391]');if(!norm(pp.text()))pp=pp.next();const p=pp[0];
  const txt=(C,id)=>{let e=C.find(`[data-testid=${id}]`).first();if(e.length&&!norm(e.text()))e=e.next();return norm(e.text())};
  let cards=root.find('[data-testid^=cspfa_Conversion_]').filter((i,e)=>/^cspfa_Conversion_\d+$/.test(e.attribs['data-testid'])).toArray();
  /* the source shows its conversions in random order ("Zufallsprinzip"); the reference session's third card carried the availability badge — the settled set keeps one such card visible */
  const bi=cards.findIndex(c=>$(c).find('[data-testid=cspfa_Text_TextsStatic_ID359]').length);if(bi>2){const [b]=cards.splice(bi,1);cards.splice(2,0,b)}
  let o=`<div class="cso"><div class="cso__head"><div class="cso__h"><div class="t-h2 rt">${R(h2)}</div></div><div class="cso__lead"><div class="t-body">${R(p)}</div></div></div><div class="cso__list">`;
  cards.forEach(c=>{const C=$(c);const cert=C.find('[data-testid=cspfa_Text_TextsStatic_ID800]').length;
   const img=C.find('img').filter((j,x)=>/customized-solution/.test(x.attribs.src||''))[0];
   const bases=C.find('[data-testid^=cspfa_Text_TextsDynamic_ID87_vehicleBase]').map((j,b)=>`<li>${svg('M3.334 5.668',24)}<span>${norm($(b).text())}</span></li>`).get().join('');
   const badge=C.find('[data-testid=cspfa_Text_TextsStatic_ID359]');
   const specs=[['ID360','ID92'],['ID361','ID93'],['ID379','ID102']].map(([k,v])=>{const kk=C.find(`[data-testid=cspfa_Text_TextsStatic_${k}]`);if(!kk.length)return '';return `<dt>${norm(kk.text())}</dt><dd>${norm(C.find(`[data-testid=cspfa_Text_TextsDynamic_${v}]`).text())}</dd>`}).join('');
   const st=C.find('[data-testid=cspfa_Text_TextsDynamic_ID179_status]').text();const pa=C.find('[data-testid=cspfa_Text_TextsDynamic_ID179]').text();
   o+=`<article class="cso__card${cert?'':' cso__card--plain'}">`+(cert?`<div class="cso__bar"><span class="cso__ok">${svg('M5.424 5.852',12)}<span>Geprüftes Fahrzeug</span></span><span class="cso__pill"><span>mit UBB</span>${svg('M10.67 6c0',12)}<span class="cso__tip" role="tooltip">${norm(C.find('[data-testid=cspfa_Text_TextsStatic_ID743]').text())}</span></span></div>`:'')+
    `<div class="cso__img"><img src="${attr(img?img.attribs.src:'')}" alt="${attr(img&&img.attribs.alt||'')}" loading="lazy"></div><div class="cso__body"><ul class="cso__bases">${bases}</ul>`+
    `<div class="cso__t"><h3 class="t-h4">${norm(C.find('h3').text())}</h3></div><div class="cso__pr"><div class="t-body">${txt(C,'cspfa_Text_TextsStatic_ID739')}</div></div>`+
    (badge.length?`<div class="cso__badges"><div class="cso__badge"><div>${norm(badge.text())}</div></div></div>`:'')+
    `<div class="cso__sp"><dl class="cso__specs">${specs}</dl></div></div><div class="cso__foot"><div class="cso__partner"><span class="cso__pico">${svg('M12 7.9c',24)}</span><div><div class="cso__pt"><b>${norm(st)}</b><b>${norm(pa)}</b><button class="cso__info" type="button" title="Mehr Informationen" aria-label="Weitere Informationen zum Volkswagen Nutzfahrzeuge Partnersystem">${svg('M10.67 6c0',12)}</button></div><span class="t-body">${norm(C.find('[data-testid=cspfa_Text_TextsDynamic_ID80]').text())}</span></div></div>`+
    `<button class="btn btn--primary cso__cta" type="button"><span>Zur Umbaulösung</span></button></div></article>`});
  return o+`</div><div class="cso__all"><button class="btn btn--primary" type="button"><span>Zu allen Umbaulösungen</span></button></div></div>`};
 // 360 visualizer (settled first frame + option rows); icons re-authored from the live buttons
 const svgOf=(el,w,h)=>{const s=$(el).find('svg').first();if(!s.length)return '';const vb=s.attr('viewBox')||'0 0 24 24';
  return `<svg width="${w||s.attr('width')||24}" height="${h||s.attr('height')||24}" viewBox="${vb}" aria-hidden="true" fill="currentColor">${s.find('path').map((i,p)=>`<path d="${p.attribs.d}"${p.attribs['fill-rule']?` fill-rule="${p.attribs['fill-rule']}"`:''}${p.attribs['clip-rule']?` clip-rule="${p.attribs['clip-rule']}"`:''}/>`).get().join('')}</svg>`};
 M.viz=()=>{const root=$('#sectiongroup_5024314_featureappsection_84').parent();const main=root.find('[data-testid=Visualizer_Degree_Image_0]')[0];
  const B=t=>root.find(`[data-testid=${t}]`)[0];
  const optBtns=kind=>root.find(`button[data-testid^=${kind}_Option_]`);
  const opts=kind=>optBtns(kind).map((i,b)=>{const im=$(b).find('img')[0];return `<button class="viz__opt${i===0?' is-sel':''}" type="button" aria-label="${attr(b.attribs['aria-label']||'')}"><img src="${attr(im?im.attribs.src:'')}" alt="" loading="lazy"><span class="viz__tick">${svgOf(b,10,10)}</span></button>`}).get().join('');
  const nav=kind=>{const row=optBtns(kind).first().parent();const all=row.parent().find('button').filter((i,x)=>!/_Option_/.test(x.attribs['data-testid']||''));
   const prev=all.filter((i,x)=>/^M9 \.94/.test($(x).find('path').first().attr('d')||'')).first();const next=all.filter((i,x)=>/^M9 6a1\.7/.test($(x).find('path').first().attr('d')||'')).first();
   return [`<span class="viz__fade viz__fade--l"><button class="viz__nav" type="button" aria-label="Show previous options">${svgOf(prev,12,12)}</button></span>`,`<span class="viz__fade viz__fade--r"><button class="viz__nav" type="button" aria-label="Show more options">${svgOf(next,12,12)}</button></span>`]};
  const first=k=>optBtns(k).first().attr('aria-label')||'';
  const sel=root.find('select option').map((i,op)=>`<option${i===0?' selected':''}>${norm($(op).text())}</option>`).get().join('');
  const [cl,cr]=nav('color'),[rl,rr]=nav('rim');
  return `<div class="viz"><div class="viz__stage" aria-label="Car viewer"><img src="${attr(main?main.attribs.src:'')}" alt="${attr(main&&main.attribs.alt||'')}" loading="lazy">`+
   `<div class="viz__hint" aria-hidden="true"><svg class="viz__ring" viewBox="0 0 720 40" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M220 36 Q 20 33 2 20 Q 20 6 360 4 Q 700 6 718 20 Q 700 33 500 36"/><path d="M228 31 l-9 5 9 5" /><path d="M492 31 l9 5 -9 5"/></svg><span>Ziehen zum Drehen</span></div>`+
   `<div class="viz__dis"><button type="button" aria-label="Schließe den Disclaimer">${svgOf(B('Visualizer_Disclaimer_Close_Button'))}</button></div>`+
   `<button class="viz__int" type="button" aria-label="Zum Interieur wechseln">${svgOf(B('Visualizer_Interior_Toggle_Button'))}</button>`+
   `<div class="viz__a11yw"><div class="viz__a11ybar">${['Visualizer_A11y_Zoom_In','Visualizer_A11y_Zoom_Out','Visualizer_A11y_Rotate_Left','Visualizer_A11y_Rotate_Right'].map(t=>{const x=B(t);return `<button type="button" aria-label="${attr(x?x.attribs['aria-label']:'')}">${svgOf(x,5,5)}</button>`}).join('')}</div>`+
   `<button class="viz__a11y" type="button" aria-label="Display accessibility buttons">${svgOf(B('Visualizer_A11y_Controls_Toggle'))}</button></div></div>`+
   `<div class="viz__bar"><div class="viz__grp"><div class="viz__rowwrap">${cl}<div class="viz__row">${opts('color')}</div>${cr}</div><div class="viz__lbl"><b>Farben</b><span>${first('color')}</span></div></div>`+
   `<div class="viz__grp"><div class="viz__rowwrap">${rl}<div class="viz__row">${opts('rim')}</div>${rr}</div><div class="viz__lbl"><b>Felgen</b><span>${first('rim')}</span></div></div>`+
   `<label class="viz__model"><span>Model: Der Transporter Kasten</span><select>${sel}</select></label><button class="viz__discl" type="button" aria-label="Zeige den Disclaimer">${svgOf(B('Visualizer_Header_Title_Disclaimer_Button')||root.find('[data-testid^=Visualizer_Header_Title_Disclaimer]')[0])}</button></div></div>`};
 // footer disclaimers
 const RP=el=>{$(el).find('span').each((i,t)=>{if(!(t.children||[]).length)$(t).replaceWith('QQBRQQ')});return R(el).replace(/ ?QQBRQQ ?/g,'<br>')};
 M.discl=()=>{const s=$('footer section:has(h2:contains(Disclaimer))');return s.find('ol').map((i,ol)=>'<ol>'+$(ol).children('li').map((j,li)=>{const k=$(li).children();return `<li><span>${norm($(k[0]).text())}</span><div>${RP(k[1])}</div></li>`}).get().join('')+'</ol>').get().join('\n     ')};

 // editorial teasers (3 columns desktop + mobile carousel), disclaimer overlay where the source shows one
 M.et=id=>{const s=$('#'+id).parent();const car=s.find('[data-testid=simple-carousel]');
  const items=s.find('a[class*=StyledImageLink]').filter((i,a)=>!$(a).closest('[data-testid=simple-carousel]').length);
  const data=items.map((i,a)=>{const href=attr(clean(a.attribs.href));const ov=$(a).find('[data-testid=disclaimers-overlay]');
   const refs=$(a).find('span[class*=StyledImageDisclaimerReferences]');
   let wrap=$(a).parent();while(wrap.length&&!wrap.find('h3').length)wrap=wrap.parent();const kick=wrap.find('a').filter((j,x)=>x!==a&&!$(x).find('h3').length).first();const h3=wrap.find('h3')[0];
   let discl='';if(ov.length){discl=`<div class="discl"><div class="discl__scroll"><div class="discl__body"><section>${ov.find('ol').map((j,ol)=>'<ol>'+$(ol).children('li').map((k,li)=>{const c=$(li).children();return `<li><span>${norm($(c[0]).text())}</span><div>${R(c[1])}</div></li>`}).get().join('')+'</ol>').get().join('')}</section></div></div><button class="discl__close" type="button" aria-label="Fußnote schließen"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><use href="#i-close"/></svg></button></div>`}
   const rf=refs.length?`<span class="media__refs"><span>${refs.find('span[aria-label]').map((j,x)=>`<span aria-label="${attr(x.attribs['aria-label'])}">${norm($(x).text())}</span>`).get().join(',')}</span></span>`:'';
   return {href,pic:picFor(a),discl,rf,kick:norm(kick.text()),h3:R(h3)}}).get();
  const col=(d,mob)=>(d.discl?`<div class="et__img media"><a href="${d.href}"${mob?' tabindex="-1"':''}>${d.pic}</a>${d.rf}${d.discl}</div>`:`<a class="et__img" href="${d.href}" aria-hidden="true" tabindex="-1">${d.pic}</a>`)+
   `<div class="et__kicker"><a class="tlink tlink--plain t-body" href="${d.href}"${mob?' tabindex="-1"':''}><span><span>${d.kick}</span></span></a></div><a class="et__title" href="${d.href}"${mob?' tabindex="-1"':''}><h3 class="t-h3 rt"><span>${d.h3}</span></h3></a>`;
  return `<div class="et"><div class="et__desk"><div class="et__cols">${data.map(d=>`<div class="et__col">${col(d)}</div>`).join('')}</div></div>`+
   `<div class="et__mob" aria-label="Mediengalerie" role="group"><div class="et__track">${data.map((d,i)=>`<div class="et__slide" aria-hidden="${i>0}">${col(d,true)}</div>`).join('')}</div>`+
   `<div class="lentils"><div class="lentils__pill"><div class="lentils__row">${data.map((d,i)=>`<button class="lentil" type="button" role="radio" aria-checked="${i===0}" aria-label="carousel slide  ${i+1}"></button>`).join('')}</div></div></div></div></div>`};

 M.emvcopy=()=>$('#e-modell-vorteile').parent().find('p').map((i,p)=>'<p>'+R(p)+'</p>').get().join('');
 // expand-collapse tiles (canon .xc)
 M.xc=id=>{const s=$('#'+id).parent();return '<ul class="xc">'+s.find('ul').first().children('li').map((i,li)=>{const L=$(li);const h3=L.find('h3')[0];
  const body=L.find('[class*=richtextFullElement]').map((j,r)=>'<div class="t-body rt">'+$(r).find('p').map((k,p)=>'<p>'+R(p)+'</p>').get().join('')+'</div>').get().join('');
  const links=L.find('[class*=linkElement] a').map((j,a)=>`<div><a class="tlink t-body" href="${attr(clean(a.attribs.href))}"${a.attribs.title?` title="${attr(a.attribs.title)}"`:''}><span><span>${norm($(a).find('span[class*=dwHNpX]').first().text()||$(a).text())}</span>${$(a).find('svg').length?'<span class="ext"><svg width="14" height="11" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><title>Öffnet einen externen Link</title><use href="#i-external"/></svg></span>':''}</span></a></div>`).get().join('');
  return `<li><div class="xc__media media">${picFor(li)}</div><div class="xc__head"><h3 class="t-h3 rt"><span>${R(h3)}</span></h3></div>`+
   `<div class="xc__area"><div class="xc__btnbox"><div class="xc__fade"></div><div class="xc__line"></div><button class="xc__btn" type="button" aria-label="Inhalt ausklappen" aria-expanded="false"><span><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><use href="#i-chevrondown"/></svg></span></button></div>`+
   `<div class="xc__content">${body}${links}</div></div></li>`}).get().join('')+'</ul>'};
 return M};
