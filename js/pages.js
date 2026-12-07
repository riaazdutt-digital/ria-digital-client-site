// homepage style layout and motion for the inner pages
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const make=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;if(html)e.innerHTML=html;return e};
const mk2=$('#mk2');if(mk2&&typeof STAR!=='undefined')mk2.outerHTML=STAR;

/* case study: periwinkle hero, ribbon of results, then banded sections */
const cs=$('#cs');
if(cs&&cs.children.length){
  const g=s=>cs.querySelector(':scope>'+s),hero=make('div','pg-hero'),area=make('div','pg-area'),tags=make('div','pg-tags','<div class="pg-list">'+$('#pg-tags').innerHTML+'</div>'),col=make('div','wrap cs-hero');
  tags.setAttribute('aria-hidden','true');
  ['.all','.kick','.cs-top'].forEach(s=>{const e=g(s);if(e)col.appendChild(e)});
  area.append(tags,col);hero.appendChild(area);
  const items=[...cs.querySelectorAll('.kp>div')].map(d=>'<span>'+d.querySelector('b').textContent+' '+d.querySelector('small').textContent+'</span>').join('');
  const tick=make('div','ticker pg-tick','<div class="ticker-track">'+items.repeat(8)+'</div>');tick.setAttribute('aria-hidden','true');hero.appendChild(tick);
  cs.before(hero);
  [['.kp',''],['.panel','b-lav'],['.evid',''],['.nextrow','b-slim']].forEach(([s,c])=>{const e=g(s);if(!e)return;const band=make('div','pg-band '+c),w=make('div','pg-col');band.id='band-'+s.slice(1);e.before(band);band.appendChild(w);w.appendChild(e)});
}

/* floating platform tags (same movement as the homepage) */
(()=>{const area=$('.pg-area');if(!area)return;
const layer=area.querySelector('.pg-tags'),els=[...layer.querySelector('.pg-list').children];
const LOOP=18,WIDE=[[.14,.38],[.39,.88],[.63,.63],[.86,.13],[.14,.63],[.39,.13],[.63,.88],[.86,.38]];
const SLIM=[[0,0,0,.40],[0,1,0,.65],[0,0,1,.90],[0,1,1,.15],[1,0,0,.65],[1,1,0,.40],[1,0,1,.15],[1,1,1,.90]];
const tags=els.map((el,i)=>{el.classList.add('tg');return {el,i,rot:[-4,3,-2,4,3,-4,2,-3][i%8]}});
let W=0,H=0,clock=0,last=null,raf=0,seen=true;
const smooth=p=>{p=p<0?0:p>1?1:p;return p*p*(3-2*p)};
function draw(){tags.forEach(t=>{const u=still?.45:(clock/LOOP+t.ph)%1,d=t.from+(t.to-t.from)*(1-Math.pow(1-u,1.5)),x=t.right?W-t.w-d:d,o=still?1:smooth(u/.22)*smooth((1-u)/.34);
  t.el.style.translate=x.toFixed(1)+'px '+t.y.toFixed(1)+'px';t.el.style.rotate=t.rot*(innerWidth>=1060?1:.4)+'deg';t.el.style.setProperty('--in',o.toFixed(3));t.el.style.visibility=o<.02?'hidden':'visible'})}
function layout(){W=area.clientWidth;H=area.clientHeight;const wide=innerWidth>=1060,col=area.querySelector('.wrap').offsetWidth,side=Math.max((W-col)/2,150),band=parseFloat(getComputedStyle(area).paddingTop)||90;
  tags.forEach(t=>{const w=t.el.offsetWidth,h=t.el.offsetHeight;t.w=w;let cy,reach;
    if(wide){t.right=t.i>=4;cy=H*WIDE[t.i][0];t.ph=WIDE[t.i][1];reach=side-w-14}
    else{const s=SLIM[t.i];t.right=!!s[1];t.ph=s[3];cy=(s[0]?H-band:0)+band*(s[2]?.70:.30);reach=W/2-w-6}
    t.y=cy-h/2;t.from=-w*.7;t.to=Math.max(reach,6)});draw()}
function loop(now){raf=0;if(!seen||document.hidden){last=null;return}if(last!==null)clock+=Math.min((now-last)/1000,.1);last=now;draw();raf=requestAnimationFrame(loop)}
const go=()=>{if(!still&&seen&&!raf&&!document.hidden){last=null;raf=requestAnimationFrame(loop)}};
layer.classList.add('on');layout();addEventListener('resize',layout);addEventListener('load',layout);
if('ResizeObserver'in window)new ResizeObserver(layout).observe(area);
document.fonts&&document.fonts.ready.then(layout);
if(!still){new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;go()}).observe(area);document.addEventListener('visibilitychange',go);go()}
})();

/* services: one row open at a time */
const rows=$$('.pg-services .svx-row');
rows.forEach(row=>{const b=row.querySelector('button');b.addEventListener('click',()=>{const open=!row.classList.contains('open');
  rows.forEach(r=>{r.classList.toggle('open',r===row&&open);r.querySelector('button').setAttribute('aria-expanded',r===row&&open)})})});

/* sliding underline for the case study tabs */
const tabs=$('.pg-case .tabs');
if(tabs){const ink=make('span','pg-ink');ink.setAttribute('aria-hidden','true');tabs.appendChild(ink);
  const place=()=>{const b=tabs.querySelector('.tab.on');ink.style.width=b.offsetWidth+'px';ink.style.translate=b.offsetLeft+'px '+(b.offsetTop+b.offsetHeight-4)+'px'};
  tabs.addEventListener('click',()=>requestAnimationFrame(place));addEventListener('resize',place);addEventListener('load',place);document.fonts&&document.fonts.ready.then(place);place()}

/* zero-risk check: build the WhatsApp message from the form */
const f=$('#td-focus'),l=$('#td-link'),a=$('#td-go');
if(f){const up=()=>{const link=l.value.trim();l.placeholder=f.selectedIndex?'Paste your website or store link':'Paste your Amazon Store link';
    a.href='https://wa.me/918777759725?text='+encodeURIComponent("Hi Ria, I'd like a free check of my ads (Focus: "+f.value+")."+(link?' My store or website link: '+link:''))};
  f.addEventListener('change',up);l.addEventListener('input',up);l.addEventListener('keydown',e=>{if(e.key==='Enter')a.click()});up()}

/* menu capsule, round badges and margin doodles */
const B=document.body.classList;
const PG=B.contains('pg-services')?{seals:['#extras','#teardown'],last:'#contact h2',doodles:[['#services','ring','93%','12%',58,'#9191F2',.8],['#services','star','3%','55%',40,'#5A3FD6',-.9],['#extras','flower','94%','8%',66,'#9191F2',-.7],['#teardown','flower','3%','16%',70,'#9191F2',.8],['#teardown','star','94%','74%',48,'#5A3FD6',-.8]]}
 :B.contains('pg-projects')?{seals:['#teardown'],last:'#contact h2',doodles:[['#teardown','star','94%','74%',48,'#5A3FD6',-.8]]}
 :B.contains('pg-case')?{seals:['#band-panel','#teardown'],last:'#contact h2',doodles:[['#band-kp','star','8%','30%',40,'#5A3FD6',.8],['#band-panel','flower','6%','14%',72,'#9191F2',-.7],['#band-evid','ring','90%','20%',64,'#9191F2',.6],['#teardown','star','94%','74%',48,'#5A3FD6',-.8]]}
 :{seals:['#sm-brands','#sm-content','#sm-grids','#sm-ads','#teardown'],last:'#sm-contact h2',doodles:[['#sm-about','flower','3%','12%',74,'#9191F2',.9],['#sm-about','star','93%','10%',38,'#5A3FD6',-.6],['#sm-content','ring','94%','8%',60,'#9191F2',.7],['#teardown','star','94%','74%',48,'#5A3FD6',-.8]]};
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer: fine)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const el=(cls,html)=>{const e=document.createElement('div');e.className=cls;e.setAttribute('aria-hidden','true');if(html)e.innerHTML=html;return e};
const cl=v=>v<0?0:v>1?1:v;

/* 1. capsule that slides behind the menu */
const ul=$('.nav ul');
if(ul){const pill=document.createElement('li');pill.className='nav-pill';pill.setAttribute('aria-hidden','true');ul.prepend(pill);ul.classList.add('has-pill');
  const links=[...ul.querySelectorAll('a')];let hov=null;
  const place=()=>{const a=hov||links.find(x=>x.classList.contains('on'));links.forEach(x=>x.classList.toggle('at',x===a));
    if(!a||!a.offsetWidth){pill.style.opacity=0;return}
    pill.style.opacity=1;pill.style.width=a.offsetWidth+22+'px';pill.style.translate=a.offsetLeft-11+'px 0'};
  links.forEach(a=>{a.addEventListener('pointerenter',()=>{hov=a;place()});a.addEventListener('focus',()=>{hov=a;place()});a.addEventListener('blur',()=>{hov=null;place()})});
  ul.addEventListener('pointerleave',()=>{hov=null;place()});
  const mo=new MutationObserver(m=>{if(m.some(x=>x.target.tagName==='A'&&(x.oldValue||'').split(' ').includes('on')!==x.target.classList.contains('on')))place()});
  links.forEach(a=>mo.observe(a,{attributes:true,attributeFilter:['class'],attributeOldValue:true}));
  addEventListener('resize',place);document.fonts&&document.fonts.ready.then(place);place()}

/* 3. round badges that turn where sections meet */
const STAR='<svg viewBox="0 0 100 100"><path d="M50 14C54 36 64 46 86 50C64 54 54 64 50 86C46 64 36 54 14 50C36 46 46 36 50 14Z"/></svg>';
const seals=PG.seals.map((s,i)=>{const sec=$(s);if(!sec)return null;const b=el('seal s'+i,STAR);sec.prepend(b);sec.classList.add('has-seal');return b}).filter(Boolean);

/* 4. doodles in the margins */
const ART={flower:'<svg viewBox="0 0 100 100">'+[0,45,90,135,180,225,270,315].map(a=>'<ellipse cx="50" cy="23" rx="11" ry="21" transform="rotate('+a+' 50 50)"/>').join('')+'<circle class="c" cx="50" cy="50" r="14"/></svg>',
  star:STAR,ring:'<svg viewBox="0 0 100 100"><circle class="o" cx="50" cy="50" r="40"/></svg>',
  wave:'<svg viewBox="0 0 100 100"><path class="o" d="M6 60C20 30 34 30 48 55S78 80 94 44"/></svg>'};
const DOODLES=PG.doodles;
const doods=DOODLES.map(([s,k,x,y,size,col,sp])=>{const sec=$(s);if(!sec)return null;const d=el('doodle d-'+k,ART[k]);
  Object.assign(d.style,{left:x,top:y,width:size+'px',height:size+'px',color:col});sec.append(d);sec.classList.add('has-doodle');d._sp=sp;return d}).filter(Boolean);

/* 5. finale: the words of the last heading come together */
const last=$(PG.last);let bits=[];
if(last){const hi=last.querySelector('.mk-hi');
  [...last.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const s=document.createElement('span');s.className='bit';s.textContent=w;f.append(s)});n.replaceWith(f)});
  if(hi)hi.classList.add('bit');bits=[...last.querySelectorAll('.bit')]}

if(still)return;

/* scroll-linked motion */
const rows=[],photo=$$('#about .photo-wrap');
const prog=(r,vh)=>cl((vh-r.top)/(vh+r.height));
let queued=false;
function paint(){queued=false;const vh=innerHeight,vw=document.documentElement.clientWidth;
  seals.forEach(s=>{const r=s.parentElement.getBoundingClientRect();s.firstChild.style.rotate=(vh-r.top)*.35+'deg'});
  doods.forEach(d=>{const r=d.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const t=prog(r,vh)-.5;
    d.firstChild.style.translate='0 '+(-t*220*d._sp)+'px';d.firstChild.style.rotate=t*200*d._sp+'deg'});
  if(rows.length){const top=rows[0].parentElement.getBoundingClientRect().top,k=1-cl((vh-top)/(vh*.65)),e=k*k;
    rows.forEach((row,i)=>row.style.translate=e>.001?'0 '+(i*34*e)+'px':'')}
  photo.forEach(ph=>{const r=ph.getBoundingClientRect(),t=prog(r,vh)-.5;ph.style.translate='0 '+(-t*46)+'px'});
  if(bits.length){const r=last.getBoundingClientRect(),room=document.documentElement.scrollHeight-scrollY-vh;
    let k=1-cl((vh-r.top)/(vh*.42));if(room<4)k=0;const e=k*k;
    bits.forEach((b,i)=>{const d=[[-70,40,-14],[10,-52,10],[90,34,13]][i%3];b.style.translate=e>.001?d[0]*e+'px '+d[1]*e+'px':'';b.style.rotate=e>.001?d[2]*e+'deg':''})}
}
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(paint)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);paint();

/* doodles and badges lean away from the cursor */
if(fine)addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  doods.forEach(d=>d.style.translate=(-x*38*d._sp)+'px '+(-y*30*d._sp)+'px')},{passive:true});
})();

})();
