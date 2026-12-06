/* Animations: apparition au défilement (décalée), parallaxe, en-tête intelligent, transition entre pages. Respecte prefers-reduced-motion. */
(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,B=document.body;
document.querySelectorAll('.cards3,.mosaic,.gal,.strip-grid,.pillars,.menus,.room-grid,.moments-grid,.info-grid,.features,.hero-copy').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--card-delay',Math.min(i,6)*90+'ms')));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');io.unobserve(x.target)}}),{threshold:.1,rootMargin:'0px 0px -30px 0px'});
const scan=()=>document.querySelectorAll('.reveal:not(.visible)').forEach(el=>io.observe(el));scan();
new MutationObserver(scan).observe(B,{childList:true,subtree:true});
if(rm)return;
const hd=document.getElementById('topbar'),par=[...document.querySelectorAll('.page-hero,.hero-banyan')];let ly=scrollY,tk=false;
function onS(){const y=scrollY;
 if(hd){if(y>ly+4&&y>240&&!B.classList.contains('menu-open'))hd.classList.add('hide');else if(y<ly-4||y<=240)hd.classList.remove('hide')}
 par.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)el.style.setProperty('--py',(-r.top*.16).toFixed(1)+'px')});
 ly=y;tk=false}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target==='_blank'||a.hasAttribute('download')||!a.href)return;
 let u;try{u=new URL(a.href,location.href)}catch{return}
 if(u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search))return;
 e.preventDefault();B.classList.add('leaving');setTimeout(()=>{location.href=u.href},300)});
addEventListener('pageshow',e=>{if(e.persisted)B.classList.remove('leaving')});
})();
