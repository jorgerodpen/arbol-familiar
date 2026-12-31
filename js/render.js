/* ---------- render general ---------- */
const VIEWS={arbol:vArbol,docs:vDocs,lugares:vLugares,time:vTime,prog:vProg,fuentes:vHuecos,avisos:vHuecos,prop:vProp,ind:vInd};
async function render(){
  RM=null;
  document.querySelectorAll('#nav [data-view]:not(#nvRev)').forEach(b=>b.classList.toggle('on',b.dataset.view===S.view));
  document.querySelector('#nav .on')?.scrollIntoView({inline:'center',block:'nearest'});
  
  if(S.vv!==S.view){S.vz=null;S.vv=S.view;S.bq='';$('#q').value='';$('#res').innerHTML=''}
  const vq=['arbol','lugares','time','prop','ind','fuentes'].includes(S.view);$('#qw').style.display=vq?'':'none';document.body.classList.toggle('conq',vq);   /* solo donde filtra algo; Documentos ya tiene su caja */
  $('#q').placeholder=S.view==='arbol'?'Buscar':'Filtrar por persona';
  if(S.view!=='lugares'&&S.lmap){S.lmap.remove();S.lmap=null}
  const tr=$('#trail');
  if(S.view==='arbol'&&S.path.length>1){tr.style.display='flex';tr.innerHTML=`<button data-act="goback" title="Atrás" ${S.pi?'':'disabled'}>${ic('arrow-back-outline')}</button><button data-act="goforward" title="Adelante" ${S.pi<S.path.length-1?'':'disabled'}>${ic('arrow-forward-outline')}</button><i> </i>`+S.path.map((id,k)=>`${k?'<i>›</i>':''}<button data-act="goroot" data-i="${k}" title="${esc(nm(id))}" ${k===S.pi?'disabled':''} style="${k>S.pi?'opacity:.55':''}">${k?esc(short(id)):ic('home-outline')+' '+esc(clabel(id))}</button>`).join('')}else tr.style.display='none';
  const nI=(S.ind||[]).filter(x=>(!x.estado||x.estado==='abierto')&&enRama(x.personas)).length,nP=S.prop.filter(p=>enRama([p.persona,...(p.campo==='VINCULAR'||p.campo==='ARCHIVAR'?String(p.valor).split(',').map(s=>s.trim()):[])])).length,
    nA=Object.keys(S.indi).length?dupCandidates().length+loose().length+avisos().length+dupDocs().length+chkAvisos().length:0,nF=(S.fte||[]).filter(x=>x.estado!=='consultada'&&enRama(x.personas)).length,rv=nP+nI+nA+nF;
  S.cnt={prop:nP,ind:nI,fuentes:nF,avisos:nA};if(RTV.includes(S.view))S.rtab=S.view;
  const nb=$('#nvRev');nb.dataset.view=S.rtab||(nP?'prop':nI?'ind':nF?'fuentes':nA?'avisos':'prop');nb.classList.toggle('on',RTV.includes(S.view));$('#nRev').textContent=rv?`(${rv})`:'';
  
  {const rb=$('#rama'),R=Object.keys(S.indi).length?ramas():null;rb.style.display=R&&(R.pat.size||R.mat.size)&&S.view!=='prog'?'':'none';rb.textContent=S.rama==='pat'?'Paterna':S.rama==='mat'?'Materna':'Ambas ramas';rb.classList.toggle('on',!!S.rama)}
  const bn=$('#banner');bn.style.display=S.demo?'block':'none';bn.textContent=S.sample?'Ejemplo con datos inventados':'Sin entrar: no se guarda nada';
  $('#ctl').style.display=(S.view==='arbol'||S.view==='lugares')&&S.root?'flex':'none';$('#gens').style.display=S.view==='arbol'?'':'none';$('#nvMas').classList.toggle('on',S.view==='prog');
  const st=$('#stage');st.className=S.view==='arbol'?'fan tch':S.view==='lugares'?'map tch':'';
  if(!Object.keys(S.indi).length){welcome();return renderPanel()}
  await VIEWS[S.view]();renderPanel();pintaDudosas();
}
/* lo sin confirmar (y lo que cuelga de ello) se ve en rojo también en las listas: chips de personas y resultados del buscador */
function pintaDudosas(){const D=dudosas();document.querySelectorAll('.chip[data-id],.chip[data-pid],[data-pick],.fl[data-id]').forEach(e=>e.classList.toggle('scd',D.has(e.dataset.id||e.dataset.pid||e.dataset.pick)))}

