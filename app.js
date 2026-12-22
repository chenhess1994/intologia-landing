{
// הטופס פותח הודעה מוכנה בוואטסאפ של חן. שום פרט לא נשמר בדף
document.getElementById('ask').addEventListener('submit',e=>{
  e.preventDefault();
  const name=e.target.elements.name.value.trim(),a=document.createElement('a');
  a.href='https://wa.me/972548833813?text='+encodeURIComponent('אינטולוגיה: אני רוצה לבדוק התאמה\n'+name);a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove();
});
// טיימר ההרשמה: סופר עד המועד שב-END לפי שעון ישראל, ואז נעלם
const timer=document.getElementById('timer'),END=Date.parse('2027-01-16T00:00:00+02:00');
const tick=()=>{const left=Math.floor((END-Date.now())/1000);
  if(left<=0){timer.hidden=true;clearInterval(beat);return}
  const v={d:Math.floor(left/86400),h:Math.floor(left/3600)%24,m:Math.floor(left/60)%60,s:left%60};
  timer.querySelectorAll('b').forEach(b=>{const x=String(v[b.dataset.u]);if(b.textContent!==x)b.textContent=x});
  timer.querySelector('.clock').hidden=false;document.getElementById('more').hidden=false};
const beat=setInterval(tick,1000);tick();
// הניצוץ נוסע על האינסוף, וכל תחום נדלק בתורו
const all=q=>[...document.querySelectorAll(q)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const line=document.querySelector('.i3'),L=line.getTotalLength(),sparks=document.getElementById('sparks'),nds=all('.nd'),rows=all('.all li');
nds.forEach((n,i)=>{const p=line.getPointAtLength(L*i/7);n.style.left=p.x/10+'%';n.style.top=p.y/5.2+'%'});
for(let i=0;i<12;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',44-i*2.6);c.setAttribute('fill','url(#sk)');c.setAttribute('opacity',(1-i/12)**1.3);sparks.append(c)}
const put=x=>[...sparks.children].forEach((c,i)=>{const p=line.getPointAtLength((((x-i*.0055)%1+1)%1)*L);c.setAttribute('cx',p.x);c.setAttribute('cy',p.y)});
const light=i=>{for(const l of [nds,rows])l.forEach((n,k)=>n.classList.toggle('on',k===i))};
let at=0,ride=0,seen=false;put(0);
const travel=()=>{const a=at,b=(a+1)%7,t0=performance.now();cancelAnimationFrame(ride);
  const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1300)),e=k<.5?2*k*k:1-(-2*k+2)**2/2;put((a+e)/7);if(k<1)ride=requestAnimationFrame(f);else{at=b;light(b)}};ride=requestAnimationFrame(f)};
if(!calm){light(0);
  const io=new IntersectionObserver(es=>{seen=es.at(-1).isIntersecting});io.observe(document.getElementById('b'));
  setInterval(()=>{if(seen&&!document.hidden&&!document.documentElement.classList.contains('still'))travel()},3400)}
// שלב ג': הקו מתמלא עם הגלילה, וכל שלב נדלק כשמגיעים אליו
if(!calm){
  const path=document.querySelector('.steps'),st=[...path.children],gifts=document.querySelector('.gifts');
  path.classList.add('run');gifts.classList.add('hush');
  const fill=()=>{const b=path.getBoundingClientRect(),tall=st.at(-1).offsetTop-st[0].offsetTop,span=tall>40?tall:innerHeight*.38;
    const p=Math.min(1,Math.max(0,(innerHeight*.68-b.top)/span))*(st.length-1);
    st.forEach((e,i)=>{e.style.setProperty('--f',Math.min(1,Math.max(0,p-i)));e.classList.toggle('lit',p>0&&p>=i-.02)})};
  addEventListener('scroll',()=>requestAnimationFrame(fill),{passive:true});addEventListener('resize',fill);fill();
  const io2=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{io2.unobserve(e.target);setTimeout(()=>e.target.classList.add('in'),i*160)}),{threshold:.2});
  for(const g of gifts.children)io2.observe(g);
  // כותרות וקווים נפתחים בעדינות כשמגיעים אליהם
  for(const e of all('#d>h2,.say,#f>h2,#e>h2,#e>.rule,#cards>h2,#cards>.rule,#cards>.lead,#rec>h2,#rec>.rule,#b>h2,#b>.lead,#b>.rule,.facts,#c>h2,#c>.lead,#c>.rule,.box>h2')){e.classList.add('veil');io2.observe(e)}
}

// קלפים: שם, מסר, ומשימה להיום.
const TOLD={
  p1:['קלף ההקשבה','עצרי לרגע. התשובה מתחילה בשקט.','היום: חמש דקות בלי טלפון, וכתבי את המשפט הראשון שעולה.'],
  p2:['קלף האומץ','את לא חייבת להרגיש מוכנה כדי להתחיל.','היום: עשי צעד קטן אחד שאת דוחה.'],
  p3:['קלף האמון','מה שאת מרגישה ראוי לבדיקה, לא לביטול.','היום: רשמי תחושה אחת, וחזרי אליה בעוד שבוע.'],
  p4:['קלף הגבול','לשמור על האנרגיה שלך זה לא אנוכי.','היום: אמרי "לא" אחד, ברור ועדין.'],
  p5:['קלף האור','יש בך משהו שאחרות כבר פוגשות. תני לו מקום.','היום: שאלי אישה קרובה מה היא מקבלת ממך.'],
  p6:['קלף הדרך','לא צריך לראות את כל הדרך כדי ללכת בה.','היום: כתבי איפה את רוצה להיות בעוד שלושה חודשים, וצעד ראשון לשם.']
};
const told=document.getElementById('told'),deck=all('.deck button');
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
for(const c of deck)c.addEventListener('click',()=>{
  const key=c.classList[0],t=TOLD[key];
  for(const o of deck){o.setAttribute('aria-pressed',o===c);o.classList.remove('turn')}
  void c.offsetWidth;c.classList.add('turn');
  told.className='told '+key;void told.offsetWidth;told.classList.add('show');
  const b=el('a','אני רוצה להעמיק','btn');b.href='https://wa.me/972548833813?text='+encodeURIComponent('היי חן, בחרתי את '+t[0]+' ואני רוצה להעמיק');b.target='_blank';b.rel='noopener';
    told.replaceChildren(el('h3',t[0]),el('p',t[1]),el('p',t[2],'day'),b);
  told.scrollIntoView({block:'nearest',behavior:calm||document.documentElement.classList.contains('still')?'auto':'smooth'});
});

// מסמכים: נפתחים מעל הדף
for(const a of all('a[href^="#"]')){const d=document.getElementById(a.hash.slice(1));
  if(d)a.addEventListener('click',e=>{e.preventDefault();for(const o of all('dialog[open]'))o.close();d.showModal();d.scrollTop=0;d.querySelector('h2').focus({preventScroll:true})})}
for(const d of all('dialog'))d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
// תפריט נגישות. ההגדרות חלות עד לרענון, ושום דבר לא נשמר
const menu=document.getElementById('menu');
document.getElementById('acc').addEventListener('click',()=>{menu.showModal();menu.scrollTop=0;document.getElementById('menu-t').focus({preventScroll:true})});
for(const k of ['big','hc','ul']){const b=document.getElementById(k);b.addEventListener('click',()=>b.setAttribute('aria-pressed',document.documentElement.classList.toggle(k)))}
// עצירת תנועה
const stop=document.getElementById('still');
stop.addEventListener('click',()=>{const on=document.documentElement.classList.toggle('still');stop.setAttribute('aria-pressed',on);
  for(const v of all('svg'))on?v.pauseAnimations():v.unpauseAnimations()});
// הודעת עוגיות: עוגיה אחת, רק אחרי אישור
const ck=document.getElementById('ck'),del=document.getElementById('ck-del'),root=document.documentElement;
const kept=()=>{try{return /(^|; )cookie_ok=1/.test(document.cookie)}catch{return false}};
const keep=age=>{try{document.cookie='cookie_ok=1; Path=/; SameSite=Lax; Max-Age='+age+(location.protocol==='https:'?'; Secure':'')}catch{}};
const state=()=>{const k=kept();document.getElementById('ck-state').textContent=k?'נשמרה':'לא נשמרה';del.hidden=!k};
const ask=on=>{ck.hidden=!on;root.classList.toggle('asks',on);if(on)root.style.setProperty('--ck',ck.offsetHeight+'px')};
document.getElementById('ck-yes').addEventListener('click',()=>{keep(15552000);ask(false);state()});
document.getElementById('ck-no').addEventListener('click',()=>ask(false));
del.addEventListener('click',()=>{keep(0);state();ask(true);document.querySelector('#cookie-set [data-close]').focus()});
addEventListener('resize',()=>{if(!ck.hidden)ask(true)});
state();ask(!kept());
}
