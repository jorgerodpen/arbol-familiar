/* ---------- desplegable de personas ---------- */
const pop=$('#pop');let popEl=null;
const sugg=id=>{const n=S.indi[id],b=yr(get(n,'BIRT.DATE')),pl=get(n,'BIRT.PLAC').split(',')[0],pa=parents(id).filter(Boolean).map(x=>split(x)[0]).join(' y ');
  return `<div data-pid="${id}">${esc(nm(id))}<small>${esc([b&&'nac. '+b,pl,pa&&'hijo/a de '+pa].filter(Boolean).join(' · ')||'sin más datos')}</small></div>`};
function showPop(t,q){
  const words=norm(q).split(/\s+/).filter(Boolean),g=genMap();
  let l=Object.keys(S.indi);
  if(!words.length)l=t.id==='dpf'?l.filter(i=>S.D.some(d=>d.ids.includes(i))):l.sort((a,b)=>(g[a]||99)-(g[b]||99));
  else l=findPeople(q,10);
  const r=t.getBoundingClientRect();
  pop.style.left=Math.min(r.left,innerWidth-300)+'px';pop.style.top=r.bottom+4+'px';pop.style.minWidth=Math.max(280,r.width)+'px';
  pop.innerHTML=l.slice(0,10).map(sugg).join('')||'<div><small>Nadie con ese nombre</small></div>';pop.style.display='block';
}
function pickPerson(id){
  const mm=popEl.id.match(/^asg(\d+)$/);
  if(mm){const n=S.D[+mm[1]].name;S.stage[n]=[...new Set([...(S.stage[n]||[]),id])];pop.style.display='none';$('#dgrid').innerHTML=dGrid();thumbs();return}
  if(popEl.id==='vasg'){pop.style.display='none';linkDoc(S.D[S.vi].name,id).then(()=>openDoc(S.vi)).then(render);return}
  popEl.value=nm(id);popEl.dataset.pid=id;pop.style.display='none';
  if(popEl.id==='dpf'){S.dpage=0;S.dperson=id;render()}
}
document.addEventListener('focusin',e=>{if(e.target.classList?.contains('pp-input')){popEl=e.target;showPop(e.target,e.target.dataset.pid?'':e.target.value)}});
document.addEventListener('input',e=>{
  const t=e.target;if(!t.classList?.contains('pp-input'))return;
  popEl=t;delete t.dataset.pid;
  if(!t.value&&t.id==='dpf'&&S.dperson){S.dperson='';pop.style.display='none';return render()}
  showPop(t,t.value);
});
pop.addEventListener('mousedown',e=>{const d=e.target.closest('[data-pid]');if(d&&popEl){e.preventDefault();pickPerson(d.dataset.pid)}});
document.addEventListener('mousedown',e=>{if(!e.target.closest('#pop')&&!e.target.classList?.contains('pp-input'))pop.style.display='none'});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')pop.style.display='none';
  if(e.key==='Enter'&&popEl&&pop.style.display==='block'&&e.target===popEl){const d=pop.querySelector('[data-pid]');if(d){e.preventDefault();pickPerson(d.dataset.pid)}}
});

