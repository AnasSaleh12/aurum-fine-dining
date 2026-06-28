// =================== NAVIGATION ===================
function navigate(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const el=document.getElementById('page-'+page);
  if(el){el.classList.add('active');window.scrollTo({top:0,behavior:'smooth'});}
  document.querySelectorAll('[data-page]').forEach(a=>{
    a.classList.toggle('active',a.dataset.page===page);
  });
  setTimeout(initReveal,100);
  if(page==='home')initCounters();
}

// =================== LOADING ===================
window.addEventListener('load',()=>{
  setTimeout(()=>{
    document.getElementById('loading').classList.add('hidden');
    initReveal();
    initCounters();
    setTimeout(()=>{document.getElementById('cookie').classList.add('show');},2000);
  },2400);
});

// =================== CURSOR ===================
const cursor=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cursor.style.left=mx+'px';cursor.style.top=my+'px';});
function animRing(){rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(animRing);}
animRing();
document.querySelectorAll('a,button,.menu-cat,.gallery-item').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.transform='translate(-50%,-50%) scale(2.5)';ring.style.transform='translate(-50%,-50%) scale(1.5)';});
  el.addEventListener('mouseleave',()=>{cursor.style.transform='translate(-50%,-50%) scale(1)';ring.style.transform='translate(-50%,-50%) scale(1)';});
});

// =================== SCROLL EFFECTS ===================
window.addEventListener('scroll',()=>{
  const st=window.scrollY,dh=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById('scroll-progress').style.width=(st/dh*100)+'%';
  document.getElementById('navbar').classList.toggle('scrolled',st>80);
  document.getElementById('back-top').classList.toggle('visible',st>400);
});

// =================== REVEAL ===================
function initReveal(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');}});
  },{threshold:0.12});
  document.querySelectorAll('.page.active .reveal,.page.active .reveal-left,.page.active .reveal-right,.page.active .reveal-scale').forEach(el=>{
    if(!el.classList.contains('visible'))obs.observe(el);
  });
}

// =================== COUNTERS ===================
function initCounters(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const target=+el.dataset.count;
    let current=0;const step=target/60;
    const int=setInterval(()=>{current=Math.min(current+step,target);el.textContent=Math.floor(current)+(target===98?'%':target===3?'★':'');if(current>=target)clearInterval(int);},24);
  });
}

// =================== PARTICLES ===================
const pContainer=document.getElementById('particles');
if(pContainer){
  for(let i=0;i<18;i++){
    const p=document.createElement('div');p.className='particle';
    p.style.cssText=`left:${Math.random()*100}%;top:${60+Math.random()*40}%;--dur:${6+Math.random()*10}s;--delay:${Math.random()*6}s;`;
    pContainer.appendChild(p);
  }
}

// =================== MOBILE MENU ===================
function toggleMobile(){
  document.getElementById('hamburger').classList.toggle('open');
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMobile(){
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
}

// =================== MENU TABS ===================
function switchCat(btn,cat){
  document.querySelectorAll('.menu-cat').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.menu-items').forEach(m=>m.classList.remove('active'));
  btn.classList.add('active');
  const el=document.getElementById('cat-'+cat);
  if(el){el.classList.add('active');el.querySelectorAll('.reveal').forEach(r=>{r.classList.remove('visible');setTimeout(()=>r.classList.add('visible'),50);});}
}

// =================== LIGHTBOX ===================
function openLightbox(src){
  document.getElementById('lightbox-img').src=src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeLightbox(){
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow='';
}
document.getElementById('lightbox').addEventListener('click',e=>{if(e.target===e.currentTarget)closeLightbox();});

// =================== TESTIMONIALS SLIDER ===================
let currentSlide=0;
function goSlide(i){
  currentSlide=i;
  document.getElementById('tTrack').style.transform=`translateX(-${i*100}%)`;
  document.querySelectorAll('.slider-dot').forEach((d,idx)=>d.classList.toggle('active',idx===i));
}
setInterval(()=>{goSlide((currentSlide+1)%2);},6000);

// =================== RESERVATION FORM ===================
function submitReservation(){
  const form=document.getElementById('reservation-form');
  const success=document.getElementById('success-msg');
  form.style.opacity='0';form.style.transform='translateY(-20px)';
  setTimeout(()=>{form.style.display='none';success.style.display='block';success.style.animation='fadeUp 0.6s ease forwards';},400);
}

// =================== FAQ ===================
function toggleFaq(btn){
  const answer=btn.nextElementSibling;
  btn.classList.toggle('open');
  answer.classList.toggle('open');
}

// =================== COOKIE ===================
function acceptCookie(){
  document.getElementById('cookie').style.transform='translateY(100%)';
}

// =================== BACK TO TOP ===================
document.getElementById('back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// =================== PARALLAX HERO BG ===================
window.addEventListener('scroll',()=>{
  const hero=document.querySelector('#page-home .hero-bg');
  if(hero&&document.getElementById('page-home').classList.contains('active')){
    hero.style.transform=`scale(1.1) translateY(${window.scrollY*0.25}px)`;
  }
});

// init reveal on load
setTimeout(initReveal,300);