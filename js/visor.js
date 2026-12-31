/* ---------- visor de documentos ---------- */
/* separa la descripción y la transcripción con títulos; si el .md ya trae «## Título», se respeta */
function secciones(body){
  const ps=body.trim().split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),o=[];
  if(ps.some(x=>/^## /.test(x))){for(const x of ps){const m=x.match(/^## (.+)\n?([\s\S]*)$/);if(m){o.push({h:m[1]});if(m[2].trim())o.push({p:m[2].trim()})}else o.push({p:x})}return o}
  o.push({h:'Descripción'},{p:ps[0]});if(ps.length>1){o.push({h:'Transcripción'});ps.slice(1).forEach(x=>o.push({p:x}))}
  return o;
}
async function openDoc(i,hl={}){busy('Abriendo documento…');try{await openDoc0(i,hl)}finally{busy(false)}}
async function openDoc0(i,hl={}){
  const d=S.D[i];if(!d)return;S.vi=i;V.z=1;V.x=V.y=0;
  const f=d.demo?{type:d.demo.type}:await readFile(await dirOf(['Documentos']),d.name),sc=d.demo?null:await readFile(await dirOf(['Documentos']),d.name+'.md');
  if(S.vurl)URL.revokeObjectURL(S.vurl);S.vurl=d.demo?d.demo.url:f?URL.createObjectURL(f):'';
  const txt=d.demo?d.demo.md:sc?await sc.text():'',m=txt.match(/^# (.+)\n?([\s\S]*)$/),title=m?m[1]:d.name,body=m?m[2]:txt,l=pids(d);
  const R=hl.region,box=R?`<div class="hl" style="left:${R.x*100}%;top:${R.y*100}%;width:${R.w*100}%;height:${R.h*100}%"></div>`:'';
  $('#vm').innerHTML=`<div class="n">${String(i+1).padStart(4,'0')} / ${String(S.D.length).padStart(4,'0')}</div>
    ${f?(f.type.startsWith('image/')?`<div class="imgw"><img src="${S.vurl}">${box}</div>`:f.type==='application/pdf'?(navigator.pdfViewerEnabled===false||hl.cita?'<div class="pdfp"></div>':`<iframe src="${S.vurl}${hl.pagina?'#page='+hl.pagina:''}"></iframe>`):`<a class="b" href="${S.vurl}" download="${esc(d.name)}">Descargar ${esc(d.name)}</a>`):''}
    ${f&&(f.type.startsWith('image/')||f.type==='application/pdf'&&(navigator.pdfViewerEnabled===false||hl.cita))?'<div class="zc"><button data-act="vz" data-d="1.4" title="Acercar">＋</button><button data-act="vz" data-d="0.7" title="Alejar">−</button><button data-act="vz" data-d="0" title="Tamaño original">⟲</button></div>':''}
    <button class="ar" style="left:10px" data-act="vprev">‹</button><button class="ar" style="right:10px" data-act="vnext">›</button>
    <div class="cap">${esc(title)}<small>${esc(d.name)}${quien(d)?' · '+esc(quien(d)):''}</small></div>`;
  if(f?.type==='application/pdf'&&$('#vm .pdfp'))pdfPages(f,$('#vm .pdfp'),hl.pagina,hl.cita);
  const mark=t=>{let h=esc(t);if(hl.cita){const c=esc(hl.cita);h=h.includes(c)?h.replace(c,`<mark>${c}</mark>`):h}return lecH(h,LC)},nd=nDud(body),LC={n:0};
  $('#vs').innerHTML=`<button class="vt" data-act="vclose">${ic('close-outline')}</button>
    ${hl.cita||R?`<div class="quote"><small>Parte que justifica la propuesta${hl.pagina?' · página '+hl.pagina:''}</small><br>${hl.cita?'«'+dud(esc(hl.cita))+'»':'(señalada en el documento)'}${hl.cita&&nDud(hl.cita)?`<br><span class="dudn" style="margin-top:6px">${ic('warning-outline')} lectura dudosa en esta frase</span>`:''}</div>`:''}
    <small>Personas en este documento</small>
    <div style="margin:6px 0 4px">${l.map(x=>`<span class="chip" style="background:var(--dark-3);color:var(--dark-ink)" data-act="vperson" data-id2="${x}">${esc(nm(x))} <span data-act="unlink" data-p="${x}" title="Quitar">${ic('close-outline')}</span></span>`).join('')||'<span class="sub">Ninguna todavía</span>'}</div>
    <div style="display:flex;gap:6px;margin:8px 0 14px"><input type="text" class="pp-input" id="vasg" placeholder="Escribe y elige para añadir a otra persona…" style="margin:0"></div>
    <small>${ic('chatbubble-outline')} Comentario (texto libre)</small>
    <textarea id="vdc" rows="3" placeholder="Escribe aquí lo que sepas de este documento: quién sale, qué ocurrió, por qué se hizo… Ej.: Viaje familiar a Illa Pancha, 2023. La IA lo usa para entender mejor el documento." style="width:100%;margin:6px 0 4px;box-sizing:border-box">${esc((S.dd[d.name]||{}).comentario||'')}</textarea>
    <small>${ic('calendar-outline')} Fecha y lugar (opcional)</small>
    <div style="display:flex;gap:6px;margin:6px 0 6px;flex-wrap:wrap"><input type="date" id="vdf" value="${toIso((S.dd[d.name]||{}).fecha)}" style="margin:0;width:150px"><input type="text" id="vdl" placeholder="Lugar (ej. Illa Pancha, Ribadeo)" value="${esc((S.dd[d.name]||{}).lugar||'')}" style="margin:0;flex:1;min-width:140px"></div>
    <button class="b" data-act="vdsave" style="margin:0 0 14px">Guardar comentario, fecha y lugar</button>
    <h2>${esc(title)}</h2>${nd?`<div class="dudn">${ic('warning-outline')} ${nd} ${nd===1?'lectura dudosa o ilegible':'lecturas dudosas o ilegibles'} (resaltadas)</div>`:''}`+
    (body.trim()?secciones(body).map(x=>x.h?`<h3 class="sec">${esc(x.h)}</h3>`:`<p>${mark(x.p)}</p>`).join(''):'<p>La IA aún no ha leído este documento.</p><button class="b o" data-act="tdoc">Transcribirlo ahora en este ordenador</button>');
  $('#viewer').classList.add('on');
}
/* zoom del visor: rueda / pellizco / doble clic / botones; con zoom se arrastra para moverse */
const V={z:1,x:0,y:0},VP=new Map();let vpd=0;
function vapply(){const w=$('#vm .imgw'),pp=$('#vm .pdfp');if(V.z<=1)V.x=V.y=0;if(w){w.style.transform=`translate(${V.x}px,${V.y}px) scale(${V.z})`;w.classList.toggle('z',V.z>1)}if(pp)pp.style.setProperty('--z',V.z)}
function vzoom(f,px,py){
  const w=$('#vm .imgw'),z0=V.z;V.z=Math.min(8,Math.max(1,z0*f));
  if(w&&px!=null){const r=w.getBoundingClientRect(),k=V.z/z0;V.x+=(px-(r.left+r.width/2))*(1-k);V.y+=(py-(r.top+r.height/2))*(1-k)}
  vapply();
}
$('#vm').addEventListener('wheel',e=>{if(!$('#vm .imgw'))return;e.preventDefault();if(tpad(e)){if(V.z>1){V.x-=e.deltaX;V.y-=e.deltaY;vapply()}return}vzoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),e.clientX,e.clientY)},{passive:false});
$('#vm').addEventListener('pointerdown',e=>{if(!e.target.closest('.imgw'))return;if(e.isPrimary)VP.clear();VP.set(e.pointerId,[e.clientX,e.clientY]);vpd=0});
$('#vm').addEventListener('dblclick',e=>{if(!e.target.closest('.imgw'))return;if(V.z>1){V.z=1;vapply()}else vzoom(2.5,e.clientX,e.clientY)});
addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'&&!(e.buttons&1)&&VP.size){VP.clear();vpd=0}
  const o=VP.get(e.pointerId);if(!o)return;VP.set(e.pointerId,[e.clientX,e.clientY]);
  if(VP.size===2){const[a,b]=[...VP.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(vpd)vzoom(d/vpd,(a[0]+b[0])/2,(a[1]+b[1])/2);vpd=d}
  else if(V.z>1){V.x+=e.clientX-o[0];V.y+=e.clientY-o[1];vapply()}
});
const vend=e=>{VP.delete(e.pointerId);vpd=0};addEventListener('pointerup',vend);addEventListener('pointercancel',vend);
const vclose=()=>{$('#viewer').classList.remove('on');if(S.vurl)URL.revokeObjectURL(S.vurl)};

