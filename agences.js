'use strict';
const filter=document.querySelector('#filtre');
function update(){
 let count=0;
 for(const el of document.querySelectorAll('[data-secteur]')){
  el.hidden=filter.value!=='Tous'&&!el.dataset.secteur.includes(filter.value.toLowerCase());
  if(!el.hidden)count++;
 }
 document.querySelector('#total').textContent=count+(count>1?' agences':' agence');
}
filter.onchange=update;update();
for(const form of document.forms){
 const out=form.querySelector('output');
 form.oninput=()=>{out.hidden=true;out.replaceChildren()};
 form.onsubmit=e=>{
  e.preventDefault();
  const body=[...new FormData(form)].map(([key,val])=>key+' — '+val.trim()).join('\n\n');
  const preview=document.createElement('pre'),link=document.createElement('a');
  preview.textContent=body;
  link.href='mailto:contact@kiliankwiczor.com?subject='+encodeURIComponent('Clipping Studio · '+form.dataset.title)+'&body='+encodeURIComponent(body);
  link.textContent='Ouvrir ma messagerie';
  out.replaceChildren('Brouillon pour contact@kiliankwiczor.com',preview,link);out.hidden=false;link.focus();
 };
}
