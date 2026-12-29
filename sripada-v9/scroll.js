const motion=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=n=>Math.min(1,Math.max(0,n))
const progress=document.createElement('div')
progress.className='reading-line'
progress.setAttribute('aria-hidden','true')
document.body.append(progress)
const topLink=document.createElement('a')
topLink.className='return-top'
topLink.href='#nav'
topLink.innerHTML='<span>Back to top</span> ↑'
topLink.onclick=e=>{
 e.preventDefault()
 window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'})
 document.querySelector('.brand').focus({preventScroll:true})
}
document.querySelector('.footer-note')?.before(topLink)
const groups=[
 ['.figures h2,.figures .step-tag,.introline,.why h2,.tourcopy,.section-heading,.visit-copy,.policy-body article,.footer-grid>div',22],
 ['.benefits article,.metrics >div,.values span,.chapters h3,.chapters p,.highlight,.location-list article',26],
 ['.project-card,.views,.visit-form,.map-sheet,.film-gallery,.detail-hero .container,.night',16],
 ['#filters label,.era .eyeline,.era h2,.landmark,.era p,#privacy header',18],
 ['.ca .pad>.cap,.ca .pad>h2,.ca .galleryhead,.facts>div,.drawings>div,.ca .choices button,.ca .smallprint,.finder h2,.build h2,#locations article',20],
 ['.ca .pictures,.ca .rail,.ca .choice,.ca .controls,.ca .closing .cta',14]
]
const nodes=groups.flatMap(([selector,dy])=>Array.from(document.querySelectorAll(selector),el=>({el,dy})))
for(const node of nodes){
 const el=node.el
 if(el.matches('.benefits article,.facts>div,.drawings>div,.footer-grid>div,.metrics>div,.project-card')){
  node.offset=()=>Math.max(0,el.getBoundingClientRect().left-el.parentElement.getBoundingClientRect().left)/innerWidth
 }
}
const visible=new Set()
const observe=new IntersectionObserver(entries=>{
 for(const e of entries)e.isIntersecting?visible.add(e.target):visible.delete(e.target)
 schedule()
},{rootMargin:'100px'})
const spec=new Map(nodes.map(n=>[n.el,n]))
let pending=false
function schedule(){if(!pending){pending=true;requestAnimationFrame(draw)}}
function draw(){
 pending=false
 const h=innerHeight
 const y=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-h))
 const changes=[]
 if(!motion.matches)for(const el of visible){
  const {dy,offset}=spec.get(el)
  const r=el.getBoundingClientRect()
  const top=r.top-(spec.get(el).last||0)
  const lag=offset?offset()*Math.min(h*.09,80):0
  const depth=clamp((h-top-lag)/Math.min(220,h*.29))
  const ease=1-(1-depth)**3
  const pos=dy*(1-ease)
  changes.push([el,pos,ease])
 }
 progress.style.transform='scaleX('+y+')'
 for(const [el,pos,ease] of changes){
  spec.get(el).last=pos
  el.style.translate=pos<.01?'':'0 '+pos.toFixed(2)+'px'
  if(!el.hasAttribute('data-reveal'))el.style.opacity=ease>.999?'':(.44+.56*ease).toFixed(3)
 }
}
for(const {el} of nodes)observe.observe(el)
motion.addEventListener('change',()=>{
 for(const entry of nodes){entry.el.style.translate='';entry.el.style.opacity='';entry.last=0}
 schedule()
})
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule)
new ResizeObserver(schedule).observe(document.body)
schedule()
