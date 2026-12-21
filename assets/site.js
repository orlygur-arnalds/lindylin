(function(){
  var b=document.querySelector('.menu'),n=document.getElementById('nav');
  function set(o){n.hidden=!o;b.setAttribute('aria-expanded',o)}
  b.addEventListener('click',function(){set(n.hidden)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!n.hidden){set(false);b.focus()}});
  document.addEventListener('click',function(e){if(!n.hidden&&!e.target.closest('header'))set(false)});
  document.querySelectorAll('.photogallery-block').forEach(function(g){
    var t=g.querySelector('.track');
    function go(d){var m=t.scrollWidth-t.clientWidth,x=t.scrollLeft+d*t.clientWidth;t.scrollTo({left:x<-5?m:x>m+5?0:x,behavior:'smooth'})}
    g.querySelector('.prev').onclick=function(){go(-1)};g.querySelector('.next').onclick=function(){go(1)};
  });
  // YouTube only allows embedded players on a real web address, so files opened from disk just follow the link.
  if(location.protocol.indexOf('http')===0)document.querySelectorAll('.yt[data-yt]').forEach(function(a){
    a.addEventListener('click',function(e){if(!a.dataset.yt)return;e.preventDefault();var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.title=a.getAttribute('aria-label');
      var d=document.createElement('div');d.className='yt';d.style.aspectRatio=a.style.aspectRatio;d.appendChild(f);a.replaceWith(d)});
  });
})();
