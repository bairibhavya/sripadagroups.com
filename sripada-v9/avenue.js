const hero=document.querySelector('.hero')
if(hero){
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const slides=[...hero.querySelectorAll('.hero-image')], buttons=[...hero.querySelectorAll('.slider button')], pause=buttons.pop()
 let index=0, running=!still, timer
 function schedule(){clearTimeout(timer);if(running&&!document.hidden)timer=setTimeout(()=>show((index+1)%slides.length),7500)}
 function show(i){
  index=i
  slides.forEach((img,k)=>{img.classList.toggle('current',k===i);buttons[k].setAttribute('aria-pressed',String(k===i))})
  hero.querySelector('output').textContent='0'+(i+1)+' / 03'
  schedule()
 }
 function play(){pause.textContent=running?'Ⅱ':'▶';pause.setAttribute('aria-label',running?'Pause slideshow':'Play slideshow');schedule()}
 pause.onclick=()=>{running=!running;play()}
 buttons.forEach((b,i)=>b.onclick=()=>show(i))
 document.addEventListener('visibilitychange',schedule)
 play()
 function skip(){document.querySelector('.opening')?.remove();hero.style.setProperty('--wait','0s')}
 if(location.hash||still||scrollY>0)skip()
 addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')skip()})
 if(!still){
 const morph=()=>{const t=Math.max(0,Math.min(1,scrollY/(innerHeight*.42)));if(t>.025)skip();hero.style.setProperty('--in',t*4+'%');hero.style.setProperty('--rad',t*36+'px')}
 addEventListener('scroll',morph,{passive:true});morph()
 }
 const stops=[...document.querySelectorAll('.stops button')],views=[...document.querySelectorAll('.views img:not(.gate-lines)')]
 stops.forEach((b,i)=>b.onclick=()=>views.forEach((img,k)=>{img.classList.toggle('active',i===k);stops[k].setAttribute('aria-pressed',String(i===k))}))
 document.querySelector('.views button').onclick=()=>{
 const dialog=document.querySelector('.lightbox'),img=document.querySelector('.views .active')
 dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;dialog.querySelector('figcaption').textContent=document.querySelector('.stops [aria-pressed=true]').textContent;dialog.showModal()
 }
}
