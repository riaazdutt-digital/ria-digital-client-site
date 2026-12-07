// cursor effects, mouse and trackpad only
(()=>{
  if(!matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return;
  let leaning=null;
  const rest=()=>{if(leaning){leaning.style.transform='';leaning=null}};
  document.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||!e.target.closest)return;
    let el=e.target.closest('a,button,.btn,select');
    if(el&&(el.closest('.lb')||el.offsetWidth>440||el.offsetHeight>80))el=null;
    if(el!==leaning)rest();
    if(!el)return;
    leaning=el;el.classList.add('cur-lean');
    const r=el.getBoundingClientRect();
    el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.1).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.22).toFixed(1)+'px)';
  });
  document.documentElement.addEventListener('pointerleave',()=>{rest()});
})();
// Get in touch only: the lime glow follows the pointer inside that section
if(matchMedia('(prefers-reduced-motion:no-preference)').matches)document.querySelectorAll('.talk').forEach(sec=>{
  sec.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=sec.getBoundingClientRect();
    sec.style.setProperty('--mx',(e.clientX-r.left)+'px');
    sec.style.setProperty('--my',(e.clientY-r.top)+'px');
  });
  sec.addEventListener('pointerleave',()=>{sec.style.removeProperty('--mx');sec.style.removeProperty('--my')});
});
