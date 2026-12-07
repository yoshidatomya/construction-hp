(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('.sp-nav');
  if(b&&n){
    b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';});
    n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded','false');document.body.style.overflow='';});});
  }
  document.querySelectorAll('form').forEach(function(f){
    f.addEventListener('submit',function(){var s=f.querySelector('button[type=submit]');if(s){s.disabled=true;s.textContent='送信しています…';}});
  });
})();

(function(){
  var d=document.documentElement;d.classList.add('js');
  var red=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* hero slideshow */
  var hero=document.querySelector('.hero');
  if(hero){
    requestAnimationFrame(function(){requestAnimationFrame(function(){hero.classList.add('ready');});});
    var f=hero.querySelectorAll('.slides figure'),cap=hero.querySelector('.hero-ui .cap'),cnt=hero.querySelector('.hero-ui .cnt b'),bar=hero.querySelector('.hero-ui .bar i'),i=0;
    function run(){if(!bar)return;bar.classList.remove('run');void bar.offsetWidth;bar.classList.add('run');}
    function go(n){f[i].classList.remove('on');i=n%f.length;var im=f[i].querySelector('img');if(im)im.loading='eager';f[i].classList.add('on');if(cap)cap.textContent=f[i].querySelector('figcaption').textContent;if(cnt)cnt.textContent=('0'+(i+1)).slice(-2);run();}
    if(f.length>1&&!red){f.forEach(function(x){var im=x.querySelector('img');if(im)im.loading='eager';});run();setInterval(function(){go(i+1);},6500);}
  }
  /* reveal */
  var els=document.querySelectorAll('.rv,.svc article,.works figure,.safe li');
  if('IntersectionObserver' in window&&!red){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target,p=t.parentNode,k=Array.prototype.indexOf.call(p.children,t)%4;t.style.transitionDelay=(t.closest('.hero')?'':(k*0.08)+'s');t.classList.add('in');io.unobserve(t);}});},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e);});
  }else{els.forEach(function(e){e.classList.add('in');});}
  /* parallax */
  var bgs=document.querySelectorAll('.stmt .bg');
  if(bgs.length&&!red){
    var tick=false;
    function upd(){tick=false;var vh=innerHeight;bgs.forEach(function(b){var r=b.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var p=(r.top+r.height/2-vh/2)/(vh+r.height);b.style.transform='translate3d(0,'+(p*-18)+'%,0)';});}
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});upd();
  }
})();
