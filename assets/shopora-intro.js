/* Keep the Shopora opening brief and never block the page indefinitely. */
(function(){
  var intro=document.getElementById('shopora-intro');
  if(!intro)return;
  var closed=false;
  function closeIntro(){
    if(closed)return;
    closed=true;
    intro.classList.add('is-leaving');
    window.setTimeout(function(){if(intro.parentNode)intro.parentNode.removeChild(intro);},750);
  }
  if(document.readyState==='complete')window.setTimeout(closeIntro,450);
  else window.addEventListener('load',function(){window.setTimeout(closeIntro,450);},{once:true});
  window.setTimeout(closeIntro,2600);
})();
