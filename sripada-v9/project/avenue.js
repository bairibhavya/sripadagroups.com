import {areas,plots} from './lots.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=n=>Math.max(0,Math.min(1,n))
const number=$('#lot'),canvas=$('.canvas'),box=$('.compare'),slider=$('#mix')
const selectedUrl=Number(new URL(location.href).searchParams.get('plot'))
let current=plots[selectedUrl-1]||plots[44],zoom=1,amenity=0
const shape=p=>'<rect x="'+p.x+'" y="'+p.y+'" width="'+p.w+'" height="'+p.h+'"'
$('#blocks').innerHTML=plots.map(p=>'<g style="--i:'+p.id+'">'+shape(p)+'/>'+'<text x="'+p.cx+'" y="'+(p.cy+5)+'">'+p.id+'</text></g>').join('')
$('#targets').innerHTML=plots.map(p=>shape(p)+' data-lot="'+p.id+'"><title>#'+p.id+' · '+areas[p.id]+' sq. yd.</title></rect>').join('')
for(const p of plots)number.add(new Option('#'+p.id+' · '+areas[p.id]+' yd²',p.id))
function maxZoom(){return Math.max(4,Math.ceil(1980/box.clientWidth))}
function resize(z,center=false){
 const old=(box.scrollLeft+box.clientWidth/2)/canvas.offsetWidth
 zoom=Math.min(maxZoom(),Math.max(1,z))
 canvas.style.width=zoom*100+'%'
 box.scrollLeft=(center?current.cx/2316:old)*canvas.offsetWidth-box.clientWidth/2
 if(center)box.scrollTop=current.cy/633*canvas.offsetHeight-box.clientHeight/2
 split(slider.value/100)
 $('#minus').disabled=zoom===1;$('#plus').disabled=zoom===maxZoom()
}
function choose(id,focus=false,clicked=false){
 current=plots[id-1]
 number.value=id
 $('[data-lot].picked')?.classList.remove('picked')
 $('[data-lot="'+id+'"]').classList.add('picked')
 $('#lotno').textContent='#'+id
 $('#area').textContent=areas[id]+' yd²'
 const message='Hello Sripada, please confirm the price, dimensions and availability of Capital Avenue plot '+id+' ('+areas[id]+' sq. yd.).'
 all('.ask').forEach(a=>a.href='https://wa.me/919297669999?text='+encodeURIComponent(message))
 all('.plotlabel').forEach(el=>el.textContent='#'+id+'  ·  '+areas[id]+' yd²')
 all('a[href^="/contact/"][href$="#book"]').forEach(a=>a.href='/contact/?plot='+id+'#book')
 const w0=current.w+5,h0=current.h+6
 $('.lotcrop').setAttribute('viewBox',[current.x-2.5,current.y-3,w0,h0].join(' '))
 $('.lotcrop').style.aspectRatio=w0+'/'+h0
 if(focus||clicked){
 const u=new URL(location.href);u.searchParams.set('plot',id);history.replaceState(history.state,'',u)
 }
 if(focus)resize(Math.max(zoom,1.65,1460/box.clientWidth),true)
 paint()
}
number.onchange=()=>choose(+number.value,true)
$('#targets').onclick=e=>{if(e.target.dataset.lot)choose(+e.target.dataset.lot,false,true)}
$('#fit').onclick=()=>{split(1);resize(1,true)}
$('#focuslot').onclick=()=>resize(Math.max(2.25,zoom,1580/box.clientWidth),true)
$('#plus').onclick=()=>resize(zoom+.5,true)
$('#minus').onclick=()=>resize(zoom-.5,true)
function split(n){
 slider.value=Math.round(clamp(n)*100)
 $('.wrapplan').style.setProperty('--cut',slider.value+'%')
 canvas.style.setProperty('--split',slider.value==='100'?'100%':slider.value==='0'?'0px':(box.scrollLeft+box.clientWidth*slider.value/100)+'px')
}
slider.oninput=()=>split(slider.value/100)
const handle=$('.divider button')
handle.onpointerdown=e=>{handle.setPointerCapture(e.pointerId);e.preventDefault()}
handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId))split((e.clientX-box.getBoundingClientRect().left)/box.clientWidth)}
box.addEventListener('scroll',()=>split(slider.value/100),{passive:true})
split(1)
const rail=$('.rail')

all('.galleryhead button').forEach((b,i)=>b.onclick=()=>{
 const dist=rail.firstElementChild.offsetWidth+18
 let dest=rail.scrollLeft+(i*2-1)*dist
 if(i&&rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2)dest=0
 if(!i&&rail.scrollLeft<2)dest=rail.scrollWidth
 rail.scrollTo({left:dest,behavior:reduced.matches?'instant':'smooth'})
})
let start


const arrival=$('.arrival'),flight=$('.flight'),land=$('.landscape'),house=$('.home-photo'),field=$('.field')
const digits=all('[data-n]'),lots=all('#blocks g')
let frame=0,last=-1
function paint(){
 frame=0
 const h=innerHeight,still=reduced.matches
 const entry=arrival.getBoundingClientRect(),fly=flight.getBoundingClientRect(),plan=box.getBoundingClientRect()
 const overview=$('#overview').getBoundingClientRect()
 const a=still?0:clamp(-entry.top/Math.max(1,entry.height-h))
 const t=still?1:clamp(-fly.top/Math.max(1,fly.height-h))
 const roll=still?1:clamp((h-plan.top)/Math.min(h*.66,plan.height+.16*h))
 const count=still?1:clamp((h-overview.top)/(.5*h))

 arrival.style.setProperty('--a',a)
 const smooth=v=>{const x=clamp(v);return x*x*(3-2*x)}
 const approach=smooth((t-.085)/.31)
 const reveal=smooth((t-.43)/.45)
 field.style.transform='none'
 land.style.opacity=approach
 land.style.transform='none'
 house.style.opacity=smooth((t-.41)/.23)
 house.style.setProperty('--line',(122-149*reveal)+'%')
 $('.scrub').style.transform='scaleX('+t+')'

 if(last!==roll){
  last=roll
  $('.roads').style.strokeDashoffset=1-clamp(roll*2)
  lots.forEach((g,i)=>g.style.opacity=clamp((roll-.14-i*.0047)*8))
 }
 for(const el of digits){
  const n=String(Math.round(Number(el.dataset.n)*(1-(1-count)**3)))
  if(el.textContent!==n)el.textContent=n
 }
}
function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',()=>{resize(zoom,true);schedule()})
reduced.addEventListener('change',schedule)
new ResizeObserver(schedule).observe(document.body)
choose(current.id)
resize(1,true)
for(const deck of all('.showcase')){
 const buttons=[...deck.querySelectorAll('button')],images=[...deck.querySelectorAll('figure')],frame=deck.querySelector('.pictures'),car=deck.querySelector('.trip g'),route=deck.querySelector('.trip path')
 let active=0,origin,tick
 function select(i){
  active=(i+buttons.length)%buttons.length
  buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',j===active);images[j].setAttribute('aria-hidden',j!==active)})
  if(!car)return
  cancelAnimationFrame(tick)
  const time=performance.now(),len=route.getTotalLength()
  function drive(now){
   const f=reduced.matches?1:clamp((now-time)/1150),p=route.getPointAtLength(f*len)
   route.style.strokeDashoffset=1-f
   car.setAttribute('transform','translate('+p.x+' '+p.y+')')
   if(f<1)tick=requestAnimationFrame(drive)
  }
  drive(time)
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i))
 frame.ontouchstart=e=>origin=e.touches[0]
 frame.ontouchend=e=>{if(!origin)return;let t=e.changedTouches[0],dx=t.clientX-origin.clientX;if(Math.abs(dx)>Math.max(44,Math.abs(t.clientY-origin.clientY)))select(active-Math.sign(dx))}
 new IntersectionObserver(([v])=>{if(v.isIntersecting)select(active)},{threshold:.25}).observe(deck)
}
new IntersectionObserver(([v])=>v.target.classList.toggle('tracing',v.isIntersecting)).observe($('.drawings'))
