{
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement;root.classList.add('js');
const $=id=>document.getElementById(id);

/* nền pixel */
function pix(w,h,seed,cols,alpha){
 let t=seed*9301+49297;const rnd=()=>(t=(t*9301+49297)%233280)/233280;
 const z=12,out=[];
 for(let y=0;y<h;y+=z)for(let x=0;x<w;x+=z){
  const fx=x/w,fy=1-y/h*.7;
  if(rnd()<fx*fx*fy*.55){const c=cols[Math.floor(rnd()*cols.length)];const a=(alpha*(.35+rnd()*.65)).toFixed(2);out.push(`<rect${rnd()<.12&&!R?' class="tw"':''} x="${x}" y="${y}" width="${z-2}" height="${z-2}" fill="${c}" opacity="${a}" style="animation-delay:${(rnd()*4).toFixed(1)}s"/>`)}}
 return `<div class="pxf" aria-hidden="true"><svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMaxYMin slice">${out.join('')}</svg></div>`;
}
document.querySelectorAll('.ph').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',pix(560,320,i+(+el.dataset.seed||11),['#2563eb','#38bdf8','#14b8a6','#f59e0b','#fb7185'],.22)));
const hr=document.querySelector('.hr');
if(hr)hr.insertAdjacentHTML('afterbegin',pix(600,640,5,['#ffffff','#ffffff','#7dd3fc','#fbbf24'],.28));

/* hiện dần khi cuộn tới */
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* header + menu điện thoại */
const hdr=$('hdr'),mb=$('mb');
mb.addEventListener('click',()=>{const o=hdr.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
addEventListener('scroll',()=>hdr.classList.toggle('s',scrollY>4),{passive:true});
hdr.classList.toggle('s',scrollY>4);

/* ánh sáng theo chuột trên thẻ dịch vụ */
if(!R)document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

/* sao chép email, số điện thoại */
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Đã chép'}catch{b.textContent='Hãy chép thủ công'}setTimeout(()=>b.textContent='Sao chép',1800)}));

/* chuyển trang mượt */
if(!R)document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
 const u=new URL(a.href,location.href);
 if(u.origin!==location.origin||/^(mailto|tel):/.test(u.protocol)||(u.pathname===location.pathname&&u.search===location.search))return;
 e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=u.href,200);
});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
}
