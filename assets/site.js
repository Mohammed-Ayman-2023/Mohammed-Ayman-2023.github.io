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
  // year
  d.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear();});
})();
