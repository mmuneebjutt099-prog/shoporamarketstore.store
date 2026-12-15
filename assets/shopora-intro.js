/* Shopora Labs intro: play a complete short sequence, then reveal the page. */
(function(){
  var intro=document.getElementById('shopora-intro');
  if(!intro)return;
  var started=Date.now(),closed=false;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function closeIntro(){
    if(closed)return;
    closed=true;
    intro.classList.add('is-leaving');
    window.setTimeout(function(){if(intro.parentNode)intro.parentNode.removeChild(intro);},760);
  }
  function finish(){
    var wait=reduced?0:Math.max(0,2450-(Date.now()-started));
    window.setTimeout(closeIntro,wait);
  }
  if(document.readyState==='complete')finish();
  else window.addEventListener('load',finish,{once:true});
  window.setTimeout(closeIntro,4200);
})();
