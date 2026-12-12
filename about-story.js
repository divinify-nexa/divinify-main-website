/* One-time story divider reveal; content stays visible without JavaScript. */
(function(){
  var body=document.querySelector('.about-a .story-body');
  if(!body||!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){body.classList.add('draw');observer.disconnect();}
    });
  },{threshold:.1});
  observer.observe(body);
})();