{
const RM=matchMedia('(prefers-reduced-motion: reduce)'),R=RM.matches;
const root=document.documentElement;root.classList.add('js');
const $=id=>document.getElementById(id);

/* hiện dần khi cuộn tới và gỡ .rv sau khi xong để không đè transition hover */
const finishRv=el=>el.classList.remove('rv','in');
const io=new IntersectionObserver(es=>{
 for(const e of es){
  if(!e.isIntersecting)continue;
  const el=e.target;
  io.unobserve(el);
  if(R){finishRv(el);continue;}
  el.classList.add('in');
  const d=parseFloat(getComputedStyle(el).transitionDelay)||0;
  const tid=setTimeout(()=>finishRv(el),d*1000+720);
  el.addEventListener('transitionend',ev=>{
   if(ev.target===el&&ev.propertyName==='opacity'){clearTimeout(tid);finishRv(el);}
  },{once:true});
 }
},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* header + menu điện thoại */
const hdr=$('hdr'),mb=$('mb');
const setMenu=o=>{
 hdr.classList.toggle('open',o);
 mb.setAttribute('aria-expanded',o);
 mb.setAttribute('aria-label',o?'Đóng menu':'Mở menu');
 document.body.classList.toggle('lock',o&&innerWidth<=960);
};
mb.addEventListener('click',()=>setMenu(!hdr.classList.contains('open')));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&hdr.classList.contains('open')){setMenu(false);mb.focus();}});
document.addEventListener('click',e=>{if(hdr.classList.contains('open')&&!e.target.closest('header'))setMenu(false);});
addEventListener('resize',()=>{if(innerWidth>960)setMenu(false);},{passive:true});

/* chủ đề sáng, tối */
$('tg').addEventListener('click',()=>{
 const cur=root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
 const n=cur==='dark'?'light':'dark';
 root.dataset.theme=n;
 try{localStorage.setItem('theme',n)}catch{}
});

/* gộp scroll listener (header thu gọn + thanh tiến độ + nút lên đầu) với rAF và cache scrollHeight */
const topBtn=$('totop');
let maxScroll=Math.max(0,root.scrollHeight-innerHeight);
const updateMaxScroll=()=>{maxScroll=Math.max(0,root.scrollHeight-innerHeight);};
let scrollRaf=0;
const applyScroll=()=>{
 scrollRaf=0;
 const y=scrollY,sc=y>16;
 root.classList.toggle('hs',sc);
 hdr.classList.toggle('s',sc);
 if(topBtn)topBtn.classList.toggle('on',y>600);
};
const onScroll=()=>{if(!scrollRaf)scrollRaf=requestAnimationFrame(applyScroll);};
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{updateMaxScroll();onScroll();},{passive:true});
addEventListener('load',()=>{updateMaxScroll();applyScroll();});
if('ResizeObserver' in window)new ResizeObserver(()=>{updateMaxScroll();onScroll();}).observe(document.body);
applyScroll();
if(topBtn)topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:R?'auto':'smooth'}));


/* sao chép email, số điện thoại */
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Đã chép';}
 catch{b.textContent='Hãy chép thủ công';}
 setTimeout(()=>b.textContent='Sao chép',1800);
}));

/* màn cảm ứng rộng: chạm lần đầu vào "Dịch vụ" mở menu con, chạm lần hai mới chuyển trang */
const ddA=document.querySelector('.dd>a');
if(ddA){const dd=ddA.parentElement;ddA.setAttribute('aria-haspopup','true');
 ddA.addEventListener('click',e=>{if(innerWidth>960&&matchMedia('(hover:none)').matches&&!dd.classList.contains('open')){e.preventDefault();e.stopImmediatePropagation();dd.classList.add('open')}},true);
 document.addEventListener('click',e=>{if(!e.target.closest('.dd'))dd.classList.remove('open')});}

/* FAQ mở mượt (tắt khi reduced-motion) */
if(!R){
 document.querySelectorAll('.faq details').forEach(det=>{
  const sum=det.querySelector('summary'),ans=det.querySelector('p');
  if(!sum||!ans)return;
  let anim=null;
  sum.addEventListener('click',e=>{
   if(RM.matches)return;
   e.preventDefault();
   if(anim){anim.cancel();anim=null;det.style.height='';}
   if(det.open){
    const h=det.offsetHeight,sh=sum.offsetHeight;
    det.style.height=h+'px';
    anim=det.animate({height:[h+'px',sh+'px']},{duration:260,easing:'cubic-bezier(.22,.7,.2,1)'});
    ans.animate({opacity:[1,0]},{duration:180,easing:'ease-out'});
    anim.onfinish=()=>{det.open=false;det.style.height='';anim=null;};
   }else{
    const sh=det.offsetHeight;
    det.open=true;
    const eh=det.offsetHeight;
    det.style.height=sh+'px';
    anim=det.animate({height:[sh+'px',eh+'px']},{duration:300,easing:'cubic-bezier(.22,.7,.2,1)'});
    ans.animate({opacity:[0,1],transform:['translateY(-4px)','none']},{duration:260,easing:'cubic-bezier(.22,.7,.2,1)'});
    anim.onfinish=()=>{det.style.height='';anim=null;};
   }
  });
 });
}

/* đếm số */
const cio=new IntersectionObserver(es=>{
 for(const e of es)if(e.isIntersecting){
  const b=e.target,n=+b.dataset.n,suf=b.dataset.s||'',pre=b.dataset.p||'';
  cio.unobserve(b);
  if(R){b.textContent=pre+n+suf;continue;}
  const t0=performance.now(),d=1300;
  const f=t=>{const p=Math.min(1,(t-t0)/d),v=Math.round(n*(1-Math.pow(1-p,3)));b.textContent=pre+v+suf;if(p<1)requestAnimationFrame(f)};
  requestAnimationFrame(f);
 }
},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(b=>{if(R)b.textContent=(b.dataset.p||'')+b.dataset.n+(b.dataset.s||'');cio.observe(b);});

/* ước tính chi phí */
const est=$('est');
if(est){
 const D={'do-an':{t:'Chỉnh sửa, tối ưu đồ án',a:150000,b:300000,d:'Bàn giao trong khoảng 2 đến 5 ngày, tùy mức độ'},
  'sua-bc':{t:'Chỉnh sửa tiểu luận, báo cáo đồ án',a:70000,b:120000,d:'Giá tùy mức độ đề tài'},
  'viet-tl':{t:'Viết tiểu luận, có trích dẫn nguồn',a:400000,b:700000,d:'Giá tùy mức độ đề tài, không đạo văn'},
  'web':{t:'Làm Web, Phần mềm và Tool',n:1,d:'Giá thương lượng theo yêu cầu của sản phẩm'},
  'ui':{t:'Thiết kế giao diện',n:1,d:'Giá thương lượng theo yêu cầu của sản phẩm'}};
 const lv=$('lv'),P=$('est-p'),fmt=n=>n.toLocaleString('vi-VN')+'đ';
 const upd=()=>{
  const k=est.querySelector('input[name=dv]:checked').value,d=D[k],l=+lv.value;
  $('est-t').textContent=d.t;$('est-d').textContent=d.d;$('lvl').hidden=!!d.n;
  P.textContent=d.n?'Thương lượng':fmt(Math.round((d.a+(d.b-d.a)*l/2)/5000)*5000);
  if(!R){P.classList.remove('pop');void P.offsetWidth;P.classList.add('pop');}
 };
 est.addEventListener('input',upd);upd();
}

/* thanh điều hướng trong trang: đánh dấu mục đang xem */
const sn=$('subnav');
if(sn){
 const links=[...sn.querySelectorAll('a')],map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
 const so=new IntersectionObserver(es=>{
  for(const e of es)if(e.isIntersecting){
   links.forEach(l=>l.classList.remove('on'));
   const a=map.get(e.target.id);
   if(a){a.classList.add('on');const nv=a.parentElement;const ar=a.getBoundingClientRect(),nr=nv.getBoundingClientRect();nv.scrollTo({left:nv.scrollLeft+ar.left-nr.left-(nv.clientWidth-ar.width)/2,behavior:RM.matches?'auto':'smooth'});}
  }
 },{rootMargin:'-40% 0px -55% 0px'});
 map.forEach((a,id)=>{const t=document.getElementById(id);if(t)so.observe(t);});
}

}
