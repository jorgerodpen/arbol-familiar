const TC=new Map();  /* miniaturas ya generadas: al buscar o cambiar de página no se vuelven a bajar de Drive (en el móvil eso agotaba la memoria y la app se reiniciaba) */
async function thumbs(){
  await Promise.all([...document.querySelectorAll('[data-th]:not([data-ok])')].map(async im=>{
    im.dataset.ok=1;const name=im.dataset.th,d=S.D.find(x=>x.name===name);
    if(d?.demo){im.innerHTML=`<img src="${d.demo.url}">`;return}
    if(TC.has(name)){im.innerHTML=TC.get(name);return}
    im.classList.add('ld');
    try{const f=await readFile(await dirOf(['Documentos']),name);
      if(f&&f.type.startsWith('image/'))im.innerHTML=`<img src="${URL.createObjectURL(f)}">`;else if(f&&f.type==='application/pdf'){const c=await pdfThumb(f);if(c){im.innerHTML=`<img src="${c.toDataURL('image/jpeg',.7)}">`}}
      if(im.querySelector('img'))TC.set(name,im.innerHTML)}catch{}
    im.classList.remove('ld');
  }))
}
const pids=d=>d.ids.filter(i=>S.indi[i]);
const dlabel=d=>{const l=pids(d);return l.length?esc(l.slice(0,2).map(short).join(', '))+(l.length>2?` +${l.length-2}`:''):'<b>Sin vincular</b>'};
const quien=d=>d.who?`Subido por ${d.who}${d.fecha&&!isNaN(new Date(d.fecha))?' · '+new Date(d.fecha).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'}):''}`:'';
/* casi ningún documento tiene fecha escrita a mano: se saca del título («…, 6 de junio de 1883», «…, enero de 1906», «…1859») */
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function titFecha(s){const ys=[...(s||'').matchAll(/\b(1[4-9]\d\d|20\d\d)\b/g)];if(!ys.length)return 0;const y=ys[ys.length-1],pre=s.slice(0,y.index).toLowerCase(),m=pre.match(/(?:(\d{1,2})\s+de\s+)?(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\s+de\s*$/);
  return +y[1]*10000+(m?(MESES.indexOf(m[2])+1)*100+(+m[1]||0):0)}
function pendientes(){return S.D.filter(d=>!(d.tr||d.title)&&enRama(pids(d))&&/\.(pdf|jpe?g|png|tiff?)$/i.test(d.name))}
function fnv(n){let h=2166136261;for(let i=0;i<n.length;i++){h^=n.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,'0')}   /* igual que clave() del lanzador */
function dBar(){const P=pendientes().length,k=S.dpick.size;
  return S.dsel?`<span class="sub">${k} elegido${k===1?'':'s'} (toca los documentos sin transcribir)</span><button class="b" data-act="tmulti" data-m="sel" ${k?'':'disabled'}>Transcribir los elegidos</button><button class="b o" data-act="dpickall">Elegir todos los pendientes (${P})</button><button class="b o" data-act="dsel">Cancelar</button>`
    :P?`<button class="b o" data-act="tmulti" data-m="todos">Transcribir todos los pendientes (${P})</button><button class="b o" data-act="dsel">Elegir cuáles…</button>`:''}
function dGrid(){
  const f=S.dfilter||'todos',q=norm(S.dq||'');
  const items=S.D.map((d,i)=>({d,i})).filter(({d})=>
    (f==='todos'||(f==='vinc'?pids(d).length:f==='sinp'?!(d.tr||d.title):!pids(d).length))&&
    enRama(pids(d))&&(!q||norm(d.name+' '+d.title+' '+pids(d).map(nm).join(' ')).includes(q)));
  const o=S.dord||'nombre',tm=d=>d.fecha&&!isNaN(new Date(d.fecha))?+new Date(d.fecha):0,dk=d=>dkey(S.dd[d.name]?.fecha)||titFecha(d.title);
  const lab=d=>(d.title||d.name).replace(/^[^\p{L}\p{N}]+/u,'');/* alfabético por lo que se lee en la tarjeta (el título), no por el nombre del archivo */
  if(o==='nombre')items.sort((a,b)=>lab(a.d).localeCompare(lab(b.d),'es',{sensitivity:'base',numeric:true}));else if(o==='nuevos')items.sort((a,b)=>tm(b.d)-tm(a.d));else if(o==='fecha')items.sort((a,b)=>(dk(a.d)||9e9)-(dk(b.d)||9e9));
  const PS=30,np=Math.max(1,Math.ceil(items.length/PS));S.dpage=Math.min(S.dpage||0,np-1);
  const pg=items.slice(S.dpage*PS,S.dpage*PS+PS),pager=np>1?`<div class="pager"><button class="b o" data-act="dpage" data-p="${S.dpage-1}" ${S.dpage?'':'disabled'}>‹ Anterior</button><span class="sub">Página ${S.dpage+1} de ${np} · ${items.length} documentos</span><button class="b o" data-act="dpage" data-p="${S.dpage+1}" ${S.dpage<np-1?'':'disabled'}>Siguiente ›</button></div>`:'';
  if(!items.length)return `<p class="sub">${!S.dir&&!S.sample?'Entra primero con Google para guardar documentos.':'No hay documentos con estos filtros.'}</p>`;
  if(f==='sinv')return pg.map(({d,i})=>`<div class="sheet" style="overflow:hidden"><div class="th" data-th="${esc(d.name)}" style="width:84px;height:100px;float:right;margin-left:10px"></div><b>${esc(d.title||d.name)}</b><small class="sub" style="display:block">${esc(d.name)}</small>${quien(d)?`<small class="sub" style="display:block">${esc(quien(d))}</small>`:''}<div style="margin-top:6px">${(S.stage[d.name]||[]).map(x=>`<span class="chip">${esc(nm(x))} <span data-act="unstage" data-i="${i}" data-p="${x}" title="Quitar">${ic('close-outline')}</span></span>`).join('')}</div><div style="display:flex;gap:8px;margin-top:8px;max-width:560px;flex-wrap:wrap"><input type="text" class="pp-input" placeholder="${(S.stage[d.name]||[]).length?'Añadir otra persona…':'¿A quién menciona? Puedes elegir varias'}" id="asg${i}" style="margin:0;flex:1;min-width:180px"><button class="b" data-act="archivar" data-i="${i}">Vincular${(S.stage[d.name]||[]).length?' ('+S.stage[d.name].length+')':''}</button><button class="b o" data-act="vopen" data-i="${i}">Abrir</button></div></div>`).join('')+pager;
  return `<div class="gal">${pg.map(({d,i})=>`<div class="tile${S.dsel&&S.dpick.has(d.name)?' pick':''}" data-act="vopen" data-i="${i}">${S.dsel&&!d.tr&&!d.title?`<span class="ck">${S.dpick.has(d.name)?'✓':''}</span>`:''}<div class="th" data-th="${esc(d.name)}" style="height:200px;padding:6px">${esc(d.name)}</div><div style="margin-top:6px;line-height:1.25">${esc(d.title||d.name)}</div><small>${dlabel(d)}</small>${quien(d)?`<small class="sub" style="display:block">${esc(quien(d))}</small>`:''}${d.title?'':`<small class="sub" style="display:block">${ic('hourglass-outline')} La IA aún no lo ha leído</small>`}</div>`).join('')}</div>`+pager;
}
function vDocs(){
  const f=['sinv','vinc','sinp'].includes(S.dfilter)?S.dfilter:'todos',DR=S.D.filter(d=>enRama(pids(d))),nsv=DR.filter(d=>!pids(d).length).length,nv=DR.length-nsv,nsp=DR.filter(d=>!(d.tr||d.title)).length;
  $('#stage').innerHTML=`<div class="col" data-drop=""><h1 style="font:500 34px var(--serif);margin:.1em 0 .4em">Documentos</h1>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px"><button class="b ${f==='todos'?'':'o'}" data-act="dfilter" data-f="todos">Todos</button><button class="b ${f==='vinc'?'':'o'}" data-act="dfilter" data-f="vinc">Vinculados${nv?` (${nv})`:''}</button><button class="b ${f==='sinv'?'':'o'}" data-act="dfilter" data-f="sinv">Sin vincular${nsv?` (${nsv})`:''}</button><button class="b ${f==='sinp'?'':'o'}" data-act="dfilter" data-f="sinp">Sin procesar${nsp?` (${nsp})`:''}</button>
      <input type="text" id="dq" placeholder="Buscar por título o persona…" value="${esc(S.dq)}" style="width:260px;margin:0">
      <select id="dord" class="so"><option value="nombre"${(S.dord||'nombre')==='nombre'?' selected':''}>Orden: nombre</option><option value="nuevos"${S.dord==='nuevos'?' selected':''}>Orden: últimos subidos</option><option value="fecha"${S.dord==='fecha'?' selected':''}>Orden: fecha del documento (antiguos primero)</option></select>
      <span style="flex:1"></span><label class="b" style="color:var(--ink-btn-text)">+ Añadir documentos<input type="file" multiple hidden data-up=""></label></div>
    ${S.D.length?'':'<div class="drop">Arrastra aquí los documentos, o pulsa «Añadir documentos». Un documento puede mencionar a <b>varias personas</b>: lo vinculas a todas al abrirlo.</div>'}
    <div id="dbar" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px">${dBar()}</div>
    <div id="dgrid">${dGrid()}</div></div>`;
  thumbs();
}
