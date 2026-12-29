(()=>{
const $=s=>document.querySelector(s)
if($('.dock')){
const dock=$('.dock'),intro=$('.intro .actions')||$('.quick')
const text=document.createElement('p');text.className='dock-text'
const ask=document.createElement('strong');ask.textContent=dock.dataset.ask||'Have a skin concern?'
text.append(ask,' Dr. Porto, a double board-certified dermatologist, reviews your photos online and sends a plan.')
const close=document.createElement('button');close.type='button';close.className='dock-close';close.setAttribute('aria-label','Hide consult bar');close.textContent='\u00d7'
dock.prepend(text);dock.append(close)
let off=false;try{off=sessionStorage.getItem('dockOff')==='1'}catch(e){}
close.onclick=()=>{off=true;try{sessionStorage.setItem('dockOff','1')}catch(e){}position()}
function position(){const on=!off&&(intro?intro.getBoundingClientRect().bottom<68:scrollY>230);dock.classList.toggle('show',on);document.body.classList.toggle('dock-on',on)}
addEventListener('scroll',position,{passive:true});addEventListener('resize',position);position()
}
if($('.demo')){
const box=$('.demo'),phone=$('.phone'),buttons=box.querySelectorAll('button'),out=$('.ph-out'),reply=$('.ph-in')
const first=out.textContent,original=reply.textContent,desc=phone.ariaLabel
box.hidden=false
function show(i){
buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
box.querySelector('p').textContent=['Send a description and photos of your concern.','Dr. Porto reviews your photos and records a reply.','Your diagnosis, prescription and follow-up arrive in the app. Prescriptions go to your pharmacy.','Dr. Porto compares your photos over time and adjusts your treatment as needed.'][i]
out.textContent=i===3?'Six weeks in and my skin is clearing up. Here\u2019s a new photo.':first
reply.textContent=i===3?'Great progress. I\u2019ll compare this with your first photos and consider adjusting your tretinoin dose.':i===2?'Here\u2019s your plan. I\u2019ll check in soon.':original
phone.classList.toggle('waiting',i===0);phone.classList.toggle('plan',i===2);phone.classList.toggle('later',i===3)
phone.setAttribute('aria-label',i===1?desc:i===2?'Example conversation. Dr. Porto sends a plan: diagnosis, inflammatory acne. Prescription, tretinoin 0.025% cream, sent to the pharmacy. Follow-up in 6 weeks.':'Example conversation. '+out.textContent+(i===0?' The patient also sends a selfie pointing to a spot on her chin. Dr. Porto is typing a reply.':'')+(i===3?' The patient sends a new selfie showing clearer skin. '+reply.textContent:''))
}
let cur=1,timer=null,stopped=false,seen=false,paused=false
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function tick(){if(!paused&&!document.hidden){cur=(cur+1)%buttons.length;show(cur)}}
function start(){if(!timer&&!stopped&&!reduce)timer=setInterval(tick,4000)}
function stop(){clearInterval(timer);timer=null}
buttons.forEach((b,i)=>b.onclick=()=>{stopped=true;stop();cur=i;show(i)})
const area=phone.closest('.how-visual')||phone
area.addEventListener('pointerdown',()=>{stopped=true;stop()});area.addEventListener('touchstart',()=>{stopped=true;stop()},{passive:true});area.addEventListener('mouseenter',()=>paused=true);area.addEventListener('mouseleave',()=>paused=false)
area.addEventListener('focusin',()=>paused=true);area.addEventListener('focusout',()=>paused=false)
if(reduce||!('IntersectionObserver' in window)){show(1)}else{
cur=0;show(0)
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){start()}else stop()}),{threshold:.4}).observe(phone)}
}
if($('#search')){
const search=$('#search'),list=[...document.querySelectorAll('.post-list li')]
$('.searchbox').hidden=false
search.oninput=()=>{
const terms=search.value.trim().toLowerCase().split(/\s+/)
let n=0
list.forEach(li=>{li.hidden=!terms.every(t=>li.textContent.toLowerCase().includes(t));if(!li.hidden)n++})
$('.searchbox span').textContent=n?n+(n===1?' article':' articles'):'No matches. Try another term.'
}
search.oninput()
}
})()
