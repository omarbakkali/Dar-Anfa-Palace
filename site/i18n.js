/* Multilingue FR / EN / AR. Le français du HTML est la source; les traductions sont dans i18n-data.js. */
(function(){
const D=window.I18N_D||{},R=(window.I18N_R||[]).map(([r,e,a])=>[new RegExp(r),e,a]);
const norm=s=>s.replace(/[\u00a0\u202f]/g,' ').trim();
let lang='fr';try{lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang')||'fr'}catch{}
if(!['fr','en','ar'].includes(lang))lang='fr';
function tx(k,l){const v=D[k];if(v)return v[l==='en'?0:1];
 for(const[re,en,ar]of R){const m=k.match(re);if(m)return(l==='en'?en:ar).replace(/\$(\d)/g,(_,i)=>tx(m[i],l)||m[i])}return null}
function out(src,l){const m=src.match(/^(\s*)([\s\S]*?)(\s*)$/),k=norm(m[2]);if(!k||l==='fr')return src;const v=tx(k,l);return v==null?src:m[1]+v+m[3]}
window.__tr=s=>out(s,lang);
const ATTR=['placeholder','alt','aria-label'];
function apply(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 const w=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 for(let n;(n=w.nextNode());){if(n.__t===undefined||n.data!==n.__t)n.__f=n.data;const o=out(n.__f,lang);n.data=o;n.__t=o}
 document.querySelectorAll('[placeholder],[alt],[aria-label]').forEach(e=>ATTR.forEach(a=>{if(!e.hasAttribute(a))return;const k='__'+a;
  if(e[k]===undefined||e.getAttribute(a)!==e[k+'t'])e[k]=e.getAttribute(a);const o=out(e[k],lang);e.setAttribute(a,o);e[k+'t']=o}));
 document.querySelectorAll('.langsw button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
 if(lang==='ar'&&!document.getElementById('arfont')){const l=document.createElement('link');l.id='arfont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600&display=swap';document.head.appendChild(l)}
}
const mo=new MutationObserver(()=>run());
function run(){mo.disconnect();apply();mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
function boot(){
 const st=document.createElement('style');
 st.textContent=`.langsw{display:flex;gap:4px;margin-inline-start:10px}.langsw button{background:none;border:1px solid currentColor;color:#f4f0e7;opacity:.7;padding:3px 8px;font:500 10px var(--sans,Arial);cursor:pointer}.langsw button.on{opacity:1;background:#b69a6b;border-color:#b69a6b;color:#172b24}html[lang=ar] *{font-family:'Cairo',Tahoma,sans-serif!important}`;
 document.head.appendChild(st);
 const h=document.getElementById('langslot')||document.querySelector('header,.top');
 if(h){const d=document.createElement('div');d.className='langsw';d.innerHTML=[['fr','FR'],['en','EN'],['ar','عربية']].map(([c,n])=>`<button type="button" data-l="${c}">${n}</button>`).join('');
  d.addEventListener('click',e=>{const l=e.target.dataset.l;if(!l)return;lang=l;try{localStorage.setItem('lang',l)}catch{}run();window.dispatchEvent(new Event('site:languagechange'))});h.appendChild(d)}
 run()}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
})();
