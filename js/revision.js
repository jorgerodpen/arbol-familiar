const idc=x=>/^[fi]\d+$/.test(x.id||'')?` <span class="sub" style="font-size:12px;margin:0">${esc(x.id)}</span>`:'';
/* con el filtro de rama, los avisos también se limitan a esa rama (los de la IA no llevan personas: solo salen en «Ambas ramas») */
const notasDup=()=>(S.rv?.notas||[]).filter(n=>enRama(n.par));
const ETQ={'BIRT.DATE':'Fecha de nacimiento','BIRT.PLAC':'Lugar de nacimiento','DEAT.DATE':'Fecha de defunción','DEAT.PLAC':'Lugar de defunción','MARR.DATE':'Fecha de la boda',NAME:'Nombre',NOTE:'Nota'};
const EVT={BAPM:'Bautizo',BURI:'Entierro',RESI:'Residencia',OCCU:'Oficio',EMIG:'Emigración',CENS:'Censo'},evTxt=p=>`${EVT[p.tipo]||p.tipo}${p.valor?': '+p.valor:''}${p.fecha?' · '+fd(p.fecha):''}${p.lugar?' · '+p.lugar:''}`;
const ITIPO={parentesco:'Parentesco',identidad:'Identidad',lugar:'Lugar',hecho:'Hecho'},IORIG={archivo:'Un archivo',prensa:'Prensa',familia:'La familia',arbol:'El árbol',documento:'Un documento',concentracion:'Una concentración'};
const RTV=['prop','ind','fuentes','avisos'];
const revHead=()=>{const c=S.cnt||{},T=[['prop','Propuestas'],['ind','Indicios'],['fuentes','Fuentes'],['avisos','Avisos']];
  return `<h1>Revisar</h1><div class="seg" role="tablist">${T.map(([v,n])=>`<button role="tab" data-view="${v}" class="${S.view===v?'on':''}">${n}${c[v]?` <span class="n">${c[v]}</span>`:''}</button>`).join('')}</div>`};
/* una línea por propuesta ya decidida */
function resumenProp(p){
  const who=S.indi[p.persona]?nm(p.persona):'',dn=(p.fuente||'').split('/').pop(),doc=S.D.find(d=>d.name===dn),ids=String(p.valor||'').split(',').map(x=>x.trim()).filter(x=>S.indi[x]).map(nm).join(', ');
  if(p.campo==='VINCULAR'||p.campo==='ARCHIVAR')return `Vincular «${doc?.title||dn}» con ${ids||'una persona'}`;
  if(p.campo==='PARIENTE'){const n=p.nuevo||{};return `Añadir a ${p.existente?nm(p.existente):`${n.nombre||''} ${n.apellidos||''}`.trim()} como ${{padre:'padre',madre:'madre',pareja:'pareja',hijo:'hijo/a'}[p.relacion]||p.relacion} de ${who}`}
  if(p.campo==='DOCUMENTO')return `Documento «${p.titulo||dn||'sin título'}»${p.menciona?' (menciona a '+p.menciona+')':''}`;
  if(p.campo==='EVENTO')return `${evTxt(p)} de ${who}`;
  if(p.campo==='NOTE')return `Nota en la ficha de ${who}: ${p.valor}`;
  if(p.campo==='NAME')return `Nombre de ${who}: ${String(p.valor||'').replace(/\//g,'')}`;
  return `${ETQ[p.campo]||p.campo} de ${who}: ${fd(p.valor||'')}`}
const decididas=()=>[...(S.acep||[]).map(p=>({p,ok:1,f:p.aceptada})),...(S.rech||[]).map(p=>({p,ok:0,f:p.rechazada}))].sort((a,b)=>String(b.f||'').localeCompare(String(a.f||'')));
function vProp(){
  const link=p=>p.campo==='VINCULAR'||p.campo==='ARCHIVAR';
  const card=(p,i)=>{
    const who=S.indi[p.persona]?nm(p.persona):p.persona,dn=p.fuente?p.fuente.split('/').pop():'',doc=S.D.find(d=>d.name===dn);
    const src=docChips(p.fuente,'vsrc',i,p.region||p.cita?' · ver la parte señalada':'');
    const quote=p.cita?`<i>«${dud(esc(p.cita))}»</i>${nDud(p.cita)?` <span class="dudn">${ic('warning-outline')} lectura dudosa</span>`:''} `:'',chips=src.replace(/^<div class="why">Documentos?: /,'').replace(/<\/div>$/,'');
    let h,b='';
    if(link(p)){h=`Vincular el documento <b>${esc(doc?.title||dn)}</b> con ${p.valor.split(',').map(x=>`<b>${esc(S.indi[x.trim()]?nm(x.trim()):x)}</b>`).join(', ')}`}
    else if(p.campo==='PARIENTE'){
      const n=p.nuevo||{},nom=p.existente?nm(p.existente):`${n.nombre||''} ${n.apellidos||''}`.trim(),rel={padre:'padre',madre:'madre',pareja:'pareja',hijo:'hijo/a'}[p.relacion]||p.relacion;
      h=`Añadir a <b>${esc(nom)}</b> ${p.existente?'(ya está en el árbol) ':''}como ${rel} de <b>${esc(who)}</b>`;
      const dt=[n.sexo==='F'?'mujer':n.sexo==='M'?'hombre':'',n.nac&&'nacimiento '+fd(n.nac),n.lugar].filter(Boolean).join(' · ');b=dt?`<div class="chg"><span class="new">${esc(dt)}</span></div>`:'';
    }
    else if(p.campo==='DOCUMENTO'){
      const u=/^https?:\/\//.test(p.url||'')?p.url:'',ids=(p.valor||p.persona||'').split(',').map(x=>x.trim()).filter(Boolean);
      h=p.fuente?`He encontrado este documento que menciona a <b>${esc(p.menciona||ids.map(x=>S.indi[x]?nm(x):x).join(', ')||p.titulo||'una persona de la familia')}</b>: <i>${esc(p.titulo||dn)}</i>. ¿Quieres que lo analice?`:`Guardar el documento en línea <b>${esc(p.titulo||'sin título')}</b>${ids.length?' y vincularlo con '+ids.map(x=>`<b>${esc(S.indi[x]?nm(x):x)}</b>`).join(', '):''}`;
      b=`<div class="chg"><span class="new">${esc([p.tipo,p.fecha,p.institucion].filter(Boolean).join(' · '))}</span>${u?` <a href="${esc(u)}" target="_blank" rel="noopener">Abrir el documento en su web de origen ${ic('open-outline')}</a>`:''}</div>`;
      if((p.indicios||[]).length)b+=`<div class="why"><b>Si lo aceptáis, se apuntarán estos indicios</b> (cosas que sugiere pero no demuestra):<ul style="margin:6px 0 0 18px;padding:0">${p.indicios.map(x=>`<li>${esc(x.titulo)}</li>`).join('')}</ul></div>`;
    }
    else if(p.campo==='NAME'){const[g0,s0]=S.indi[p.persona]?split(p.persona):['',''];h=`Cambiar el nombre de <b>${esc(who)}</b>`;b=`<div class="chg"><span class="old">${esc([g0,s0].filter(Boolean).join(' ')||'(sin nombre)')}</span> ${ic('arrow-forward-outline')} <span class="new">${esc(String(p.valor||'').replace(/\//g,''))}</span></div>`}
    else if(p.campo==='EVENTO'){h=`Añadir a la ficha de <b>${esc(who)}</b> este hecho: <b>${esc(EVT[p.tipo]||p.tipo)}</b>`;b=`<div class="chg"><span class="new">${esc(evTxt({...p,tipo:''}).replace(/^ · /,'')||'(sin fecha ni lugar)')}</span></div>`}
    else if(p.campo==='NOTE'){h=`Añadir una nota a la ficha de <b>${esc(who)}</b>`;b=`<div class="chg"><span class="new">${esc(p.valor)}</span></div>`}
    else{
      const cur=p.campo==='MARR.DATE'?fd(get(S.fam[p.familia]||{kids:[]},'MARR.DATE')):S.indi[p.persona]?fd(get(S.indi[p.persona],p.campo)):'',et=(ETQ[p.campo]||p.campo).toLowerCase();
      h=`${cur?'Cambiar':'Completar'} el ${et} de <b>${esc(who)}</b>`;
      b=`<div class="chg"><span class="old">${esc(cur||'(sin dato)')}</span> ${ic('arrow-forward-outline')} <span class="new">${esc(fd(p.valor))}</span></div>`;
    }
    return `<div class="sheet"><div style="font-size:18px">${h}</div>${b}${p.motivo?`<div class="why">${esc(fd(p.motivo))}</div>`:''}${quote||chips?`<div class="why">${quote}${chips}</div>`:''}
      ${S.rej===i?`<label style="display:block;margin-top:10px;font-size:14px">Añadir contexto <span class="sub">(opcional: la IA lo leerá)</span></label><textarea id="rj" rows="3" placeholder="Ej.: Es otra persona con el mismo nombre; en la familia siempre se le llamó de otra forma…"></textarea>
      <button class="b" data-act="rechaza2" data-i="${i}">Rechazar</button><button class="b o" data-act="cancela">Cancelar</button>`
      :`<button class="b" data-act="acepta" data-i="${i}">${p.campo==='DOCUMENTO'&&p.fuente?'Sí, analizarlo':'Aceptar'}</button><button class="b o" data-act="rechaza" data-i="${i}">${p.campo==='DOCUMENTO'&&p.fuente?'No':'Rechazar'}</button>`}</div>`;
  };
  const isD=p=>p.campo==='DOCUMENTO'&&p.fuente,pr=([p])=>{const L=[p.persona,...(link(p)?String(p.valor).split(',').map(s=>s.trim()):[])];return enRama(L)&&enBusq(L)},oth=S.prop.map((p,i)=>[p,i]).filter(([p])=>!isD(p)).filter(pr),dcs=S.prop.map((p,i)=>[p,i]).filter(([p])=>isD(p)).filter(pr);
  const grupo=dcs.length>1?`<div class="sheet"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-size:18px">La IA ha encontrado ${dcs.length} documentos</b><button class="b" data-act="aceptadocs" style="margin:0">Analizar todos</button></div><details class="grp" style="margin-top:10px"><summary class="sub" style="cursor:pointer">Ver uno a uno</summary>${dcs.map(([p,i])=>card(p,i)).join('')}</details></div>`:dcs.map(([p,i])=>card(p,i)).join('');
  $('#stage').innerHTML=`<div class="col">${revHead()}<p class="sub">Cambios que sugiere la IA. No se cambia nada hasta que aceptes.</p>${oth.map(([p,i])=>card(p,i)).join('')}${grupo||''}${S.prop.length?'':'<p class="sub">No hay propuestas pendientes.</p>'}${decididas().length?`<details style="margin-top:18px"><summary class="sub" style="cursor:pointer">Ya decididas (${decididas().length})</summary>${decididas().slice(0,60).map(({p,ok,f})=>`<div class="sheet" style="padding:10px 14px"><span class="chip" style="cursor:default;background:${ok?'var(--ok-bg-3)':'var(--bad-bg)'}">${ok?ic('checkmark-outline')+' Aceptada':ic('close-outline')+' Rechazada'}${f?' · '+esc(f):''}</span> ${esc(resumenProp(p))}${p.explicacion?`<div class="why"><b>Contexto:</b> ${esc(p.explicacion)}</div>`:''}</div>`).join('')}</details>`:''}</div>`;
}
/* si el documento no se puede traer solo, queda como indicio con el enlace de origen */
function aIndicio(p){
  const u=/^https?:\/\//.test(p.url||'')?p.url:'';
  (S.ind=S.ind||[]).push({id:'i'+Date.now().toString(36),personas:(p.valor||p.persona||'').split(',').map(x=>x.trim()).filter(x=>S.indi[x]),titulo:'Documento por localizar: '+(p.titulo||'sin título'),
    motivo:p.motivo||'',falta:'Abrir el enlace, localizar el documento y subirlo a la carpeta Documentos (o fotografiar la página).',enlace:u,fuente:'',cita:p.cita||'',tipo:'documento',valoracion:'',comentarios:[],estado:'abierto'});
}
async function guardaOnline(p){
  if(!S.dir)return false;
  const u=/^https?:\/\//.test(p.url||'')?p.url:'';let b;
  try{if(!u)throw 0;const r=await fetch(u);if(!r.ok)throw 0;b=await r.blob();if(!/pdf|image\//.test(b.type))throw 0}
  catch{return false}
  const ext=b.type.includes('pdf')?'pdf':b.type.split('/')[1].split('+')[0].replace('jpeg','jpg'),d=await dirOf(['Documentos'],true),
    n=await uniq(d,`${(p.titulo||'Documento en línea').replace(/[\\/:*?"<>|]/g,'').slice(0,80)}.${ext}`);
  await writeFile(d,n,b);
  S.D.push({name:n,ids:(p.valor||p.persona||'').split(',').map(x=>x.trim()).filter(x=>S.indi[x]),title:p.titulo||''});S.D.sort(byName);await saveVinc();
  S.dd[n]={fecha:p.fecha||'',lugar:'',comentario:`Fuente: ${p.institucion||'archivo oficial'} — ${u}`};await writeFile(S.dir,'docdatos.json',JSON.stringify(S.dd,null,1));
  return true;
}
/* un documento que la IA descargó espera la decisión de la familia: la IA no lo analiza hasta que se acepte */
async function marcaDescarga(p,estado){if(!S.dir)return;const n=(p.fuente||'').split('/').pop(),L=await readJson('descargas.json',[]),e=L.find(x=>x.archivo===n);if(e){e.estado=estado;await writeFile(S.dir,'descargas.json',JSON.stringify(L,null,1))}}
async function saveAcep(){if(S.dir)await writeFile(S.dir,'aceptadas.json',JSON.stringify(S.acep||[],null,1))}
async function saveRv(){if(S.dir)await writeFile(S.dir,'revisado.json',JSON.stringify(S.rv||{},null,1))}
async function saveFte(){if(S.dir)await writeFile(S.dir,'fuentes.json',JSON.stringify(S.fte||[],null,1))}
async function saveInd(){if(S.dir)await writeFile(S.dir,'indicios.json',JSON.stringify(S.ind||[],null,1))}
const FL=s=>(s||'').split(';').map(x=>x.trim()).filter(Boolean);
const docChips=(s,act,i,extra,url)=>{const l=FL(s);return l.length?`<div class="why">${l.length>1?'Documentos':'Documento'}: ${l.map((f,j)=>{if(/^https?:\/\//.test(f))return `<a class="chip" href="${esc(f)}" target="_blank" rel="noopener">${ic('open-outline')} Abrir en su web</a>`;   /* un enlace de la fuente no es un archivo sin descargar */
const n=f.split('/').pop(),d=S.D.find(d=>d.name===n);if(!d&&act==='isrc')return /^https?:\/\//.test(url||'')?`<a class="chip off" href="${esc(url)}" target="_blank" rel="noopener">${ic('document-text-outline')} Sin descargar: ${esc(n)}</a>`:`<span class="chip off">${ic('document-text-outline')} Sin descargar: ${esc(n)}</span>`;return `<span class="chip" data-act="${act}" data-i="${i}" data-j="${j}">${ic('document-text-outline')} ${esc(d?.title||n)}${j===0?(extra||''):''}</span>`}).join(' ')}</div>`:''};
const docsDe=ids=>S.D.filter(d=>(d.ids||[]).some(i=>ids.includes(i))).map(d=>d.name);
const nameChips=(names,label)=>{const l=[...new Set(names)];return l.length?`<div class="why">${label||(l.length>1?'Documentos':'Documento')}: ${l.map(n=>{const d=S.D.find(d=>d.name===n);return d?`<span class="chip" data-act="odoc" data-n="${esc(n)}">${ic('document-text-outline')} ${esc(d.title||n)}</span>`:''}).join(' ')}</div>`:''};
/* Indicios: cosas que aún no se pueden corroborar pero pueden estar en los documentos */
function vInd(){
  const all=(S.ind||[]).map((x,i)=>[x,i]),ab=all.filter(([x])=>(!x.estado||x.estado==='abierto')&&enRama(x.personas)&&enBusq(x.personas)&&(!S.itipo||x.tipo===S.itipo)).sort((a,b)=>(a[0].prioridad||2)-(b[0].prioridad||2)),cl=all.length-ab.length;
  const card=([x,i])=>{
    const ps=(x.personas||[]).filter(id=>S.indi[id]),cm=x.comentarios||[],h=x.hoja||[],
      falta=x.falta||(h.find(q=>q.estado==='pendiente'||q.estado==='pedir')||{}).paso||'',nsr=h.filter(q=>q.estado==='sin_resultado').length,
      mas=[IORIG[x.origen]&&`<b>Origen:</b> ${IORIG[x.origen]}`,x.grado&&`<b>Grado:</b> ${esc({probable:'Probable',posible:'Posible',sin_resolver:'Sin resolver',refutado:'Refutado'}[x.grado]||x.grado)}`,x.a_favor&&`<b>A favor:</b> ${esc(fd(x.a_favor))}`,x.en_contra&&`<b>En contra:</b> ${esc(fd(x.en_contra))}`,x.cambiaria&&`<b>Qué cambiaría el grado:</b> ${esc(fd(x.cambiaria))}`,
        x.cita&&`<b>El documento dice:</b> <i>«${dud(esc(x.cita))}»</i>`,/^https?:\/\//.test(x.enlace||'')&&`<b>Enlace de origen:</b> <a href="${esc(x.enlace)}" target="_blank" rel="noopener">Abrir en su web ${ic('open-outline')}</a>`,x.valoracion&&`<b>Valoración de la IA:</b> ${esc(fd(x.valoracion))}`].filter(Boolean);
    return `<div class="sheet"><div style="font-size:18px">${esc(x.titulo)}${idc(x)}${x.origen==='familia'?' <span class="chip" style="font-size:12px;cursor:default">pista de la familia</span>':''}${ITIPO[x.tipo]?` <span class="chip" style="font-size:12px;cursor:default">${ITIPO[x.tipo]}</span>`:''}</div>${rapido(x)}
      ${ps.length?`<div class="why">Personas: ${ps.map(id=>`<span class="chip" data-act="tperson" data-id="${id}">${esc(nm(id))}</span>`).join(' ')}</div>`:''}
      ${x.motivo?`<div class="why">${esc(fd(x.motivo))}</div>`:''}
      <div class="why"><b>Por demostrar.</b>${falta?` Falta: ${esc(fd(falta))}`:''}${nsr?` La IA ya probó ${nsr} vía${nsr>1?'s':''} sin resultado.`:''}</div>
      ${docChips(x.fuente,'isrc',i,'',x.enlace)}
      ${mas.length?`<details><summary>Ver más</summary>${mas.map(t=>`<div class="why">${t}</div>`).join('')}</details>`:''}
      ${x.anadir?(x.puesto?`<div class="why">* Ya está en el árbol como <b>por demostrar</b>. Se confirma al aceptar una propuesta con documento, o se quita desde su ficha.</div>`:`<button class="b o" data-act="iponer" data-i="${i}">Añadir al árbol (por demostrar)</button>`):''}
      ${cm.map(c=>`<div class="why" style="border-left:3px solid var(--line);padding-left:10px"><b>Contexto${c.fecha?' ('+esc(c.fecha)+')':''}:</b> ${esc(c.texto)}${c.revisado?`${c.respuesta?`<br><i>IA: ${esc(c.respuesta)}</i>`:''}`:' <span class="sub">(la IA lo revisará en su próxima pasada)</span>'}</div>`).join('')}
      ${S.irj===i?`<label style="display:block;margin-top:10px;font-size:14px">Añadir contexto <span class="sub">(lo que sepáis o recordéis: la IA lo usará para buscar)</span></label><textarea id="irj" rows="3"></textarea>
        <button class="b" data-act="icom2" data-i="${i}">Guardar</button><button class="b o" data-act="icancela">Cancelar</button>`
      :`<button class="b o" data-act="icom" data-i="${i}">Añadir contexto</button>`}</div>`};
  const np=S.npista,form=np?`<div class="sheet"><div style="font-size:18px">Nueva pista</div>
      <p class="sub" style="margin:4px 0 8px">Algo que habéis visto en una página (aunque sea un árbol de otra web, o una que la IA no puede abrir) y que puede ayudar a encontrar documentos oficiales. La IA no entrará en esa web: usará lo que escribáis como punto de partida. Si allí hay documentos, descargadlos y subidlos en Documentos.</p>
      <label style="display:block;font-size:14px">¿Qué habéis visto?</label><input id="np_t" value="${esc(np.titulo||'')}" placeholder="Ej.: Aparece un «Mario Vega» nacido en 1830 que podría ser el padre de Antonio" style="width:100%">
      <label style="display:block;font-size:14px;margin-top:8px">Más detalle <span class="sub">(fechas, lugares, nombres de padres, quién lo subió…)</span></label><textarea id="np_n" rows="3">${esc(np.nota||'')}</textarea>
      <label style="display:block;font-size:14px;margin-top:8px">Enlace <span class="sub">(opcional)</span></label><input id="np_u" value="${esc(np.url||'')}" placeholder="https://…" style="width:100%">
      <label style="display:block;font-size:14px;margin-top:8px">Persona del árbol relacionada <span class="sub">(opcional)</span></label><input id="np_p" list="np_l" placeholder="Empieza a escribir un nombre" style="width:100%"><datalist id="np_l">${Object.keys(S.indi).map(id=>`<option value="${esc(nm(id))}">`).join('')}</datalist>
      <div style="margin-top:10px"><button class="b" data-act="npista2">Guardar pista</button><button class="b o" data-act="ncancela">Cancelar</button></div></div>`
    :`<button class="b" data-act="npista" style="margin:4px 0 6px">＋ Añadir una pista</button>`;
  $('#stage').innerHTML=`<div class="col">${revHead()}${form}${(()=>{const T=Object.keys(ITIPO).filter(t=>all.some(([x])=>x.tipo===t));return T.length?`<div style="margin:4px 0 8px">${[['','Todos'],...T.map(t=>[t,ITIPO[t]])].map(([t,n])=>`<button class="chip${(S.itipo||'')===t?' on':''}" data-act="itipo" data-t="${t}">${n}</button>`).join(' ')}</div>`:''})()}<p class="sub">Cosas que parecen posibles pero aún no demuestra ningún documento. Podéis añadir contexto para que la IA lo busque.</p>${ab.map(card).join('')||'<p class="sub">No hay indicios abiertos.</p>'}${all.filter(([x])=>x.estado==='descartado').length?`<details style="margin:8px 0"><summary class="sub" style="cursor:pointer">Refutados (${all.filter(([x])=>x.estado==='descartado').length})</summary>${all.filter(([x])=>x.estado==='descartado').map(([x])=>`<div class="sheet"><div style="font-size:16px">${esc(x.titulo)}</div>${x.valoracion?`<div class="why">${esc(x.valoracion)}</div>`:''}</div>`).join('')}</details>`:''}</div>`;
}
async function saveRech(){if(S.dir)await writeFile(S.dir,'rechazadas.json',JSON.stringify(S.rech||[],null,1))}
const pk=p=>JSON.stringify([p.campo,p.persona,p.valor,p.fuente,p.titulo,p.relacion]);
/* la IA o el lanzador pueden haber añadido propuestas al archivo desde que lo cargamos: se conservan en vez de pisarlas */
async function savePropuestas(){if(!S.dir)return;try{const mine=new Set(S.prop.map(pk));for(const p of await readJson('propuestas.json',[])){const k=pk(p);if(!(S.propSeen||new Set()).has(k)&&!mine.has(k)){S.prop.push(p);S.propSeen.add(k)}}}catch{}await writeFile(S.dir,'propuestas.json',JSON.stringify(S.prop,null,1))}

