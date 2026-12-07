// section 02 problem picker and the ad placement player
(()=>{
  const all=(s,r=document)=>[...r.querySelectorAll(s)];
  const press=(list,test)=>list.forEach(x=>{const on=test(x);x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches,phone=matchMedia('(max-width:820px)');
  const pb=document.querySelector('.pb'),btns=all('.pb-btn'),views=all('.pb-view'),back=pb.querySelector('.pb-back'),wa=document.querySelector('#pb-wa');
  const link=title=>'https://wa.me/918777759725?text='+encodeURIComponent((title?'Hi Ria, my challenge: '+title+(/[.?!]$/.test(title)?' ':'. '):"Hi Ria, I'd like to talk about my ads. ")+'My monthly ad budget: ');
  let cur=0;
  btns.forEach((b,i)=>b.addEventListener('click',()=>{
    cur=i;
    const from=b.getBoundingClientRect();
    pb.classList.add('open');
    press(btns,x=>x===b);
    views.forEach(v=>v.hidden=true);
    void pb.offsetWidth;
    views[i].hidden=false;
    const pick=views[i].querySelector('.pb-pick');
    wa.href=link(pick.textContent);
    if(phone.matches){pb.scrollIntoView({block:'start'});back.focus({preventScroll:true})}
    if(still)return;
    const to=pick.getBoundingClientRect();
    const start=phone.matches?'translateX(-110%)':'translate('+(from.left-to.left)+'px,'+(from.top-to.top)+'px)';
    pick.animate([{transform:start},{transform:'none'}],{duration:550,easing:'cubic-bezier(.3,.9,.3,1)'});
  }));
  const close=()=>{
    pb.classList.remove('open');
    press(btns,()=>false);
    views.forEach(v=>v.hidden=true);
    wa.href=link();
  };
  back.addEventListener('click',()=>{close();btns[cur].focus()});
  const tabs=all('.pb-tabs button'),lists=all('.pb-list');
  tabs.forEach(x=>x.addEventListener('click',()=>{
    press(tabs,y=>y===x);
    lists.forEach(l=>l.hidden=l.dataset.g!==x.dataset.g);
    close();
  }));

  const ads=document.querySelector('.ads');
  if(!ads)return;
  const scenes=all('.ads-scene',ads),playBtn=ads.querySelector('.ads-play');
  let s=0,k=0,seen=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(){
    const sc=scenes[s],slots=all('.slot',sc),cur=slots[k],reel=sc.querySelector('.reel'),scr=sc.querySelector('.scr');
    press(all('.ads-list button',sc),x=>+x.dataset.k===k);
    slots.forEach(x=>x.classList.toggle('on',x===cur));
    const max=Math.max(0,reel.offsetHeight-scr.clientHeight);
    reel.style.translate='0 '+-Math.min(max,Math.max(0,cur.offsetTop-54))+'px';
  }
  function label(){playBtn.textContent=playing?'Pause':'Play';ads.classList.toggle('paused',!playing)}
  all('.ads-tabs button',ads).forEach(b=>b.addEventListener('click',()=>{
    s=+b.dataset.s;k=0;
    press(all('.ads-tabs button',ads),x=>x===b);
    scenes.forEach((c,i)=>c.hidden=i!==s);
    show();
  }));
  all('.ads-list button',ads).forEach(b=>b.addEventListener('click',()=>{k=+b.dataset.k;playing=false;label();show()}));
  playBtn.addEventListener('click',()=>{playing=!playing;label()});
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)show()},{threshold:.15}).observe(ads);
  setInterval(()=>{if(playing&&seen&&!document.hidden){if(k+1>=all('.slot',scenes[s]).length){all('.ads-tabs button',ads)[(s+1)%scenes.length].click()}else{k++;show()}}},1900);
  label();show();
})();
