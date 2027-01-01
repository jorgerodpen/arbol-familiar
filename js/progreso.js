function tablaProg(){
  const pg=progreso();
  const GN=[pg&&pg[0]&&pg[0].n>1?'Hermanos':'Tú','Padres','Abuelos','Bisabuelos','Tatarabuelos','Trastatarabuelos'],full=(a,b)=>a>=b?'<span style="color:var(--ok)">'+ic('checkmark-outline')+' '+a+'/'+b+'</span>':a+'/'+b;
  const tabla=pg?`<h3>Cuánto falta</h3><p class="sub">Antepasados de ${esc(clabel(S.root))}, generación a generación. Una celda completa lleva ${ic('checkmark-outline')}.</p>
    <div style="overflow:auto"><table class="pg"><tr><th>Generación</th><th>En el árbol</th><th>Nacimiento</th><th>Lugar</th><th>Defunción</th><th>Con documento</th></tr>
    ${pg.map(r=>`<tr><td>${r.g}. ${GN[r.g-1]||'Generación '+r.g}</td><td>${full(r.n,r.pos)}</td><td>${full(r.nac,r.n)}</td><td>${full(r.lug,r.n)}</td><td>${r.fall?full(r.fdat,r.fall):'–'}</td><td>${full(r.doc,r.n)}</td></tr>`).join('')}</table></div>
    ${(()=>{const sd=pg.flatMap(r=>r.sinDoc).slice(0,8),sp=pg.flatMap(r=>r.sinPadres).slice(0,8);return `${sd.length?`<p class="why"><b>Antepasados más cercanos sin ningún documento:</b> ${chips(sd)}</p>`:''}${sp.length?`<p class="why"><b>Antepasados cuyos padres aún no constan:</b> ${chips(sp)}</p>`:''}`})()}`:'';
  return tabla}
/* Padre contra madre: los antepasados de cada rama (sin hermanos ni descendientes), medidos contra los mismos huecos posibles */
function ramasProg(){
  if(!S.indi[S.root])return '';
  const [f,m]=parents(S.root);if(!f&&!m)return '';
  const doc=id=>S.D.some(d=>d.ids.includes(id));
  /* año del propio documento: su fecha en la ficha del documento o, si no la tiene, la más antigua de las historias que lo citan (nunca la fecha en que se subió a Drive) */
  const fdoc=d=>{const y=+yr((S.dd[d.name]||{}).fecha||'')||0;if(y)return y;let m=0;for(const k in S.hist)for(const h of S.hist[k])if((h.fuentes||[]).includes(d.name)){const v=+yr(h.fecha||'')||0;if(v&&(!m||v<m))m=v}return m};
  const lado=x=>{const gens=[];let cur=x&&!tentP(x)?[x]:[];const seen=new Set(cur);
    for(let g=1;g<=10&&cur.length;g++){gens.push(cur);const nx=[];for(const id of cur)for(const p of par(id))if(!seen.has(p)&&!tentP(p)){seen.add(p);nx.push(p)}cur=nx}
    return gens};
  const G=[lado(f),lado(m)],H=Math.max(3,...G.map(g=>g.length)),pos=2**H-1;
  const st=(gens,x)=>{const todos=gens.flat(),n=gens.slice(0,H).flat().length;let c=0;while(c<gens.length&&gens[c].length===2**c)c++;
    const ys=todos.map(i=>({i,y:+yr(get(S.indi[i],'BIRT.DATE'))||0})).filter(a=>a.y).sort((a,b)=>a.y-b.y)[0];
    const dy=S.D.filter(d=>d.ids.some(i=>todos.includes(i))).map(fdoc).filter(Boolean).sort((a,b)=>a-b)[0];
    return{n,pct:Math.round(100*n/pos),c,g:gens.length,dy,ys,doc:todos.filter(doc).length,ndoc:todos.length,
      nl:todos.filter(i=>get(S.indi[i],'BIRT.DATE')&&get(S.indi[i],'BIRT.PLAC')).length,abiertas:todos.filter(i=>!parc(i).length).length}};
  const A=G.map(st),pc=(a,b)=>b?Math.round(100*a/b):0,NM=['','','hasta los abuelos','hasta los bisabuelos','hasta los tatarabuelos','hasta los trastatarabuelos'];
  const col=['var(--paterna)','var(--materna)'],gana=[0,0];
  const fila=(t,v,txt,mejor,barra)=>{const w=mejor==null?-1:v[0]===v[1]?-1:(mejor==='max'?v[0]>v[1]:v[0]<v[1])?0:1;if(w>=0)gana[w]++;
    return `<tr><td>${t}</td>${[0,1].map(k=>`<td${w===k?' style="font-weight:600;color:var(--ok)"':''}>${txt[k]}</td>`).join('')}</tr>`};
  /* filas con dos puntos en juego: el porcentaje y la cifra absoluta */
  const gan=(v)=>v[0]===v[1]?-1:v[0]>v[1]?0:1;
  const fila2=(t,ab,pct,den)=>{const wa=gan(ab),wp=gan(pct);if(wa>=0)gana[wa]++;if(wp>=0)gana[wp]++;
    return `<tr><td>${t}</td>${[0,1].map(k=>`<td><span class="${wa===k?'gan':''}"><b class="num">${ab[k]}</b> de ${den[k]}</span> <small class="pct ${wp===k?'gan':''}">${pct[k]}%</small></td>`).join('')}</tr>`};
  const num=(t,k,mejor)=>fila(t,A.map(a=>a[k]),A.map(a=>`<b class="num">${a[k]}</b>`),mejor);
  const filas=[
    num('Más antepasados','n','max'),
    fila('Antepasado más antiguo',A.map(a=>a.ys?a.ys.y:9999),A.map(a=>a.ys?`<b class="num">${a.ys.y}</b> <small class="pct">${esc(short(a.ys.i))}</small>`:'–'),'min'),
    num('Más generaciones','g','max'),
    fila('Generación completa más antigua',A.map(a=>a.c),A.map(a=>`<b class="num">${a.c}</b>${a.c>1&&NM[a.c]?' <small class="pct">'+NM[a.c]+'</small>':''}`),'max'),
    num('Más documentos','doc','max'),
    fila('Documento más antiguo',A.map(a=>a.dy||9999),A.map(a=>a.dy?`<b class="num">${a.dy}</b>`:'–'),'min'),
    num('Más personas con fecha y lugar de nacimiento','nl','max'),
    num('Más líneas','abiertas','max')].join('');
  const marc=gana[0]===gana[1]?'Van empatadas.':`Va por delante la rama ${gana[0]>gana[1]?'paterna':'materna'}.`;
  return `<h3>Padre contra madre</h3><div class="marcador"><div class="mp${gana[0]>=gana[1]?' va':''}" style="--c:${col[0]}"><b>${gana[0]}</b><span>Rama paterna</span></div><i>–</i><div class="mp${gana[1]>=gana[0]?' va':''}" style="--c:${col[1]}"><b>${gana[1]}</b><span>Rama materna</span></div></div><p class="sub" style="text-align:center">${marc} Un punto por apartado ganado (ocho apartados).</p>
    <div style="overflow:auto"><table class="pg"><tr><th></th><th style="color:${col[0]}">Rama paterna${f?' · '+esc(short(f)):''}</th><th style="color:${col[1]}">Rama materna${m?' · '+esc(short(m)):''}</th></tr>${filas}</table></div>`}
function vProg(){const t=tablaProg().replace('<h3>Cuánto falta</h3>','<h3>Generación a generación</h3>');$('#stage').innerHTML=`<div class="col"><h1>Progreso</h1>${ramasProg()}${t||'<p class="sub">Todavía no hay árbol.</p>'}${regBusq()}</div>`}
/* la IA marca con prioridad 1 lo que se comprueba rápido y hace avanzar; las listas salen ordenadas por prioridad */
const rapido=x=>{const n=x.prioridad;if(!(n>=1&&n<=3))return '';const c=['var(--warn)','var(--prio-2)','var(--prio-3)'][n-1];return `<div class="why"><span class="chip" style="font-size:12px;cursor:default;border-color:${c};color:${c}">Prioridad ${['alta','media','baja'][n-1]}</span>${x.porque?' '+esc(x.porque):''}</div>`};
/* lo que la IA buscó con Chrome: lo que no abrió, aparte de lo que miró y no encontró */
function regBusq(){
  const B=(S.busq||[]).filter(b=>b&&b.sitio),bl=b=>/^bloqueado/i.test(b.resultado||''),dd=b=>/^(imagen|índice|ficha)$/.test(b.nivel||'')?b.nivel+' · ':'';
  const lista=(t,L)=>L.length?`<details><summary>${t} (${L.length})</summary>${L.slice(-40).reverse().map(b=>`<div class="why"><b>${esc(b.sitio)}</b> · ${esc(b.termino||'')} <small class="sub">${esc(b.fecha||'')}</small><br>${esc(dd(b)+(b.detalle||b.resultado||''))}</div>`).join('')}</details>`:'';
  return B.length?`<h3>Registro de búsquedas de la IA</h3>${lista('Cerradas o bloqueadas: no se pudieron mirar',B.filter(bl))}${lista('Miradas y no encontradas',B.filter(b=>!bl(b)&&b.resultado==='nada'))}`:''}
/* fichas de una búsqueda con Chrome: lo que hay que pedir o abrir, por orden, con el número de película y de imagen bien a la vista */
function fichasHtml(L){
  const A=(L||[]).map(f=>{const n=s=>(String(s||'').match(/\b\d{6,8}\b/g)||[]),im=[f.imagen,f.signatura,f.nota,f.titulo].map(s=>String(s||'').match(/imagen\s+(\d+)\s+de\s+(\d+)/i)).find(Boolean);
    return{f,fl:[...new Set([...n(f.pelicula),...n(f.signatura)])],im:f.imagen||(im?`${im[1]} de ${im[2]}`:''),n:im?+im[1]:9e9,cat:!!f.signatura&&!f.pelicula&&!/imagen\s+\d/i.test(f.signatura)}}),
    lk=f=>/^https?:\/\//.test(f.url||'')?` <a href="${esc(f.url)}" target="_blank" rel="noopener">Abrir ${ic('open-outline')}</a>`:'',
    pg=A.filter(x=>!x.cat).sort((a,b)=>(a.f.orden??99)-(b.f.orden??99)||(b.fl.length>0)-(a.fl.length>0)||(a.fl[0]||'').localeCompare(b.fl[0]||'')||a.n-b.n),ct=A.filter(x=>x.cat);
  return (pg.length?`<div class="why"><b>${pg.length>1?'Qué mirar, por orden':'Qué mirar'}</b> (película e imagen son los números que se piden en el Centro):<ol style="margin:6px 0 0 18px;padding:0">${pg.map(x=>`<li style="margin-bottom:8px"><b>${x.fl.length?'Película '+x.fl.join(' / '):/familysearch/i.test(x.f.url||'')?'Película: no consta':esc(x.f.signatura||'')}${x.f.microfilm?` <span style="font-weight:400">(microfilme ${esc(x.f.microfilm)})</span>`:''}${x.f.item?' · ítem '+esc(x.f.item):''}${x.im&&!/no consta/i.test(x.im)?(x.fl.length||/familysearch/i.test(x.f.url||'')||x.f.signatura?' · ':'')+'imagen '+esc(x.im):''}</b>${lk(x.f)}<br>${esc(x.f.titulo||'')}${(()=>{const f=x.f,pel=x.fl.join(' / '),im=x.im&&!/no consta/i.test(x.im)?x.im:'';const a=f.lugar&&f.catalogo?`Catálogo → lugar «${esc(f.lugar)}» → «${esc(f.catalogo)}» → ${f.fila?`fila «${esc(f.fila)}»${pel?` (película ${pel})`:''}`:pel?`película ${pel}`:'el libro'} → ver imágenes${im?` → imagen ${esc(im)}`:''}`:pel?`Catálogo → buscar la película ${pel}${im?` → imagen ${esc(im)}`:''}`:'';return (a?`<br><b>En el Centro:</b> ${a}`:'')+(f.buscar?`<br>${a?'En la página deben aparecer':'Buscar'}: <i>${esc(f.buscar)}</i>`:'')})()}${x.f.nota?`<br><span class="sub">${esc(x.f.nota)}</span>`:''}</li>`).join('')}</ol></div>`:'')
  +(ct.length?`<div class="why"><b>Películas de cada libro</b><ul style="margin:6px 0 0 18px;padding:0">${ct.map(x=>`<li><b>${esc(x.f.signatura||x.fl.join(', '))}</b> · ${esc(x.f.titulo||'')}${x.f.nota?`: ${esc(x.f.nota)}`:''}${lk(x.f)}</li>`).join('')}</ul></div>`:'')}
function vHuecos(){
  const d=dupCandidates().slice(0,30),l=loose(),av=avisos();
  const ft=(S.fte||[]).map((x,i)=>[x,i]),ftp=ft.filter(([x])=>x.estado!=='consultada'&&x.estado!=='por_concretar'&&enRama(x.personas)&&enBusq(x.personas)).sort((a,b)=>(a[0].prioridad||2)-(b[0].prioridad||2)),
    fcard=([x,i])=>`<div class="sheet"><div style="font-size:18px">${esc(x.titulo)}${idc(x)}</div>${rapido(x)}
      ${x.institucion?`<div class="why">${esc(x.institucion)}</div>`:''}
      ${(x.personas||[]).filter(id=>S.indi[id]).length?`<div class="why">Para: ${x.personas.filter(id=>S.indi[id]).map(id=>`<span class="chip" data-act="tperson" data-id="${id}">${esc(nm(id))}</span>`).join(' ')}</div>`:''}
      ${nameChips(FL(x.documentos).map(f=>f.split('/').pop()),'Documentos en los que se basa')}
      ${x.buscar?`<div class="why"><b>Qué buscar:</b> ${esc(x.buscar)}</div>`:''}
      ${x.centro?fichasHtml(x.centro):''}
      ${x.comentario?`<div class="why"><b>Comentario de la IA:</b> ${esc(x.comentario)}</div>`:''}
      ${x.chrome?`<div class="why"><b>Búsqueda con Chrome (${esc(x.chrome.fecha||'')}):</b> ${esc(x.chrome.resultado||'')}</div>${fichasHtml(x.chrome.fichas)}`:''}
      ${S.frj===i?`<label style="display:block;margin-top:10px;font-size:14px">¿Qué habéis encontrado? <span class="sub">(opcional; si había un documento, subidlo en Documentos)</span></label><textarea id="frj" rows="3" placeholder="Ej.: No hay nada de esos años / Hay un libro de 1850 a 1870, folio 45…"></textarea>
        <button class="b" data-act="fte2" data-i="${i}">Marcar como consultada</button><button class="b o" data-act="fcancela">Cancelar</button>`
      :`${/^https?:\/\//.test(x.url||'')?`<a class="b" href="${esc(x.url)}" target="_blank" rel="noopener" style="display:inline-block;text-decoration:none;color:var(--ink-btn-text)">Abrir ${ic('open-outline')}</a>`:''}${/^[^@\s]+@[^@\s]+$/.test(x.correo||'')?`<a class="b" href="mailto:${esc(x.correo)}?subject=${encodeURIComponent(x.asunto||'')}&body=${encodeURIComponent(x.cuerpo||'')}" style="display:inline-block;text-decoration:none;color:var(--ink-btn-text)">Escribir al archivo ${ic('mail-outline')}</a>`:''}<button class="b o" data-act="fte" data-i="${i}">Ya la he mirado</button>
      <details><summary>Más opciones</summary><button class="b o" data-act="fpista" data-i="${i}">Guardar una pista</button></details>`}</div>`;
  $('#stage').innerHTML=`<div class="col">${revHead()}<p class="sub">${S.view==='fuentes'?'Archivos donde podéis buscar o pedir copia vosotros: la IA no puede abrirlos sola.':'Lo que no cuadra en el árbol.'}</p>
    ${S.view==='fuentes'&&ftp.length?`<h3>Posibles fuentes (${ftp.length})</h3>${ftp.map(fcard).join('')}`:''}
    ${S.view==='avisos'&&av.length?`<h3>Fechas que no cuadran (${av.length})</h3>`+av.slice(0,40).map(a=>`<div class="sheet">${esc(a.msg)}<br>${a.ids.map(id=>`<span class="chip" data-act="tperson" data-id="${id}">${esc(nm(id))} ${life(id)}</span>`).join(' ')}${nameChips(docsDe(a.ids),'Documentos de estas personas')}<button class="b o" data-act="avok" data-k="${esc(a.k)}">Está bien así</button></div>`).join(''):''}
    ${S.view==='avisos'&&chkAvisos().length?`<h3>Revisión de la IA (${chkAvisos().length})</h3><p class="sub">Cosas que no cuadran en lo que escribió la IA (archivos que ya no existen, personas que no constan…).</p>`+chkAvisos().map(a=>`<div class="sheet">${esc(a.msg)}<br><button class="b o" data-act="avok" data-k="${esc(chkKey(a))}">Está bien así</button></div>`).join(''):''}
    ${S.view==='avisos'&&dupDocs().length?`<h3>Documentos repetidos (${dupDocs().length})</h3><p class="sub">Mismo contenido con distinto nombre: podéis borrar las copias en Drive.</p>`+dupDocs().map((g,i)=>`<div class="sheet">${nameChips(g,'Mismo contenido')}<button class="b" data-act="dupdel" data-i="${i}">Borrar la copia</button> <button class="b o" data-act="avok" data-k="${esc('dupdoc|'+g.join('|'))}">Está bien así</button></div>`).join(''):''}
    ${S.view==='avisos'&&d.length?`<h3>Posibles duplicados (${d.length})</h3>`+d.map(([a,b,sc,why])=>`<div class="sheet"><b>${esc(nm(a))}</b> ${life(a)} · <b>${esc(nm(b))}</b> ${life(b)}<div class="why">${esc(why.join(', '))}</div>${nameChips(docsDe([a,b]),'Documentos de estas personas')}${S.ndp===pairKey(a,b)?`<label style="display:block;margin-top:10px;font-size:14px">¿Por qué no son la misma? <span class="sub">(opcional; la IA lo leerá y lo tendrá en cuenta)</span></label><textarea id="ndc" rows="3" placeholder="Ej.: Son las dos abuelas de María Juliana: una por parte de padre y otra por parte de madre…"></textarea><button class="b" data-act="nodup2" data-a="${a}" data-b="${b}">Guardar</button><button class="b o" data-act="ndcancela">Cancelar</button>`:`<button class="b" data-act="unir2" data-a="${a}" data-b="${b}">Son la misma persona</button><button class="b o" data-act="nodup" data-a="${a}" data-b="${b}">No son la misma</button>`}</div>`).join('')+'':''}
    ${S.view==='avisos'&&notasDup().length?`<h3>Duplicados descartados con comentario (${notasDup().length})</h3>`+notasDup().map(n=>`<div class="sheet"><b>${esc((n.nombres||[]).join(' · '))}</b><div class="why"><b>Vuestro comentario:</b> ${esc(n.nota)}</div>${n.respuesta?`<div class="why"><b>La IA responde:</b> ${esc(n.respuesta)}</div>`:`<div class="why">La IA lo leerá en su próxima pasada.</div>`}</div>`).join(''):''}
    ${S.view==='avisos'&&l.length?`<h3>Ramas sin conectar con el árbol (${l.length})</h3><p class="sub">Abre una persona y usa «Añadir padre o madre existente» en la pestaña Familia para enlazarla.</p>`+l.slice(0,30).map(c=>`<div class="frow" data-id="${c[0]}"><div class="av">${ini(c[0])}</div><div>${esc(nm(c[0]))} <small class="sub">${life(c[0])}${c.length>1?' · '+c.length+' personas':''}</small>${nameChips(docsDe(c),'Documentos')}</div></div>`).join(''):''}
    ${S.view==='fuentes'&&!ftp.length?'<p class="sub">No hay fuentes pendientes.</p>':''}${S.view==='avisos'&&!av.length&&!d.length&&!l.length&&!dupDocs().length?'<p class="sub">Nada que avisar: no hay fechas que no cuadren, ni personas repetidas, ni ramas sueltas.</p>':''}
  </div>`;
}
