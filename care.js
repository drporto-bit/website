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
box.querySelector('p').textContent=['Send a description and photos of your concern.','Dr. Porto reviews your photos and sends a plan.','Check in with Dr. Porto as your skin changes.'][i]
out.textContent=i===2?'My skin is improving. Can I send an updated photo?':first
reply.textContent=i===2?'Yes, please send a photo and let me know how the routine is going.':original
phone.classList.toggle('waiting',i===0);phone.classList.toggle('later',i===2)
phone.setAttribute('aria-label',i===1?desc:'Example conversation. '+out.textContent+(i===2?' '+reply.textContent:''))
}
buttons.forEach((b,i)=>b.onclick=()=>show(i));show(1)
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
