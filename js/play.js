// section 03 slide playbook
(()=>{
  const all=(s,r=document)=>[...r.querySelectorAll(s)];
  const big=document.querySelector('.pl-big'),decks=all('.pl'),root=document.querySelector('.pb-hint');
  let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,seen=false,hold=false,timer;
  const at=decks.map(()=>0);
  const active=()=>decks.findIndex(d=>!d.hidden);
  const running=()=>playing&&seen&&!hold&&!big.open;
  function draw(){
    clearTimeout(timer);
    const g=active(),d=decks[g],figs=all('figure',d),i=at[g],run=running();
    figs.forEach((f,n)=>{f.classList.toggle('on',n===i);f.classList.toggle('past',n<i);f.inert=n!==i});
    all('.pl-bar i',d).forEach((b,n)=>{b.className='';void b.offsetWidth;b.className=n<i?'done':n===i?(run?'run':'done'):''});
    d.querySelector('.pl-num').textContent=String(i+1).padStart(2,'0')+' / '+String(figs.length).padStart(2,'0');
    d.querySelector('.pl-head').textContent=figs[i].dataset.h;
    d.querySelector('.pl-line').textContent=figs[i].dataset.l;
    d.querySelector('.pl-play').textContent=playing?'Pause':'Play';
    d.classList.toggle('paused',!run);
    if(run)timer=setTimeout(()=>step(1),4000);
  }
  function step(by){const g=active(),n=all('figure',decks[g]).length;at[g]=(at[g]+by+n)%n;draw()}
  decks.forEach(d=>{
    d.querySelector('.pl-prev').addEventListener('click',()=>step(-1));
    d.querySelector('.pl-next').addEventListener('click',()=>step(1));
    d.querySelector('.pl-play').addEventListener('click',()=>{playing=!playing;draw()});
    all('.pl-zoom',d).forEach(b=>b.addEventListener('click',()=>{
      const im=b.querySelector('img'),to=big.querySelector('img');
      to.src=im.src;to.alt=im.alt;big.showModal();draw();
    }));
    const sc=d.querySelector('.pl-screen');
    sc.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hold=true;draw()}});
    sc.addEventListener('pointerleave',()=>{if(hold){hold=false;draw()}});
  });
  big.addEventListener('click',()=>big.close());
  big.addEventListener('close',()=>{hold=false;draw()});
  all('.pb-tabs button').forEach(x=>x.addEventListener('click',()=>{
    decks.forEach(d=>d.hidden=d.dataset.g!==x.dataset.g);
    at[active()]=0;hold=false;draw();
  }));
  new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v!==seen){seen=v;draw()}},{threshold:.25}).observe(root);
  draw();
})();
