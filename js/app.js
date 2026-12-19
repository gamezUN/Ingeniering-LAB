(() => {
 const $=(s,root=document)=>root.querySelector(s);
 const keys=['space-prediction','space-observation','space-drawing','eng-idea','eng-why','eng-improve','lab-predict','lab-see','lab-explain','lab-question'];
 document.querySelectorAll('[data-save]').forEach(el=>{const key=el.dataset.save;try{el.value=localStorage.getItem('davidlab:'+key)||'';}catch(e){}});
 document.querySelectorAll('[data-save-button]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-save]').forEach(el=>{try{localStorage.setItem('davidlab:'+el.dataset.save,el.value)}catch(e){}});const status=$('#saveStatus');if(status)status.textContent='Guardado en este dispositivo ✓';}));
 const done=['space-visited','eng-visited','lab-visited'];const path=location.pathname.split('/').pop();const map={'espacio.html':done[0],'ingenieria.html':done[1],'laboratorio.html':done[2]};
 if(map[path]){try{localStorage.setItem('davidlab:'+map[path],'yes')}catch(e){}}
 const visited=done.filter(k=>{try{return localStorage.getItem('davidlab:'+k)==='yes'}catch(e){return false}}).length;
 const bar=$('#progressBar');if(bar)bar.style.width=(visited/3*100)+'%';const pct=$('#progressPct');if(pct)pct.textContent=Math.round(visited/3*100)+'%';const txt=$('#progressText');if(txt)txt.textContent=visited+' de 3 mundos explorados';
 const year=$('#year');if(year)year.textContent=new Date().getFullYear();
})();