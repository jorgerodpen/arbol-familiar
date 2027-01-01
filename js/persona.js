/* ---------- panel de persona ---------- */
const docsOf=id=>S.D.filter(d=>d.ids.includes(id));
const frow=l=>l.map(i=>`<div class="frow" data-id="${i}"><div class="av">${ini(i)}</div><div>${esc(nm(i))}<small class="sub" style="display:block">${life(i)}</small></div></div>`).join('')||'<p class="sub">—</p>';
/* Documentos que respaldan o aportan contexto a un hecho mostrado en un lugar. Las historias
   usan sus fuentes explícitas; los hechos del GEDCOM usan los documentos vinculados a sus personas. */
function docsForPlaceEvent(e){
  const names=e.kind==='DOC'&&e.doc?[e.doc]:(e.fuentes||[]),out=[];
  for(const name of names){const i=S.D.findIndex(d=>d.name===name);if(i>=0&&!out.some(x=>x.i===i))out.push({i,d:S.D[i],source:true})}
  if(!out.length&&e.kind!=='HIST'){
    const ids=e.ids||[e.id];
    for(const d of S.D)if(pids(d).some(id=>ids.includes(id))){const i=S.D.indexOf(d);out.push({i,d,source:false})}
  }
  return out;
}
function placeEventText(e){
  if(e.text)return e.text;
  if(e.kind==='DOC')return S.dd[e.doc]?.comentario||'';
  const ids=(e.ids||[e.id]).filter(id=>S.indi[id]);
  const people=ids.map(nm).join(' y ');
  return e.kind==='BIRT'?`${people} nació${ids.length>1?'ieron':''}${e.place?' en este lugar':''}.`:
    e.kind==='DEAT'?`${people} falleció${ids.length>1?'ieron':''}${e.place?' en este lugar':''}.`:
    e.kind==='MARR'?`${people} contrajeron matrimonio${e.place?' en este lugar':''}.`:
    e.title||'';
}
function placeEventHtml(e){
  const people=(e.ids||[e.id]).filter(id=>S.indi[id]),docs=docsForPlaceEvent(e),text=placeEventText(e);
  return `<article class="place-card"><div class="meta">${esc(e.date?fd(e.date):'Fecha no indicada')} · ${e.kind==='DOC'?'Documento':'Hecho familiar'}</div><h4>${esc(e.title||'Hecho sin título')}</h4>${text?`<p class="desc">${esc(text)}</p>`:''}${people.length?`<div class="section-label">Personas implicadas</div><div class="chips">${people.map(id=>`<span class="chip" data-act="tperson" data-id="${id}">${esc(nm(id))}</span>`).join('')}</div>`:''}${docs.length?`<div class="section-label">Documentos ${docs.some(x=>x.source)?'que lo acreditan o describen':'vinculados'}</div><div class="doclinks">${docs.map(x=>`<span class="doclink" data-act="vopen" data-i="${x.i}" title="Abrir documento">${ic('document-text-outline')} ${esc(x.d.title||x.d.name)}</span>`).join('')}</div>`:''}</article>`;
}
async function renderPanel(){
  const el=$('#panel');
  if(S.place&&S.view==='lugares'){
    const{p,l}=S.place;el.classList.add('on');
    /* un mismo documento vinculado a varias personas es un solo hecho */
    const g=agrupa(l);
    el.innerHTML=`<div class="ph"><div><h2>${esc(p)}</h2><small>${new Set(l.flatMap(e=>e.ids||[e.id])).size} persona${new Set(l.flatMap(e=>e.ids||[e.id])).size>1?'s':''} · ${g.length} ${g.length===1?'hecho':'hechos'}</small></div><button class="x" data-act="cerrar">${ic('close-outline')}</button></div><div class="pb"><p class="sub" style="margin:0 0 8px">Aquí aparecen los hechos relacionados con este lugar, las personas del árbol que intervienen y los documentos disponibles.</p>${g.map(placeEventHtml).join('')}</div>`;return;
  }
  const id=S.sel;
  if(!id||!S.indi[id]){el.classList.remove('on');return}
  const n=S.indi[id],g=p=>get(n,p),docs=await docsOf(id);
  el.classList.add('on');
  const lk=l=>l.map(i=>`<span class="fl" data-id="${i}">${esc(nm(i))} <small>${life(i)}</small></span>`).join('<br>'),
    row=(k,v)=>v?`<tr><th>${k}</th><td>${v}</td></tr>`:'',
    fact=(d,pl)=>(g(d)||g(pl))?esc([fd(g(d)),g(pl)].filter(Boolean).join(' · ')):'',
    ps=par(id),sp=spouses(id),hj=children(id),hm=sibsAll(id);
  const info=`<table class="ib">${row('Nacimiento',fact('BIRT.DATE','BIRT.PLAC'))}${row('Defunción',fact('DEAT.DATE','DEAT.PLAC'))}${row('Estado',(nivel(id)===2?'● ':'○ ')+esc(NIVEL[nivel(id)]))}${row('Padres',ps.length?lk(ps):'')}${row('Pareja',sp.length?lk(sp):'')}${row('Hijos',hj.length?lk(hj):'')}${row('Hermanos',hm.length?lk(hm):'')}</table>`;
  const hist=histDe(id).map(h=>`<div class="ev"><div><small>${esc([h.fecha,h.lugar].filter(Boolean).join(' · '))}</small><h4>${esc(h.titulo)}</h4><p>${esc(h.texto||'')}</p>${(h.fuentes||[]).map(f=>`<span class="chip" data-act="vname" data-n="${esc(f)}">${ic('document-text-outline')} ${esc(f)}</span>`).join('')}</div></div>`).join('')+
    kids(n,'NOTE').map(k=>{const f=/^Familia: /.test(k.val);return `<div class="ev"><div><small>${f?'Lo que se cuenta en casa':'Nota'}</small><p>${esc(f?k.val.slice(9):k.val).replace(/\n/g,'<br>')}</p></div></div>`}).join('');
  const docsH=(docs.map(d=>`<div class="frow" data-act="vname" data-n="${esc(d.name)}"><div class="th" data-th="${esc(d.name)}" style="width:46px;height:58px;flex:none"></div><div><b style="font-weight:600">${esc(d.title||d.name)}</b><small class="sub" style="display:block">${pids(d).filter(x=>x!==id).length?'También: '+esc(pids(d).filter(x=>x!==id).map(short).join(', ')):esc(d.name)}</small></div></div>`).join('')||'<p class="sub">Todavía no hay documentos de esta persona.</p>')+
    `<div class="drop" data-drop="${id}">Arrastra documentos aquí o <label class="b" style="color:var(--ink-btn-text)">elegir archivos<input type="file" multiple hidden data-up="${id}"></label></div>`;
  const edit=`<h4>Añadir familiar</h4><p>${[['padre','Padre'],['madre','Madre'],['pareja','Pareja'],['hijo','Hijo/a'],['hermano','Hermano/a']].map(([k,t])=>`<button class="b ${S.add===k?'':'o'}" data-act="add" data-rel="${k}">+ ${t}</button>`).join('')}</p>
    ${S.add?`<div class="addf"><label>Nombre</label><input type="text" id="a1" placeholder="Nombre">
    <label>Apellidos</label><input type="text" id="a2" placeholder="Apellidos">
    ${S.add==='padre'||S.add==='madre'?'':`<label>Sexo</label><select id="a3"><option value="">Sin indicar</option><option value="M">Hombre</option><option value="F">Mujer</option></select>`}
    <label>Nacimiento (ej. 12/03/1921, 1921 o h. 1921)</label><input type="text" id="a4"><label>Lugar de nacimiento</label><input type="text" id="a5">
    <button class="b" data-act="addok">Añadir</button><button class="b o" data-act="addno">Cancelar</button></div>`:''}
    <p><button class="b o" data-act="lk" data-m="padre">Añadir padre o madre existente</button><button class="b o" data-act="lk" data-m="unir">Unir con otra ficha (duplicado)</button></p>
    ${S.link?`<label>${S.link==='unir'?'¿Con qué ficha se une?':'¿Quién es su padre o madre?'}</label><input type="text" class="pp-input" id="lkin" placeholder="Busca a la persona…"><button class="b" data-act="dolink">Aceptar</button>`:''}
    <h4>Datos de la ficha</h4><label>Nombre</label><input type="text" id="e6" value="${esc(split(id)[0])}">
    <label>Apellidos</label><input type="text" id="e7" value="${esc(split(id)[1])}">
    <label>Sexo</label><select id="e8"><option value="" ${g('SEX')?'':'selected'}>Sin indicar</option><option value="M" ${g('SEX')==='M'?'selected':''}>Hombre</option><option value="F" ${g('SEX')==='F'?'selected':''}>Mujer</option></select>
    <label>Nacimiento (ej. 12/03/1921, 1921 o h. 1921)</label><input type="text" id="e1" value="${esc(fromGed(g('BIRT.DATE')))}">
    <label>Lugar de nacimiento</label><input type="text" id="e2" value="${esc(g('BIRT.PLAC'))}">
    <label>Defunción</label><input type="text" id="e3" value="${esc(fromGed(g('DEAT.DATE')))}">
    <label>Lugar de defunción</label><input type="text" id="e4" value="${esc(g('DEAT.PLAC'))}">
    <label>Lo que se cuenta en casa (una historia, una anécdota, un recuerdo)</label><textarea id="e5" rows="3" style="width:100%;border:1px solid var(--line);border-radius:12px;padding:8px;font:inherit"></textarea>
    <button class="b" data-act="guardar">Guardar</button>
    <p style="margin-top:22px"><button class="b o" data-act="borrar" style="color:var(--danger)">Borrar a ${esc(nm(id))}</button></p>`;
  const keep=el.dataset.id===id?el.scrollTop:0;el.dataset.id=id;
  el.innerHTML=`<div class="ph"><div class="av">${ini(id)}</div><div><h2>${esc(nm(id))}</h2><small>${life(id)}</small>${(e=>[e.nac,e.def].filter(Boolean).map(t=>`<div class="est" title="Estimación orientativa, no consta en ningún documento ni se guarda en el árbol">≈ ${esc(t)}</div>`).join(''))(estimar(id))}</div><button class="x" data-act="cerrar">${ic('close-outline')}</button></div>
    ${scHtml(id)}<div class="pb">${info}<p><button class="b o" data-act="raiz">Ver árbol desde aquí</button></p>
    <h4>Historia</h4>${hist||'<p class="sub">Todavía no hay historias de esta persona.</p>'}
    <h4>Documentos (${docs.length})</h4>${docsH}
    <details ${S.add||S.link?'open':''}><summary>Editar ficha y añadir familiares</summary>${edit}</details></div>`;
  if(keep)el.scrollTop=keep;
  thumbs();pintaDudosas();
}
async function addFiles(target,files){
  if(!S.dir)return toast('Para guardar documentos entra primero con Google');
  const d=await dirOf(['Documentos'],true);
  busy('Subiendo documentos…');
  try{for(const f of files){const n=await uniq(d,f.name);await writeFile(d,n,f);S.D.push({name:n,ids:target?[target]:[],title:'',who:S.me||'',fecha:new Date().toISOString()})}
  S.D.sort(byName);await saveVinc()}finally{busy(false)}toast(`${files.length} documento(s) guardado(s)`);render();
}
async function linkDoc(name,id,on=true){
  const d=S.D.find(x=>x.name===name);if(!d)return false;
  d.ids=on?[...new Set([...d.ids,id])]:d.ids.filter(x=>x!==id);
  await saveVinc();return true;
}
/* parentesco propuesto: persona nueva (p.nuevo) o ya existente (p.existente); false si no se pudo */
/* aviso en la ficha de lo que está «sin confirmar» (viene de un indicio, falta documento oficial) */
/* al aceptar una propuesta con documento, lo que estaba «sin confirmar» y ella respalda pasa a confirmado */
async function scConfirma(p){let hit=false;
  const quita=(id,f)=>{const n=S.indi[id];if(!n)return;for(const k of scMarks(id).filter(f)){n.kids=n.kids.filter(q=>q!==k);const ind=(S.ind||[]).find(z=>z.id===k.kids?.[0]?.val);if(ind){ind.puesto=false;ind.estado='confirmado'}hit=true}};
  /* una marca «persona añadida desde un indicio» solo se confirma con una propuesta que una a esa persona con aquella de la que el indicio la colgó (o un documento que nombre a las dos); sus propios datos, padres o documentos no la prueban */
  const ids=[...new Set([p.persona,p.existente,...String(p.valor||'').split(',')].map(x=>String(x||'').trim()).filter(Boolean))];
  const liga=(id,k)=>{const ind=(S.ind||[]).find(z=>z.id===k.kids?.[0]?.val),a=ind?.anadir?.persona;if(!a||p.campo==='DOCUMENTO')return false;
    if(p.campo==='PARIENTE')return(p.persona===a&&p.existente===id)||(p.persona===id&&p.existente===a);
    return(p.campo==='VINCULAR'||p.campo==='ARCHIVAR')&&ids.includes(id)&&ids.includes(a)};
  if(p.campo!=='DOCUMENTO')for(const id of ids)quita(id,k=>(id===p.persona&&k.val===p.campo)||(k.val==='PERSONA'&&liga(id,k)));
  if(hit)await saveInd();return hit}
const scHtml=id=>{const L=scMarks(id);if(!L.length)return dudosas().has(id)?`<div class="why" style="margin:8px 14px;border-left:4px solid var(--warn);background:var(--warn-bg)"><b style="color:var(--warn)">* Sin confirmar</b><br>Cuelga de una persona sin confirmar: tampoco está probada hasta que se confirme esa.</div>`:'';const E={...ETQ,PERSONA:'Esta persona'};
  return `<div class="why" style="margin:8px 14px;border-left:4px solid var(--warn);background:var(--warn-bg)"><b style="color:var(--warn)">* ${L.some(k=>k.val==='PERSONA')?'Sin confirmar':L.length>1?'Datos sin confirmar':'Dato sin confirmar'}</b><br>${L.map((k,i)=>`<div style="margin-top:6px">${esc(k.val==='PERSONA'?'Esta persona se ha añadido a partir de un indicio':E[k.val]+': '+fd(get(S.indi[id],k.val))+' viene de un indicio')}; falta un documento oficial. Se confirma al aceptar una propuesta que lo respalde.<br><button class="b o" data-act="scno" data-id="${id}" data-i="${i}">${k.val==='PERSONA'?'Quitar del árbol':'Quitar este dato'}</button></div>`).join('')}</div>`};
function applyPariente(p){
  const id=p.persona,rel=p.relacion,n=p.nuevo||{};
  if(!S.indi[id])return toast('Esa persona ya no existe'),false;
  let x=p.existente;
  if(x){
    if(!S.indi[x])return toast('Esa persona ya no existe'),false;
    if(rel==='padre'||rel==='madre')linkParent(id,x);else if(rel==='hijo')linkParent(x,id);
    else{const m=get(S.indi[id],'SEX')==='F'?[x,id]:[id,x];mkFam(m[0],m[1],[])}
  }else{
    x=addRelative(id,rel,{given:n.nombre||'',sur:n.apellidos||'',sex:n.sexo||'',date:n.nac||'',plac:n.lugar||''});
    if(!x)return false;
    if(dudosas().has(id)){const ind=marcaInd(id);if(ind)S.indi[x].kids.push({tag:'_SINCONF',val:'PERSONA',kids:[{tag:'_INDICIO',val:ind,kids:[]}]})}   /* un familiar de alguien sin confirmar también nace sin confirmar */
    if(p.fuente)S.indi[x].kids.push({tag:'NOTE',val:`Añadido según ${FL(p.fuente).map(f=>f.split('/').pop()).join(', ')}${p.cita?': «'+p.cita+'»':''}`,kids:[]});
  }
  return x;
}
/* un hecho nuevo (bautizo, entierro, residencia, oficio…): puede haber varios del mismo tipo; no se repite el mismo (misma fecha y lugar) */
function addEvento(id,p){const n=S.indi[id],f=p.fecha||'',l=p.lugar?lugarFull(p.lugar):'',v=p.valor||'';
  if(kids(n,p.tipo).some(k=>(get(k,'DATE')||'')===f&&(get(k,'PLAC')||'')===l&&(k.val||'')===v))return;
  const k={tag:p.tipo,val:v,kids:[]};if(f)k.kids.push({tag:'DATE',val:f,kids:[]});if(l)k.kids.push({tag:'PLAC',val:l,kids:[]});
  if(p.fuente)k.kids.push({tag:'NOTE',val:`Fuente: ${p.fuente}`,kids:[]});n.kids.push(k)}
function applyField(id,campo,valor,fuente){
  const n=S.indi[id];
  if(campo==='NOTE')n.kids.push({tag:'NOTE',val:valor+(fuente?` (Fuente: ${fuente})`:''),kids:[]});
  else if(campo==='NAME'){set(n,'NAME',valor.replace(/\s+/g,' ').trim());if(fuente)n.kids.push({tag:'NOTE',val:`Nombre completo: ${valor.replace(/\//g,'')}. Fuente: ${fuente}`,kids:[]})}
  else{set(n,campo,valor);if(fuente)n.kids.push({tag:'NOTE',val:`${ETQ[campo]}: ${fd(valor)}. Fuente: ${fuente}`,kids:[]})}
}

