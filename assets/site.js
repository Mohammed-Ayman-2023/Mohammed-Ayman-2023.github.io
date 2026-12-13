(function(){
  var d=document, root=d.documentElement;
  // mobile menu
  var btn=d.querySelector('.menu-btn'), hdr=d.querySelector('.site-header');
  if(btn){btn.addEventListener('click',function(){var o=hdr.classList.toggle('menu-open');btn.setAttribute('aria-expanded',o?'true':'false');});}
  // header shadow, back-to-top, reading progress
  var top=d.querySelector('.to-top'), bar=d.querySelector('.progress');
  function onScroll(){var y=window.scrollY;if(hdr)hdr.classList.toggle('scrolled',y>8);if(top)top.classList.toggle('show',y>700);
    if(bar){var h=d.documentElement.scrollHeight-window.innerHeight;bar.style.width=(h>0?Math.min(100,y/h*100):0)+'%';}}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(top)top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  // reveal on scroll
  var els=d.querySelectorAll('main > section, main > article, main > div > article, .rec, .job');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.06});
    els.forEach(function(el){el.classList.add('reveal');io.observe(el);});
  }
  // filters (projects, blog)
  d.querySelectorAll('[data-filter-group]').forEach(function(group){
    var target=d.querySelector(group.getAttribute('data-filter-group'));
    group.querySelectorAll('button[data-filter]').forEach(function(b){
      b.addEventListener('click',function(){
        var f=b.getAttribute('data-filter');
        group.querySelectorAll('button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');});
        target.querySelectorAll('[data-cat]').forEach(function(it){var cats=it.getAttribute('data-cat').split(' ');it.classList.toggle('is-hidden',!(f==='all'||cats.indexOf(f)>-1));});
        var pin=d.querySelector('[data-hide-when-filtered]');if(pin)pin.classList.toggle('is-hidden',f!=='all');
      });
    });
  });
  // bibtex toggles + copy
  d.querySelectorAll('[data-toggle]').forEach(function(b){
    var t=d.getElementById(b.getAttribute('data-toggle'));
    b.addEventListener('click',function(){var h=t.hasAttribute('hidden');if(h)t.removeAttribute('hidden');else t.setAttribute('hidden','');b.setAttribute('aria-expanded',h?'true':'false');});
  });
  d.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){var t=d.getElementById(b.getAttribute('data-copy'));if(!t||!navigator.clipboard)return;
      navigator.clipboard.writeText(t.innerText).then(function(){var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o;},1400);});});
  });
  // 3D tilt on cards and figures (fine pointers only)
  if(window.matchMedia&&matchMedia('(pointer: fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    d.querySelectorAll('.card, .pin, .tile, .rec, .entry > .fig, .post-card').forEach(function(el){
      if(el.closest('.hero3d'))return;
      el.classList.add('tilt');
      if(getComputedStyle(el).position==='static')el.style.position='relative';
      var g=d.createElement('span');g.className='glare';g.setAttribute('aria-hidden','true');el.appendChild(g);
      var raf=0;
      el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,m=Math.min(7,2600/Math.max(r.width,260));
        cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){el.classList.add('tilting');el.style.transform='perspective(1000px) rotateX('+((0.5-y)*m).toFixed(2)+'deg) rotateY('+((x-0.5)*m).toFixed(2)+'deg) translateZ(0) translateY(-3px)';el.style.setProperty('--gx',(x*100)+'%');el.style.setProperty('--gy',(y*100)+'%');});});
      el.addEventListener('pointerleave',function(){cancelAnimationFrame(raf);el.classList.remove('tilting');el.style.transform='';});
    });
  }
  var w=window;

  // cursor ring (fine pointers)
  if(window.matchMedia&&matchMedia('(pointer: fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var ring=d.createElement('div');ring.className='cursor-ring';ring.setAttribute('aria-hidden','true');d.body.appendChild(ring);
    var cx=-100,cy=-100,rx=-100,ry=-100;
    d.addEventListener('pointermove',function(e){cx=e.clientX;cy=e.clientY;ring.classList.add('on');var t=e.target.closest&&e.target.closest('a,button,[role=button],.tilt');ring.classList.toggle('hot',!!t);},{passive:true});
    d.addEventListener('pointerleave',function(){ring.classList.remove('on');});
    (function loop(){rx+=(cx-rx)*.2;ry+=(cy-ry)*.2;ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';requestAnimationFrame(loop);})();
  }
  // portal header: transparent header while the portal is under it
  var portal=d.querySelector('.portal');
  if(portal){var pt=function(){d.body.classList.toggle('portal-top',portal.getBoundingClientRect().bottom>70);};pt();w.addEventListener('scroll',pt,{passive:true});}

  // year
  d.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear();});
})();
