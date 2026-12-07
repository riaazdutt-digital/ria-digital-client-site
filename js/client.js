const $=s=>document.querySelector(s);
$('#mk').outerHTML=STAR; $('#mk2').outerHTML=STAR;
// platforms
const ic=n=>TOOLS.flatMap(g=>g[1]).find(t=>t[0]===n)[1];
const im2=f=>'<img src="assets/logos/'+f+'" alt="">';
const PL=[['Amazon Ads',ic('Amazon Ads')],['Meta Ads',ic('Meta Ads')],['Google Ads',ic('Google Ads')],['Flipkart Ads',ic('Flipkart Ads')],['Swiggy Instamart',im2('instamart.png')],['Zepto',im2('zepto.png')],['GA4',ic('Google Analytics 4')],['HubSpot','<i class="dot">H</i>']];
$('#platforms').innerHTML=PL.map(p=>'<span>'+p[1]+p[0]+'</span>').join('');
// ticker
const T=['Amazon Ads','ROAS 1.2\u00d7 \u2192 4.5\u00d7','(INR) 5Cr+ monthly budgets','Meta Ads','ACOS sculpting','150+ brands managed','Google Ads','200% campaign ROI','Full-funnel CRO','CPL (INR) 1,200\u2192250'];
const row=T.map(t=>`<span>${t}</span>`).join('');
$('#ticker').innerHTML=row+row;
// case study cards
$('#home-cards').innerHTML=CASES.slice(0,6).map(c=>card(c,'brand')).join('');
// free teardown: put the chosen focus and the visitor's link into the WhatsApp message
const tdFocus=$('#td-focus'),tdLink=$('#td-link'),tdGo=$('#td-go');
function tdUpdate(){
  const link=tdLink.value.trim();
  tdLink.placeholder=tdFocus.selectedIndex?'Paste your website or store link':'Paste your Amazon Store link';
  tdGo.href='https://wa.me/918777759725?text='+encodeURIComponent("Hi Ria, I'd like a free check of my ads (Focus: "+tdFocus.value+")."+(link?' My store or website link: '+link:''));
}
tdFocus.addEventListener('change',tdUpdate);
tdLink.addEventListener('input',tdUpdate);
tdLink.addEventListener('keydown',e=>{if(e.key==='Enter')tdGo.click()});
tdUpdate();
