/* Approved page interactions. No network calls; contact.js owns actual submission. */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  var root=document.querySelector('.approved-page');
  if(!root)return;
  if('IntersectionObserver' in window&&!reduce.matches){
    var observer=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('inview');observer.unobserve(e.target)}})},{threshold:.12});
    root.querySelectorAll('.rule-in').forEach(function(el){observer.observe(el)});
  }
  var f=document.getElementById('contactForm');
  if(!f)return;
  var fields=Array.from(f.querySelectorAll('[data-core]')), reveal=f.querySelector('.interest-reveal'), hint=f.querySelector('.formhint');
  var shown=false,timer,scrollTimer;
  function valid(){return fields.every(function(x){var v=x.value.trim();return v&&x.checkValidity()&&(x.type!=='tel'||(/^[0-9\\s+\\-().]+$/.test(v)&&v.replace(/\\D/g,'').length>=10));});}
  function open(scroll){if(shown||!valid())return;shown=true;f.classList.add('complete');reveal.inert=false;reveal.setAttribute('aria-hidden','false');hint.hidden=true;
    if(scroll)scrollTimer=setTimeout(function(){var active=document.activeElement;if(!f.contains(active)&&active!==document.body)return;if(fields.includes(active))return;var t=reveal.querySelector('.interest-content'),r=t.getBoundingClientRect();if(r.top>innerHeight*.65||r.bottom>innerHeight)t.scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});},reduce.matches?0:420);
  }
  f.classList.add('progressive-ready');reveal.inert=true;reveal.setAttribute('aria-hidden','true');hint.hidden=false;
  fields.forEach(function(el){
    el.addEventListener('input',function(){clearTimeout(timer);if(valid())timer=setTimeout(function(){open(false);},850)});
    el.addEventListener('change',function(){open(true)});
    el.addEventListener('blur',function(){if(valid()){if(!shown)open(true);else if(!reduce.matches){clearTimeout(scrollTimer);scrollTimer=setTimeout(function(){if(document.activeElement===document.body||reveal.contains(document.activeElement))reveal.querySelector('.interest-content').scrollIntoView({block:'nearest',behavior:'smooth'});},200)}}});
  });
  f.addEventListener('submit',function(){open(false);},true);
  f.addEventListener('reset',function(){clearTimeout(timer);clearTimeout(scrollTimer);shown=false;f.classList.remove('complete');reveal.inert=true;reveal.setAttribute('aria-hidden','true');hint.hidden=false;f.querySelectorAll('[data-interest]').forEach(function(b){b.setAttribute('aria-pressed','false')})});
  window.addEventListener('pageshow',function(){open(false)});
  open(false);
})();