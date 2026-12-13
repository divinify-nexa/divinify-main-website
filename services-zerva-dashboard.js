/* Enlarge original dashboard captures; no external dependencies. */
(()=>{'use strict';
const visual=document.querySelector('#software .zd-visual'),dialog=document.getElementById('zd-dialog');
if(!visual||!dialog)return;
const title=document.getElementById('zd-title'),large=document.getElementById('zd-large'),close=document.getElementById('zd-close');
visual.querySelectorAll('[data-zd-screen]').forEach(button=>button.addEventListener('click',()=>{
 const img=button.querySelector('img');
 title.textContent=button.dataset.zdScreen;large.src=img.src;large.alt=img.alt;
 if(!dialog.open)dialog.showModal();
}));
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
