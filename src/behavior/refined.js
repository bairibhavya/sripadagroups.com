export default function initialize() {
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 821px)');
const q = s => document.querySelector(s);
const onProject = document.body.hasAttribute('data-project');
const hero = q('.hero,.detail-hero');
if(hero && !reducedMotion.matches){
  const doors=document.createElement('div');doors.className='door-reveal';doors.setAttribute('aria-hidden','true');doors.innerHTML='<span></span><span></span>';hero.append(doors);setTimeout(()=>doors.remove(),1600);
}
if(document.body.hasAttribute('data-home')){
  q('.hero h1').innerHTML='The gateway<br>to your <em>future.</em>';
  const story=q('.brand-story');if(story){story.querySelector('h2').innerHTML='A foundation for <em>what’s next.</em>';}
}
if(onProject){
  const oldJourney=q('.journey');const oldTitle=q('.journey-title');
  q('.expand-section')?.remove();q('.panorama')?.remove();q('.blueprint')?.remove();oldTitle?.remove();
  const amenities=[
    {title:'Children’s play area',description:'A space for little explorers to play, discover and make everyday memories.',image:'play-concept.webp'},
    {title:'Walking track',description:'Enjoy a relaxing walk through green surroundings.',image:'walk.webp'},
    {title:'Landscape park',description:'Green spaces make room for outdoor life.',image:'park.webp'}
  ];
  const wheel=document.createElement('section');wheel.id='amenities';wheel.className='amenity-wheel';wheel.setAttribute('aria-label','Explore project amenities');
  wheel.innerHTML=`<div class="wheel-sticky"><div class="wheel-copy"><p class="step-tag">Life at Capital Avenue</p><h2>Room to live.</h2><h3 class="wheel-name">${amenities[0].title}</h3><p class="wheel-description">${amenities[0].description}</p><div class="wheel-control"><button type="button" class="wheel-prev" aria-label="Previous amenity">‹</button><span class="wheel-count">01 / 03</span><button type="button" class="wheel-next" aria-label="Next amenity">›</button></div><div class="wheel-dots">${amenities.map((a,i)=>`<button type="button" aria-label="Show ${a.title}" data-wheel-index="${i}"></button>`).join('')}</div></div><div class="wheel-view" tabindex="0" aria-label="Amenities carousel. Use left and right arrow keys to change amenity.">${amenities.map((a,i)=>`<figure class="wheel-panel ${i===0?'active':'right'}" aria-hidden="${i!==0}"><img src="/assets/${a.image}" alt="${a.title} – illustrative concept"></figure>`).join('')}</div></div>`;
  if(oldJourney)oldJourney.replaceWith(wheel);else q('#infrastructure').before(wheel);
  const panels=[...wheel.querySelectorAll('.wheel-panel')],dots=[...wheel.querySelectorAll('[data-wheel-index]')];let active=0;let scrollFrame=0;let ignoreScrollUntil=0;const viewed=new Set();let expandedOnce=false;let infrastructureDetails;
  function render(n){active=Math.max(0,Math.min(amenities.length-1,n));panels.forEach((p,i)=>{p.classList.toggle('active',i===active);p.classList.toggle('left',i<active);p.classList.toggle('right',i>active);p.setAttribute('aria-hidden',String(i!==active))});dots.forEach((d,i)=>{d.classList.toggle('active',i===active);d.setAttribute('aria-pressed',String(i===active))});wheel.querySelector('.wheel-name').textContent=amenities[active].title;wheel.querySelector('.wheel-description').textContent=amenities[active].description;wheel.querySelector('.wheel-count').textContent=`0${active+1} / 03`;}
  function move(n){const target=(n+amenities.length)%amenities.length;render(target);if(wide.matches&&!reducedMotion.matches){const r=wheel.getBoundingClientRect();const range=wheel.offsetHeight-wheel.querySelector('.wheel-sticky').offsetHeight;ignoreScrollUntil=performance.now()+700;window.scrollTo({top:scrollY+r.top-72+range*(target/(amenities.length-1)),behavior:'smooth'});}}
  wheel.querySelector('.wheel-prev').onclick=()=>move(active-1);wheel.querySelector('.wheel-next').onclick=()=>move(active+1);dots.forEach(d=>d.onclick=()=>move(Number(d.dataset.wheelIndex)));
  const view=wheel.querySelector('.wheel-view');view.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(active+(e.key==='ArrowRight'?1:-1))}});
  let tx=0,ty=0;view.addEventListener('touchstart',e=>{tx=e.changedTouches[0].clientX;ty=e.changedTouches[0].clientY},{passive:true});view.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)move(active+(dx<0?1:-1))},{passive:true});
  function scrollWheel(){scrollFrame=0;if(!wide.matches||reducedMotion.matches||performance.now()<ignoreScrollUntil)return;const r=wheel.getBoundingClientRect(),range=wheel.offsetHeight-wheel.querySelector('.wheel-sticky').offsetHeight;if(r.top<=85&&r.bottom>=70){const next=Math.round(Math.max(0,Math.min(1,(72-r.top)/Math.max(1,range)))*(amenities.length-1));if(next!==active)render(next)}}
  addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(scrollWheel)},{passive:true});render(0);
  function checkViewed(){if(!wheel.getBoundingClientRect().height)return;const r=wheel.querySelector('.wheel-sticky').getBoundingClientRect();if(r.top<innerHeight-80&&r.bottom>90){viewed.add(active);if(viewed.size===3&&!expandedOnce&&infrastructureDetails){expandedOnce=true;infrastructureDetails.open=true;infrastructureDetails.querySelectorAll('[data-reveal]').forEach(el=>el.classList.add('visible'));}}}
  const tracker=new IntersectionObserver(checkViewed,{threshold:.15});tracker.observe(wheel.querySelector('.wheel-sticky'));new MutationObserver(checkViewed).observe(wheel.querySelector('.wheel-count'),{childList:true,subtree:true});addEventListener('scroll',checkViewed,{passive:true});
  // Keep infrastructure and source drawings accessible, without adding several long sections.
  const infrastructure=q('#infrastructure');if(infrastructure){const grid=infrastructure.querySelector('.amenity-grid');const details=document.createElement('details');infrastructureDetails=details;details.className='compact-details';details.innerHTML='<summary>View all infrastructure and amenities</summary>';if(grid)details.append(grid);wheel.after(details);details.style.width='var(--container)';details.style.marginInline='auto';infrastructure.remove();}
  const diagram=q('.route-diagram'),locationGrid=q('.location-grid');if(diagram&&locationGrid){const original=locationGrid.querySelector('.map-sheet');if(original){const mapButton=original.querySelector('button');mapButton.className='button map-button';mapButton.replaceChildren(document.createTextNode('View Location Map'));mapButton.dataset.caption='Capital Avenue location map';q('#brochure').prepend(mapButton);original.remove();}locationGrid.prepend(diagram);}
  // Repurpose the curved filmstrip for location highlights, with the brochure’s data.
  const list=q('.location-list');if(list){
    const artwork=['location-orr.webp','location-greenfield.webp','location-amaravati.webp','location-airport.webp','location-barrage.webp','location-nh.webp','location-rail.webp','location-logistics.webp'];
    const landmarkData=[...list.querySelectorAll('article')].map((a,i)=>({name:a.querySelector('h3').textContent,detail:a.querySelector('p').textContent,image:artwork[i],credit:'Concept visualization'}));
    const film=document.createElement('div');film.className='location-film film-gallery';film.innerHTML=`<div class="film-strip" tabindex="0" aria-label="Location highlights carousel; use left or right arrow keys">${landmarkData.map((a,i)=>`<button type="button" class="film-item location-card" data-index="${i}" aria-label="${a.name}"><img src="/assets/${a.image}" alt="${a.name} – ${a.credit}" loading="lazy"><span>${a.name}</span></button>`).join('')}</div><div class="landmark-description" aria-live="polite"><h3></h3><p></p></div><div class="film-control"><button type="button" aria-label="Previous landmark">‹</button><span class="film-count"></span><button type="button" aria-label="Next landmark">›</button></div>`;
    list.replaceWith(film);const strip=film.querySelector('.film-strip'),items=[...strip.children],controls=film.querySelector('.film-control');let current=0;
    function show(n){current=(n+items.length)%items.length;items.forEach((item,i)=>{item.classList.toggle('current',i===current);item.classList.toggle('prev',i===(current+items.length-1)%items.length);item.classList.toggle('next',i===(current+1)%items.length);item.tabIndex=i===current?0:-1;item.setAttribute('aria-hidden',String(i!==current));});const data=landmarkData[current];film.querySelector('.landmark-description h3').textContent=data.name;film.querySelector('.landmark-description p').textContent=data.detail;film.querySelector('.film-count').textContent=`${current+1} / ${items.length}`;}
    controls.firstElementChild.onclick=()=>show(current-1);controls.lastElementChild.onclick=()=>show(current+1);items.forEach((item,i)=>item.onclick=()=>show(i));strip.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1));}});
    let x=0,y=0;strip.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY},{passive:true});strip.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)show(current+(dx<0?1:-1));},{passive:true});let lastWheel=0;strip.addEventListener('wheel',e=>{const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(delta)>8&&performance.now()-lastWheel>420){lastWheel=performance.now();show(current+(delta>0?1:-1));}},{passive:true});show(0);
  }
}

}
