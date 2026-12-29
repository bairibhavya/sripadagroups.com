import {properties,matches} from './properties.js'
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const clamp=x=>Math.min(1,Math.max(0,x))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const night=$('.night'),board=$('.board'),finder=$('#finder'),chapters=all('.chapters article')
const tower=$('.construction'),rig=$('#rig'),cable=$('#hoist'),beam=$('#beam'),badge=$('.build-index')
const paths=all('[data-pen]').map(el=>[el,...el.dataset.pen.split(',').map(Number)])
const levels=all('[data-level]').map(el=>[el,Number(el.dataset.level)])
const lights=all('[data-lit]').map(el=>[el,Number(el.dataset.lit)]),star=$('.glow')
function build(t){
 for(const [p,start,duration] of paths)p.style.strokeDashoffset=1-clamp((t-start)/duration)
 for(const [floor,start] of levels)floor.style.opacity=clamp((t-start)*30)
 for(const [win,start] of lights)win.style.fillOpacity=clamp((t-start)*19)*(.42+((start*1000)%7)/14)
 star.style.opacity=clamp((t-.93)*15)
 rig.style.opacity=Math.min(clamp((t-.05)*9),clamp((.84-t)*9))
 const u=clamp((t-.12)/.66)
 const x=209+72*clamp((u-.22)*3)
 const y=360-238*u-10*Math.sin(11*u*Math.PI)**2
 cable.setAttribute('d','M'+x+' 70V'+(y-21)+'l-27 21m27 -21l27 21')
 beam.setAttribute('transform','translate('+x+' '+y+')')
 const label='0'+Math.min(5,Math.floor(t*5)+1)+' / 05'
 if(badge.textContent!==label)badge.textContent=label
}
const stages=all('[data-at]'),phase=$('#phase'),meter=$('.track div')
const logoNumber=$('.landmark b')
for(const [p] of paths)p.style.strokeDasharray='1'
const strokes=all('[data-at="0"] path')
for(const path of strokes){path.setAttribute('pathLength','1');path.style.strokeDasharray='1'}
let pending=false,lastPhase=-1,previous=-1,lastDraw=-1
function paint(){
 pending=false
 const h=innerHeight, mobile=innerWidth<=720, still=reduced.matches
 const rect=night.getBoundingClientRect(),fr=finder.getBoundingClientRect()
 const cover=innerWidth<=820&&((board.getBoundingClientRect().top<h&&fr.bottom>h*.62)||(rect.top<h&&rect.bottom>h*.58))
 document.body.classList.toggle("reading",cover)
 const center=mobile?h*.75:h*.55
 const points=chapters.map(e=>{const r=e.getBoundingClientRect();return r.top+r.height*.5})
 let progress=(center-points[0])/(points[1]-points[0])
 for(let i=1;i<points.length;i++){
 if(center>=points[i-1])progress=i-1+(center-points[i-1])/(points[i]-points[i-1])
 }
 const wrap=tower.getBoundingClientRect()
 const pinned=!mobile&&innerWidth>=971&&h>=640&&innerWidth/h<=2.12
 const t=still?1:pinned?clamp((h*.35-wrap.top)/(wrap.height-h*.87)):clamp((h*.93-rect.top-rect.height*.72)/Math.max(h*.38,h*.76-rect.height*.72))
 if(t!==previous){
 previous=t
 build(t)
 const n=String(Math.round(154*(1-(1-(mobile?1:clamp(t*2.3)))**3)))
 if(logoNumber.textContent!==n)logoNumber.textContent=n
 }
 const v=still?4.3:Math.max(-.68,Math.min(progress,4.3))
 if(v!==lastDraw){
 lastDraw=v
 strokes.forEach(p=>p.style.strokeDashoffset=1-clamp((v+.68)*1.45))
 for(const g of stages){
 const a=Number(g.dataset.at)
 if(!a)continue
 const amount=clamp((v-a)/((a>2.4)?.31:.4))
 g.style.opacity=amount
 g.setAttribute('transform','translate(0 '+((1-amount)*(a>=2.68?-26:8))+')')
 }
 meter.style.transform='scaleX('+clamp((v+.68)/4.68)+')'
 const index=Math.min(4,Math.max(0,Math.round(v)))
 if(lastPhase!==index){
 lastPhase=index;phase.textContent='0'+(index+1)+' / 05'
 chapters.forEach((e,i)=>e.classList.toggle('on',i===index))
 }
 }
 finder.style.setProperty('--pan',still?'0%':(clamp((h-fr.top)/(h+fr.height))*16-8)+'%')
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(paint)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule)
new ResizeObserver(schedule).observe(document.body)
const watcher=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(target.matches('.views')){if(isIntersecting)target.classList.add('drawn')}
 else if(isIntersecting)target.classList.add('seen')
 else if(target.getBoundingClientRect().top>innerHeight*.94)target.classList.remove('seen')
}),{threshold:0,rootMargin:'0px 0px -5%'})
all('.appear,.views').forEach(el=>watcher.observe(el))
document.body.classList.add('motion')
paint()
const form=$('#filters'),list=$('#projects .project-cards'),summary=$('#result'),range=form.elements.limit
const base=list.firstElementChild.cloneNode(true)
for(const [field,choices] of Object.entries({area:[],kind:['Plots','Villas','Apartments','Commercial'],stage:['Ongoing','Upcoming','Completed']})){
 const options=new Set([...choices,...properties.map(item=>item[field]).filter(Boolean)])
 for(const option of options)form.elements[field].add(new Option(option,option))
}
range.max=Math.max(101,...properties.map(i=>Math.ceil(i.minimumLakhs||0)+1))
range.defaultValue=range.max
function budget(){
 $('#price').textContent=range.value===range.max?'Any budget':'₹'+range.value+' L'
 range.setAttribute('aria-valuetext',$('#price').textContent)
}
range.oninput=budget
function render(move){
 const params=Object.fromEntries(new FormData(form))
 if(range.value===range.max)params.limit='any'
 const found=properties.filter(item=>matches(item,params))
 const unknown=properties.some(item=>matches(item,{...params,stage:'',limit:'any'})&&((params.stage&&!item.stage)||(params.limit!=='any'&&item.minimumLakhs==null)))
 summary.textContent=found.length?'':(unknown?'No confirmed match. Contact Sripada for the latest price and project status.':'No matching properties. Try a different filter.')
 list.replaceChildren()
 list.hidden=!found.length
 for(const item of found){
 const card=base.cloneNode(true)
 card.removeAttribute('data-reveal');card.classList.add('visible')
 card.querySelectorAll('a').forEach(a=>a.href=item.url)
 const img=card.querySelector('img');img.src=item.photo;img.alt=item.title
 card.querySelector('.card-caption strong').textContent=item.title
 card.querySelector('.card-caption span').textContent=item.area
 const facts=card.querySelectorAll('.card-facts div')
 facts[0].querySelector('small').textContent=item.kind
 facts[0].querySelector('span').textContent=item.size||item.area
 facts[1].querySelector('small').textContent='Price'
 facts[1].querySelector('em').textContent=item.minimumLakhs==null?'On request':'From ₹'+item.minimumLakhs+' L'
 list.append(card)
 }
 if(move)$('#projects').scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
}
form.onsubmit=e=>{e.preventDefault();render(true)}
form.onreset=()=>requestAnimationFrame(()=>{budget();render(false)})
budget();render(false)
