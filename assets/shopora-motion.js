/* Subtle, purposeful motion for Shopora Labs components */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)return;
  var targets=document.querySelectorAll('.feature-card,.tool-directory-card,.latest-item,.category-grid>a,.section-heading,.newsletter-inner');
  if(!targets.length||!('IntersectionObserver' in window))return;
  document.documentElement.classList.add('sl-motion-enabled');
  targets.forEach(function(el,i){el.classList.add('sl-reveal');el.style.setProperty('--sl-reveal-delay',(i%4)*70+'ms');});
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  targets.forEach(function(el){observer.observe(el);});
})();
