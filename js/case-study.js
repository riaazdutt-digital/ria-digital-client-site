document.getElementById('mk').outerHTML=STAR;
const id=new URLSearchParams(location.search).get('id')||CASES[0].id;
const i=Math.max(0,CASES.findIndex(c=>c.id===id)); const c=CASES[i];
document.title=c.brand+' | Case study | Ria Dutta';
const num=String(c.num).padStart(2,'0');
const nl=(arr)=>`<ol class="nl">${arr.map((t,k)=>`<li><b>${String(k+1).padStart(2,'0')}</b><span>${t}</span></li>`).join('')}</ol>`;
const logo=LOGOF[c.id];
const sub=c.subtitle||`${c.short} \u00b7 ${c.platform}`;
const prev=CASES[i-1],next=CASES[i+1];
const cv=COVER[c.id]||{t:'logo'},cf='assets/logos/'+(cv.f||logo);
document.getElementById('cs').innerHTML=`
<div class="cs-ban" aria-hidden="true">${cv.t==='cover'||!cv.h?`<div class="cs-bi cv" style="--u:url(${cf})"><img src="${cf}" alt=""></div>`:`<div class="cs-bi lg" style="background-color:${cv.bg||'#fff'}"><div class="cs-vis"><img src="${cf}" alt="" style="height:calc(var(--vh) * ${(cv.h/164).toFixed(3)});translate:-${cv.x}% -${cv.y}%"></div></div>`}</div>
<a class="all" href="/projects"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>All projects</a>
<div class="kick"><img src="assets/logos/${logo}" alt="" style="object-fit:${(COVER[c.id]&&COVER[c.id].t==='cover')?'cover':'contain'};padding:${(COVER[c.id]&&COVER[c.id].t==='cover')?0:3}px"><span>Case study ${num} \u00b7 ${c.platform} \u00b7 ${c.brand}</span></div>
<header class="cs-top"><h1>${c.headline}</h1><p class="st">${sub}</p>
 <p class="ob"><b>Campaign objective:</b> ${c.objective||''}</p>
 <a class="btn btn-o" href="${c.url}" target="_blank" rel="noopener noreferrer">${c.store} <svg class="lnk" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg></a></header>
<div class="kp">${c.tiles.map(t=>`<div><small>${t.label}</small><b>${t.value}</b>${t.sub?`<em>${t.sub}</em>`:''}</div>`).join('')}</div>
<section class="panel">
 <div class="tabs" role="tablist"><button class="tab on" data-p="ch">Challenge</button><button class="tab" data-p="se">Strategy &amp; execution</button><button class="tab" data-p="rs">Results &amp; impact</button></div>
 <div class="pane on" id="p-ch"><h2>Challenge</h2><div class="ch">${c.challenge.map(p=>`<p>${p}</p>`).join('')}</div></div>
 <div class="pane" id="p-se"><h2>Strategy &amp; execution</h2><div class="two"><div class="s"><h5>Strategy</h5>${nl(c.strategy)}</div><div class="e"><h5>${c.execLabel||'Execution'}</h5>${nl(c.execution)}</div></div></div>
 <div class="pane res" id="p-rs"><h2>Results &amp; impact</h2>${nl(c.results)}<div class="take"><small>Key takeaway</small><p>${c.takeaway||''}</p></div></div>
</section>
<section class="evid"><div class="eyebrow">Campaign performance evidence</div>
 <figure><img src="assets/evidence/${c.id}.jpg" alt="${c.brand} campaign dashboard screenshot">${c.caption?`<figcaption>${c.caption}</figcaption>`:''}</figure></section>
<div class="nextrow">${prev?`<a href="/case-study?id=${prev.id}">\u2190 ${prev.brand}</a>`:'<span></span>'}${next?`<a href="/case-study?id=${next.id}">${next.brand} \u2192</a>`:''}</div>`;
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;
 document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t===b));
 document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id==='p-'+b.dataset.p));});
