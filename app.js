const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* Iconos: Ionicons (MIT, ionic.io/ionicons), en línea para no depender de ningún servidor */
const IC={"water-outline":"<path d=\"M256 64C196 140 144 204 144 288a112 112 0 00224 0c0-84-52-148-112-224z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","flower-outline":"<path d=\"M256 80v352M176 176h160\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","briefcase-outline":"<rect x=\"64\" y=\"160\" width=\"384\" height=\"256\" rx=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M176 160v-24a32 32 0 0132-32h96a32 32 0 0132 32v24M64 272h384\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","boat-outline":"<path d=\"M64 336h384l-56 80H120zM256 96v240M256 112l112 176H256\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","people-outline":"<circle cx=\"256\" cy=\"176\" r=\"64\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M120 424c0-80 60-128 136-128s136 48 136 128\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","search-outline":"<path d=\"M221.09 64a157.09 157.09 0 10157.09 157.09A157.1 157.1 0 00221.09 64z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M338.29 338.29L448 448\"/>","help-circle-outline":"<path d=\"M256 80a176 176 0 10176 176A176 176 0 00256 80z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M200 202.29s.84-17.5 19.57-32.57C230.68 160.77 244 158.18 256 158c10.93-.14 20.69 1.67 26.53 4.45 10 4.76 29.47 16.38 29.47 41.09 0 26-17 37.81-36.37 50.8S251 281.43 251 296\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"28\"/><circle cx=\"250\" cy=\"348\" r=\"20\"/>","home-outline":"<path d=\"M80 212v236a16 16 0 0016 16h96V328a24 24 0 0124-24h80a24 24 0 0124 24v136h96a16 16 0 0016-16V212\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M480 256L266.89 52c-5-5.28-16.69-5.34-21.78 0L32 256M400 179V64h-48v69\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","close-outline":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M368 368L144 144M368 144L144 368\"/>","hourglass-outline":"<path d=\"M145.61 464h220.78c19.8 0 35.55-16.29 33.42-35.06C386.06 308 304 310 304 256s83.11-51 95.8-172.94c2-18.78-13.61-35.06-33.41-35.06H145.61c-19.8 0-35.37 16.28-33.41 35.06C124.89 205 208 201 208 256s-82.06 52-95.8 172.94c-2.14 18.77 13.61 35.06 33.41 35.06z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M343.3 432H169.13c-15.6 0-20-18-9.06-29.16C186.55 376 240 356.78 240 326V224c0-19.85-38-35-61.51-67.2-3.88-5.31-3.49-12.8 6.37-12.8h142.73c8.41 0 10.23 7.43 6.4 12.75C310.82 189 272 204.05 272 224v102c0 30.53 55.71 47 80.4 76.87 9.95 12.04 6.47 29.13-9.1 29.13z\"/>","leaf-outline":"<path d=\"M321.89 171.42C233 114 141 155.22 56 65.22c-19.8-21-8.3 235.5 98.1 332.7 77.79 71 197.9 63.08 238.4-5.92s18.28-163.17-70.61-220.58zM173 253c86 81 175 129 292 147\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","flame-outline":"<path d=\"M112 320c0-93 124-165 96-272 66 0 192 96 192 272a144 144 0 01-288 0z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M320 368c0 57.71-32 80-64 80s-64-22.29-64-80 40-86 32-128c42 0 96 70.29 96 128z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","heart-outline":"<path d=\"M352.92 80C288 80 256 144 256 144s-32-64-96.92-64c-52.76 0-94.54 44.14-95.08 96.81-1.1 109.33 86.73 187.08 183 252.42a16 16 0 0018 0c96.26-65.34 184.09-143.09 183-252.42-.54-52.67-42.32-96.81-95.08-96.81z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","document-text-outline":"<path d=\"M416 221.25V416a48 48 0 01-48 48H144a48 48 0 01-48-48V96a48 48 0 0148-48h98.75a32 32 0 0122.62 9.37l141.26 141.26a32 32 0 019.37 22.62z\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M256 56v120a32 32 0 0032 32h120M176 288h160M176 368h160\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","image-outline":"<rect x=\"48\" y=\"80\" width=\"416\" height=\"352\" rx=\"48\" ry=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"336\" cy=\"176\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M304 335.79l-90.66-90.49a32 32 0 00-43.87-1.3L48 352M224 432l123.34-123.34a32 32 0 0143.11-2L464 368\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","location-outline":"<path d=\"M256 48c-79.5 0-144 61.39-144 137 0 87 96 224.87 131.25 272.49a15.77 15.77 0 0025.5 0C304 409.89 400 272.07 400 185c0-75.61-64.5-137-144-137z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"256\" cy=\"192\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","checkmark-outline":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M416 128L192 384l-96-96\"/>","open-outline":"<path d=\"M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48M336 64h112v112M224 288L440 72\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/>","mail-outline":"<rect x=\"48\" y=\"96\" width=\"416\" height=\"320\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M112 160l144 112 144-112\"/>","warning-outline":"<path d=\"M85.57 446.25h340.86a32 32 0 0028.17-47.17L284.18 82.58c-12.09-22.44-44.27-22.44-56.36 0L57.4 399.08a32 32 0 0028.17 47.17z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M250.26 195.39l5.74 122 5.73-121.95a5.74 5.74 0 00-5.79-6h0a5.74 5.74 0 00-5.68 5.95z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M256 397.25a20 20 0 1120-20 20 20 0 01-20 20z\"/>","chatbubble-outline":"<path d=\"M87.49 380c1.19-4.38-1.44-10.47-3.95-14.86a44.86 44.86 0 00-2.54-3.8 199.81 199.81 0 01-33-110C47.65 139.09 140.73 48 255.83 48 356.21 48 440 117.54 459.58 209.85a199 199 0 014.42 41.64c0 112.41-89.49 204.93-204.59 204.93-18.3 0-43-4.6-56.47-8.37s-26.92-8.77-30.39-10.11a31.09 31.09 0 00-11.12-2.07 30.71 30.71 0 00-12.09 2.43l-67.83 24.48a16 16 0 01-4.67 1.22 9.6 9.6 0 01-9.57-9.74 15.85 15.85 0 01.6-3.29z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/>","calendar-outline":"<rect fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" x=\"48\" y=\"80\" width=\"416\" height=\"384\" rx=\"48\"/><circle cx=\"296\" cy=\"232\" r=\"24\"/><circle cx=\"376\" cy=\"232\" r=\"24\"/><circle cx=\"296\" cy=\"312\" r=\"24\"/><circle cx=\"376\" cy=\"312\" r=\"24\"/><circle cx=\"136\" cy=\"312\" r=\"24\"/><circle cx=\"216\" cy=\"312\" r=\"24\"/><circle cx=\"136\" cy=\"392\" r=\"24\"/><circle cx=\"216\" cy=\"392\" r=\"24\"/><circle cx=\"296\" cy=\"392\" r=\"24\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" stroke-linecap=\"round\" d=\"M128 48v32M384 48v32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M464 160H48\"/>","arrow-back-outline":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M244 400L100 256l144-144M120 256h292\"/>","arrow-forward-outline":"<path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M268 112l144 144-144 144M392 256H100\"/>"};
const ic=n=>`<svg class="ic" viewBox="0 0 512 512" aria-hidden="true">${IC[n]}</svg>`;
document.querySelectorAll('[data-ic]').forEach(e=>e.innerHTML=ic(e.dataset.ic));
/* al desplegar un apartado (p. ej. «Editar ficha»), súbelo a la vista: si no, el contenido se abre fuera de pantalla y parece que no pasa nada */
document.addEventListener('toggle',e=>{const d=e.target;if(d.tagName==='DETAILS'&&d.open&&d.closest('.pb'))setTimeout(()=>d.scrollIntoView({block:'start',behavior:'smooth'}),30)},true);
const S={era:true,pruebas:true,recs:[],indi:{},fam:{},root:null,sel:null,view:'arbol',tab:'hist',gens:10,dir:null,D:[],prop:[],hist:{},demo:false,sample:false,dq:'',dperson:'',vz:null,place:null,path:[],pi:0,stage:{},add:null,dpick:new Set()};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* grafía simplificada para comparar nombres: sin tildes ni h, y=i, v=b, z=c, letras dobles */
const fold=s=>norm(s).replace(/h/g,'').replace(/y/g,'i').replace(/v/g,'b').replace(/z/g,'c').replace(/(.)\1+/g,'$1');
const lev1=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;
  if(a.length===b.length)return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
  return a.length>b.length?a.slice(i+1)===b.slice(i):b.slice(i+1)===a.slice(i)};
const tokMatch=(q,t)=>t.includes(q)||(q.length>=4&&q.startsWith(t)&&q.length-t.length<=1)||(q.length>=5&&lev1(q,t));
/* busca personas tolerando Mora/Moras, Jose/José, Ygnacio/Ignacio y un error de letra */
function findPeople(q,max=12){
  const ws=fold(q).split(/\s+/).filter(Boolean);if(!ws.length)return[];const out=[];
  for(const id in S.indi){const ts=fold(nm(id)).split(/\s+/);let sc=0,ok=true;
    for(const w of ws){const e=ts.includes(w),pf=!e&&ts.some(t=>t.startsWith(w));if(!e&&!pf&&!ts.some(t=>tokMatch(w,t))){ok=false;break}sc+=e?3:pf?2:1}
    if(ok)out.push([sc,id])}
  return out.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).slice(0,max);
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DUD=/\[(?:[^\]\[]*\?[^\]\[]*|ilegible|…|\.\.\.)\]/gi;
const dud=h=>h.replace(DUD,m=>`<span class="dud" title="Lectura dudosa: conviene comprobarla en el documento">${m}</span>`);
/* lectura dudosa de la IA ([1852?/1857?]) o ya corregida por el usuario (⟦1857 ✎ usuario · la IA dudó: 1852?/1857?⟧); ambas se pueden pulsar para escribir la propia lectura */
const LEC=/\[(?:[^\]\[]*\?[^\]\[]*|ilegible|…|\.\.\.)\]|⟦[^⟧]*⟧/gi,USR=/^⟦([\s\S]*) ✎ usuario · la IA dudó: ([\s\S]*)⟧$/;
const lecH=(h,c)=>h.replace(LEC,m=>{const n=c.n++,u=m.match(USR);return u?`<span class="usr" data-act="vlect" data-n="${n}" title="Lectura escrita por el usuario. La IA dudó: ${u[2]}. Pulsa para cambiarla">${u[1]}</span>`:`<span class="dud" data-act="vlect" data-n="${n}" title="Lectura dudosa de la IA: pulsa para escribir la tuya">${m}</span>`});
const nDud=t=>(String(t).match(DUD)||[]).length;
function ayuda(){
  $('#menu').style.display='none';
  const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:150;background:var(--veil-2);backdrop-filter:blur(4px);overflow:auto;padding:5vh 16px';
  o.innerHTML=`<div style="max-width:680px;margin:0 auto;background:var(--surface);border-radius:18px;padding:28px 32px;box-shadow:0 8px 30px var(--shade);line-height:1.5;font-size:16px">
  <div style="display:flex;justify-content:space-between;align-items:center"><h1 style="font:500 30px var(--serif);margin:0">Cómo funciona</h1><button class="b o" id="ayc">Cerrar</button></div>
  <p>Este es <b>nuestro árbol familiar</b>: un sitio para ver quiénes somos, guardar los documentos y fotos antiguos que tengamos por casa y completarlo entre todos poco a poco.</p>
  <h3>Moverse por el árbol</h3>
  <ul><li>El árbol sale como un <b>abanico</b>: en el centro la persona de partida y, alrededor, sus padres, abuelos, bisabuelos…</li>
  <li><b>Pincha en una persona</b> y se abre su ficha a la derecha, con sus datos, su familia y sus documentos.</li>
  <li>Pincha de nuevo para <b>ver el árbol desde esa persona</b>. Arriba aparece el camino y las flechas ← → para volver atrás.</li>
  <li>Arrastra para mover el abanico y usa la rueda del ratón para acercar o alejar. El <b>+n</b> junto a una persona indica que tiene hermanos.</li>
  <li>El buscador de arriba encuentra a cualquiera por su nombre.</li></ul>
  <h3>Completar el árbol</h3>
  <ul><li>En la ficha, pestaña <b>Familia</b>: «Añadir familiar» (padre, madre, pareja, hijo o hermano).</li>
  <li>En la pestaña <b>Editar</b>: nombre, fechas y lugares de nacimiento y fallecimiento, y notas. Si alguien está en el árbol por error, se puede borrar.</li>
  <li>Si no sabéis un dato, dejadlo en blanco: <b>mejor vacío que inventado</b>.</li>
  <li>Todo se <b>guarda solo</b> en la carpeta de Drive que compartimos. Hay un historial de los cambios del árbol.</li></ul>
  <h3>Cronología y lugares</h3>
  <ul><li><b>Cronología</b> muestra los hechos de la familia por orden de fecha, con las fotos y documentos de cada uno.</li>
  <li>Para que un documento o una foto salga ahí, ábrelo y pon <b>fecha y lugar</b> en la parte de arriba de la ficha. Ahí mismo puedes escribir un <b>comentario</b> (por ejemplo «Viaje familiar a Illa Pancha, 2023»): sirve de contexto para la IA, que lo lee al procesar el documento. También aparecerá en el mapa de <b>Lugares</b>.</li></ul>
  <h3>Documentos y fotos</h3>
  <ul><li>En <b>Documentos</b> pulsad «+ Añadir documentos» o arrastrad ficheros (fotos, PDF, partidas, cartas…).</li>
  <li>Un documento puede mencionar a <b>varias personas</b>: ábrelo y vincúlalo a todas las que salgan. Mientras tanto aparece como «Sin vincular».</li>
  <li>Al abrirlo, la transcripción aparece al lado y se marca dónde está lo que cuenta.</li>
  <li>Son documentos de la familia: <b>solo documentos oficiales y propios</b>, no información copiada de otras webs de árboles.</li></ul>
  <h3>Qué hace la IA</h3>
  <p style="margin-top:0">Es como una ayudante que trabaja una vez al día, <b>solo si hay algo nuevo</b> (un documento o una persona añadida). Esto es lo que hace:</p>
  <ul><li><b>Lee y transcribe</b> cada documento nuevo, aunque sea una letra antigua, y escribe un resumen sencillo de lo que cuenta.</li>
  <li><b>Apunta los nombres</b> que aparecen y mira si pueden ser alguien de nuestro árbol. Te dice si <i>coincide</i>, si es <i>posible</i> o si esa persona <i>no está en el árbol</i>.</li>
  <li><b>Propone</b>, no cambia nada: «este documento es de tal persona», «nació el…», con la frase del documento que lo demuestra. Tú lo ves en <b>Revisar → Propuestas</b> y lo aceptas o lo rechazas.</li>
  <li><b>Revisar → Indicios</b> son cosas que parecen ciertas pero que ningún documento demuestra todavía (por ejemplo, un posible hermano por coincidir los apellidos). No se aceptan ni se rechazan: podéis añadir comentarios con lo que sepáis y la IA los valora; solo si encuentra una prueba en un documento pasa a ser una propuesta.</li>
  <li><b>Comprueba</b> que los datos nuevos cuadran con los que ya hay y avisa si algo se contradice.</li>
  <li><b>Busca pistas</b> de lo que falta (de personas ya fallecidas) en archivos oficiales de internet y te dice qué documento convendría pedir y dónde, en un fichero llamado <b>Pistas</b> de la carpeta de Drive.</li></ul>
  <p><b>Lo que nunca hace:</b> cambiar el árbol por su cuenta, usar webs de árboles de otras familias (Geneanet, Ancestry…), ni buscar datos de personas vivas. Si no está segura, lo dice en vez de inventar.</p>
  <h3>Cosas a tener en cuenta</h3>
  <ul><li>Entrad con vuestro Gmail. Si sale «app no verificada»: <b>Avanzado → Ir a…</b> y aceptad. Es normal.</li>
  <li><b>No editéis a la vez</b>: si dos personas guardan al mismo tiempo, gana quien guarde el último.</li>
  <li>La sesión se mantiene una hora; después pulsad «Continuar con Google».</li>
  <li>Para salir, el botón de vuestro perfil (arriba a la derecha) → Cerrar sesión.</li></ul></div>`;
  document.body.appendChild(o);o.onclick=e=>{if(e.target===o||e.target.id==='ayc')o.remove()};
}
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',3500)}

/* ---------- GEDCOM ---------- */
function parseGed(t){
  const recs=[],st=[];
  for(const raw of t.replace(/^\uFEFF/,'').split(/\r?\n/)){
    const m=raw.match(/^\s*(\d+)\s+(?:(@[^@]+@)\s+)?(\S+)(?:\s(.*))?$/);if(!m)continue;
    const lv=+m[1],n={tag:m[3],val:m[4]??'',xref:m[2]?.slice(1,-1),kids:[]};
    if(n.tag==='CONT'&&st[lv-1]){st[lv-1].val+='\n'+n.val;continue}
    if(n.tag==='CONC'&&st[lv-1]){st[lv-1].val+=n.val;continue}
    st.length=lv;st[lv]=n;lv===0?recs.push(n):st[lv-1]?.kids.push(n);
  }
  return recs;
}
function ser(n,lv){
  const v=n.val.split('\n');
  let s=`${lv}${n.xref?' @'+n.xref+'@':''} ${n.tag}${v[0]?' '+v[0]:''}\n`;
  for(let i=1;i<v.length;i++)s+=`${lv+1} CONT ${v[i]}\n`;
  for(const k of n.kids)s+=ser(k,lv+1);
  return s;
}
function exportText(){
  const head=S.recs.find(r=>r.tag==='HEAD');
  if(head){let c=head.kids.find(k=>k.tag==='CHAR');if(!c)head.kids.push(c={tag:'CHAR',val:'',kids:[]});c.val='UTF-8'}
  return S.recs.filter(r=>r.tag!=='TRLR').map(r=>ser(r,0)).join('')+'0 TRLR\n';
}
function decode(buf){
  const u=new Uint8Array(buf);
  if(u[0]===0xFF&&u[1]===0xFE)return new TextDecoder('utf-16le').decode(u);
  try{return new TextDecoder('utf-8',{fatal:true}).decode(u)}catch{return new TextDecoder('windows-1252').decode(u)}
}
const kid=(n,t)=>n.kids.find(k=>k.tag===t),kids=(n,t)=>n.kids.filter(k=>k.tag===t);
const ptr=v=>(v||'').replace(/@/g,'');
function get(n,p){let x=n;for(const t of p.split('.'))x=x&&kid(x,t);return x?.val||''}
/* un lugar se escribe siempre igual: si el árbol ya tiene «Municipio, Provincia, Comunidad, País» para ese lugar, se usa esa forma completa */
function lugarFull(p){p=(p||'').trim();if(!p||typeof S==='undefined'||!S.indi)return p;const sg=x=>x.split(',').map(s=>norm(s.replace(/\(.*?\)/g,'').trim())).filter(Boolean),a=sg(p);let best=p;
  for(const id in S.indi)for(const t of['BIRT','DEAT']){const v=get(S.indi[id],t+'.PLAC');if(!v)continue;const b=sg(v);if(b[0]===a[0]&&b.length>sg(best).length&&a.every(s=>b.includes(s)))best=v}
  return best}
/* una historia solo cuenta cuando al menos uno de sus documentos ya está vinculado a alguna de sus personas (hasta entonces es solo una sospecha) */
const histOk=(h,ids)=>S.demo||(h.fuentes||[]).some(n=>{const d=S.D.find(x=>x.name===n);return d&&(d.ids||[]).some(i=>ids.includes(i))});
const histDe=id=>{const o=(S.hist[id]||[]).filter(h=>histOk(h,[id,...(h.personas||[])]));for(const k in S.hist)if(k!==id)for(const h of S.hist[k])if((h.personas||[]).includes(id)&&histOk(h,[k,...h.personas]))o.push(h);return o};
function set(n,p,v){if(/PLAC$/.test(p))v=lugarFull(v);let x=n;for(const t of p.split('.')){let k=kid(x,t);if(!k)x.kids.push(k={tag:t,val:'',kids:[]});x=k}x.val=v}
function index(){S.indi={};S.fam={};for(const r of S.recs){if(r.tag==='INDI')S.indi[r.xref]=r;if(r.tag==='FAM')S.fam[r.xref]=r}}


/* ---------- unir ficheros y fichas ---------- */
const walk=(n,f)=>{f(n);n.kids.forEach(k=>walk(k,f))};
const repoint=(a,b)=>{for(const r of S.recs)walk(r,n=>{if(n.val==='@'+a+'@')n.val='@'+b+'@'})};
const trlrIdx=()=>{const t=S.recs.findIndex(r=>r.tag==='TRLR');return t<0?S.recs.length:t};
const newId=p=>{let x;do x=p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);while(S.indi[x]||S.fam[x]);return x};
const key=id=>{const y=yr(get(S.indi[id],'BIRT.DATE'));return y?norm(nm(id))+'|'+y:''};
function dedupePtrs(){
  for(const f of Object.values(S.fam)){const v=new Set();f.kids=f.kids.filter(k=>{if(k.tag!=='CHIL')return true;if(v.has(k.val))return false;v.add(k.val);return true})}
  for(const n of Object.values(S.indi)){const seen=new Set();n.kids=n.kids.filter(k=>{if(k.tag!=='FAMC'&&k.tag!=='FAMS')return true;const x=k.tag+k.val;if(seen.has(x))return false;seen.add(x);return true})}
}
function deletePerson(id){
  const P=S.indi[id];if(!P)return;
  for(const f of Object.values(S.fam))f.kids=f.kids.filter(k=>!(['HUSB','WIFE','CHIL'].includes(k.tag)&&ptr(k.val)===id));
  /* una familia que se queda con menos de dos personas ya no significa nada */
  const dead=Object.values(S.fam).filter(f=>f.kids.filter(k=>['HUSB','WIFE','CHIL'].includes(k.tag)).length<2).map(f=>f.xref);
  for(const x of dead)for(const i of Object.values(S.indi))i.kids=i.kids.filter(k=>!(['FAMC','FAMS'].includes(k.tag)&&ptr(k.val)===x));
  S.recs=S.recs.filter(r=>r!==P&&!dead.includes(r.xref));index();
  S.D.forEach(d=>{d.ids=d.ids.filter(x=>x!==id)});S.prop=S.prop.filter(p=>p.persona!==id);delete S.hist[id];
  S.path=S.path.filter(x=>x!==id);
  if(S.root===id||!S.indi[S.root]){S.root=Object.keys(S.indi).find(i=>get(S.indi[i],'_RAIZ'))||Object.keys(S.indi)[0]||null;S.path=S.root?[S.root]:[]}
  S.pi=Math.min(S.pi,S.path.length-1);if(S.path[S.pi]!==S.root){S.path.push(S.root);S.pi=S.path.length-1}
  S.sel=null;S.vz=null;saveVinc();savePropuestas();
}
function mergePersons(keep,drop){
  if(keep===drop||!S.indi[keep]||!S.indi[drop])return;
  const K=S.indi[keep],D=S.indi[drop];
  if(norm(nm(keep))!==norm(nm(drop)))K.kids.push({tag:'NOTE',val:'También figuraba como: '+nm(drop),kids:[]});
  for(const d of D.kids){
    if(['NAME','SEX'].includes(d.tag))continue;
    if(d.tag==='FAMC'||d.tag==='FAMS'){K.kids.push(d);continue}
    const k=kid(K,d.tag);
    if(d.tag==='NOTE'){if(!kids(K,'NOTE').some(x=>x.val===d.val))K.kids.push(d)}
    else if(!k)K.kids.push(d);
    else for(const s of d.kids)if(s.val&&!kid(k,s.tag))k.kids.push(s);
  }
  if(!get(K,'SEX')&&get(D,'SEX'))K.kids.push({tag:'SEX',val:get(D,'SEX'),kids:[]});
  repoint(drop,keep);
  S.path=S.path.map(x=>x===drop?keep:x);S.D.forEach(d=>{if(d.ids.includes(drop))d.ids=[...new Set(d.ids.map(x=>x===drop?keep:x))]});saveVinc();
  S.recs=S.recs.filter(r=>r!==D);
  if(S.sel===drop)S.sel=keep;if(S.root===drop)S.root=keep;
  index();dedupePtrs();dedupeFams();
}
function mergeFam(A,B){
  for(const t of['HUSB','WIFE'])if(!get(A,t)&&get(B,t))A.kids.push(kid(B,t));
  const have=new Set(kids(A,'CHIL').map(k=>k.val));
  for(const c of kids(B,'CHIL'))if(!have.has(c.val)){A.kids.push(c);have.add(c.val)}
  for(const k of B.kids)if(!['HUSB','WIFE','CHIL'].includes(k.tag)&&!kid(A,k.tag))A.kids.push(k);
  repoint(B.xref,A.xref);S.recs=S.recs.filter(r=>r!==B);index();dedupePtrs();
}
/* dos familias son la misma si los cónyuges son compatibles y comparten hijo o pareja completa */
function dedupeFams(){
  for(let again=true;again;){
    again=false;const F=Object.values(S.fam);
    for(let i=0;i<F.length&&!again;i++)for(let j=i+1;j<F.length&&!again;j++){
      const A=F[i],B=F[j],h=[ptr(get(A,'HUSB')),ptr(get(B,'HUSB'))],w=[ptr(get(A,'WIFE')),ptr(get(B,'WIFE'))];
      const ok=p=>!p[0]||!p[1]||p[0]===p[1],ca=kids(A,'CHIL').map(k=>k.val);
      const shared=kids(B,'CHIL').some(k=>ca.includes(k.val)),couple=h[0]&&h[0]===h[1]&&w[0]&&w[0]===w[1];
      if(ok(h)&&ok(w)&&(shared||couple)){mergeFam(A,B);again=true}
    }
  }
}
function mergeGed(recs){
  const old=Object.keys(S.indi),taken=new Set(S.recs.map(r=>r.xref).filter(Boolean)),map={};
  const body=recs.filter(r=>r.tag!=='HEAD'&&r.tag!=='TRLR');
  for(const r of body)if(r.xref){let x=r.xref,k=1;while(taken.has(x))x=`${r.xref}_${k++}`;taken.add(x);map[r.xref]=x}
  for(const r of body){walk(r,n=>{const m=n.val.match(/^@([^@]+)@$/);if(m&&map[m[1]])n.val='@'+map[m[1]]+'@'});if(r.xref)r.xref=map[r.xref]}
  S.recs.splice(trlrIdx(),0,...body);index();
  const by={};for(const id of old){const k=key(id);if(k)by[k]??=id}
  let merged=0;
  for(const r of body)if(r.tag==='INDI'){const k=key(r.xref),o=k&&by[k];if(o&&S.indi[r.xref]){mergePersons(o,r.xref);merged++}}
  dedupePtrs();dedupeFams();
  return{added:body.filter(r=>r.tag==='INDI').length-merged,merged};
}
function mkPerson(given,sur,sex,date,plac){
  const n={tag:'INDI',xref:newId('I'),val:'',kids:[]};
  set(n,'NAME',`${given.trim()} /${sur.trim()}/`);if(sex)set(n,'SEX',sex);
  if(date)set(n,'BIRT.DATE',toGed(date));if(plac)set(n,'BIRT.PLAC',plac);
  S.recs.splice(trlrIdx(),0,n);index();return n.xref;
}
function mkFam(husb,wife,chil){
  const f={tag:'FAM',xref:newId('F'),val:'',kids:[]};
  if(husb)f.kids.push({tag:'HUSB',val:'@'+husb+'@',kids:[]});if(wife)f.kids.push({tag:'WIFE',val:'@'+wife+'@',kids:[]});
  for(const c of chil)f.kids.push({tag:'CHIL',val:'@'+c+'@',kids:[]});
  S.recs.splice(trlrIdx(),0,f);
  for(const p of[husb,wife])if(p)S.indi[p].kids.push({tag:'FAMS',val:'@'+f.xref+'@',kids:[]});
  for(const c of chil)S.indi[c].kids.push({tag:'FAMC',val:'@'+f.xref+'@',kids:[]});
  index();return f;
}
/* añade un familiar nuevo a `id`; rel: padre|madre|pareja|hijo|hermano */
function addRelative(id,rel,d){
  const sex=rel==='padre'?'M':rel==='madre'?'F':d.sex;
  if(rel==='padre'||rel==='madre'){const f=famc(id);if(f&&ptr(get(f,rel==='madre'?'WIFE':'HUSB')))return toast(`Ya tiene ${rel} registrado`),null}
  const x=mkPerson(d.given,d.sur,sex,d.date,d.plac);
  if(rel==='padre'||rel==='madre')linkParent(id,x);
  else if(rel==='pareja'){const m=get(S.indi[id],'SEX')==='F'?[x,id]:[id,x];mkFam(m[0],m[1],[])}
  else if(rel==='hijo'){const f=fams(id)[0];if(f){f.kids.push({tag:'CHIL',val:'@'+x+'@',kids:[]});S.indi[x].kids.push({tag:'FAMC',val:'@'+f.xref+'@',kids:[]});index()}
    else get(S.indi[id],'SEX')==='F'?mkFam('',id,[x]):mkFam(id,'',[x])}
  else if(rel==='hermano'){const f=famc(id);if(f){f.kids.push({tag:'CHIL',val:'@'+x+'@',kids:[]});S.indi[x].kids.push({tag:'FAMC',val:'@'+f.xref+'@',kids:[]});index()}else mkFam('','',[id,x])}
  return x;
}
function linkParent(c,p){
  if(c===p)return toast('Es la misma persona');
  const role=get(S.indi[p],'SEX')==='F'?'WIFE':'HUSB';let f=famc(c);
  if(f){const cur=ptr(get(f,role));if(cur&&cur!==p)return toast(`Ya tiene ${role==='WIFE'?'madre':'padre'} registrado: ${nm(cur)}`);set(f,role,'@'+p+'@')}
  else{
    const x=newId('F');f={tag:'FAM',xref:x,val:'',kids:[]};set(f,role,'@'+p+'@');f.kids.push({tag:'CHIL',val:'@'+c+'@',kids:[]});
    S.recs.splice(trlrIdx(),0,f);S.indi[c].kids.push({tag:'FAMC',val:'@'+x+'@',kids:[]});index();
  }
  if(!kids(S.indi[p],'FAMS').some(k=>ptr(k.val)===f.xref))S.indi[p].kids.push({tag:'FAMS',val:'@'+f.xref+'@',kids:[]});
  index();dedupeFams();toast('Vinculado');
}
/* fechas como rango de años [mín,máx] (admite ABT, BEF, AFT, BET) */
function yrange(d){
  if(!d)return null;const ys=(d.match(/\d{4}/g)||[]).map(Number);if(!ys.length)return null;
  if(/^BEF/.test(d))return[-1e9,ys[0]];if(/^AFT/.test(d))return[ys[0],1e9];
  if(/^BET/.test(d)&&ys[1])return[ys[0],ys[1]];if(/^(ABT|EST|CAL)/.test(d))return[ys[0]-2,ys[0]+2];
  return[ys[0],ys[0]];
}
/* ¿son la misma persona? puntúa nombre (tolerando Mora/Moras, tildes, grafías), nacimiento y lugar */
const sw=w=>fold(w).replace(/s$/,'');
const sameW=(x,y)=>x===y||(x.length>=5&&lev1(x,y));
function dupInfo(a,b){
  const na=S.indi[a],nb=S.indi[b],sx=get(na,'SEX'),sy=get(nb,'SEX');
  if(sx&&sy&&sx!==sy)return null;
  const[ga,sa]=split(a),[gb,sb]=split(b),G1=fold(ga).split(/\s+/).filter(Boolean),G2=fold(gb).split(/\s+/).filter(Boolean);
  if(!G1[0]||G1[0]!==G2[0])return null;
  if(G1[1]&&G2[1]&&G1[1]!==G2[1]&&G1[1].length>1&&G2[1].length>1)return null;
  const S1=sa.split(/\s+/).filter(Boolean).map(sw),S2=sb.split(/\s+/).filter(Boolean).map(sw);
  if(!S1[0]||!S2[0]||!sameW(S1[0],S2[0]))return null;
  let sc=4;const why=[];
  if(S1[1]&&S2[1]){if(!sameW(S1[1],S2[1]))return null;sc++}
  if(norm(sa)!==norm(sb))why.push('apellido casi igual');else why.push('mismo nombre');
  if(famc(a)&&famc(a)===famc(b))return null;
  if(par(a).includes(b)||par(b).includes(a))return null;
  const ra=yrange(get(na,'BIRT.DATE')),rb=yrange(get(nb,'BIRT.DATE'));
  if(ra&&rb){
    if(ra[1]<rb[0]-2||rb[1]<ra[0]-2)return null;
    if(ra[0]===ra[1]&&ra[0]===rb[0]&&rb[0]===rb[1]){sc+=3;why.push('mismo año de nacimiento')}else sc++;
  }
  const pa=norm(get(na,'BIRT.PLAC')||'').split(/[ ,]/)[0],pb=norm(get(nb,'BIRT.PLAC')||'').split(/[ ,]/)[0];
  if(pa&&pa===pb){sc++;why.push('mismo lugar de nacimiento')}
  return sc>=5?{sc,why}:null;
}
const pairKey=(a,b)=>[a,b].sort().join('|');
function dupCandidates(){
  const g={},o=[],no=new Set(S.rv?.nodup||[]);
  for(const id in S.indi)(g[fold(split(id)[0]).split(/\s+/)[0]||'']??=[]).push(id);
  for(const l of Object.values(g))for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){
    if(no.has(pairKey(l[i],l[j])))continue;const r=dupInfo(l[i],l[j]);if(r)o.push([l[i],l[j],r.sc,r.why]);
  }
  return o.filter(x=>enRama([x[0],x[1]])).sort((x,y)=>y[2]-x[2]);
}
/* estimación orientativa de nacimiento y defunción según la edad de padres e hijos (no se guarda en el árbol) */
function estimar(id){
  const y2=r=>r[0]===r[1]?r[0]:r[0]+'–'+r[1];
  const n=S.indi[id],R=(i,t)=>yrange(get(S.indi[i],t)||''),F=x=>Math.abs(x)<1e8,sex=get(n,'SEX'),out={};
  const edad=f=>f?[12,55]:[14,75],hijo=c=>get(S.indi[c],'SEX')==='F'?'su hija':get(S.indi[c],'SEX')==='M'?'su hijo':'su hijo/a',hoy=new Date().getFullYear();
  const rango=(lo,hi,pre)=>F(lo)&&F(hi)?`${pre} entre ${lo} y ${hi}`:F(lo)?`${pre} después de ${lo}`:F(hi)?`${pre} antes de ${hi}`:'';
  if(!get(n,'BIRT.DATE')){
    let lo=-1e9,hi=1e9,wl='',wh='';
    for(const p of par(id)){
      const pb=R(p,'BIRT.DATE'),pd=R(p,'DEAT.DATE'),f=get(S.indi[p],'SEX')==='F',[a,b]=edad(f),rel=(f?'su madre ':'su padre ')+nm(p);
      if(pb&&F(pb[0])&&pb[0]+a>lo){lo=pb[0]+a;wl=`${rel} (n. ${y2(pb)})`}
      if(pb&&F(pb[1])&&pb[1]+b<hi){hi=pb[1]+b;wh=`${rel} (n. ${y2(pb)})`}
      if(pd&&F(pd[1])&&pd[1]+(f?0:1)<hi){hi=pd[1]+(f?0:1);wh=`${rel} (m. ${pd[1]})`}
    }
    const[a,b]=sex==='F'?[12,55]:sex==='M'?[14,75]:[12,75];
    for(const c of children(id)){const cb=R(c,'BIRT.DATE');if(!cb)continue;
      if(F(cb[1])&&cb[1]-b>lo){lo=cb[1]-b;wl=`${hijo(c)} ${nm(c)} (n. ${y2(cb)})`}
      if(F(cb[0])&&cb[0]-a<hi){hi=cb[0]-a;wh=`${hijo(c)} ${nm(c)} (n. ${y2(cb)})`}}
    if(lo<=hi&&(F(lo)||F(hi))&&!(F(lo)&&F(hi)&&hi-lo>70))out.nac=`${rango(lo,hi,'Nació')}, según ${[...new Set([wl,wh].filter(Boolean))].join(' y ')}`;
  }
  const dead=n.kids.some(k=>k.tag==='DEAT')||(+yr(get(n,'BIRT.DATE'))||9999)<1925;
  if(dead&&!get(n,'DEAT.DATE')){
    const b=R(id,'BIRT.DATE');let lo=-1e9,hi=1e9,wl='';
    if(b&&F(b[0])&&b[0]>lo)lo=b[0];
    for(const c of children(id)){const cb=R(c,'BIRT.DATE');if(cb&&F(cb[0])&&cb[0]-(sex==='F'?0:1)>lo){lo=cb[0]-(sex==='F'?0:1);wl=`${hijo(c)} ${nm(c)} (n. ${y2(cb)})`}}
    if(b&&F(b[1]))hi=Math.min(b[1]+105,hoy);
    if(lo<=hi&&(wl||hi<hoy))out.def=`${rango(wl?lo:-1e9,hi>=hoy?1e9:hi,'Murió')}${wl?`, según ${wl}`:' (105 años tras nacer, como máximo)'}`;
  }
  return out;
}
/* avisos de coherencia: fechas que no pueden ser a la vez */
/* documentos con el mismo contenido y distinto nombre (los detecta el lanzador con un hash) */
/* lo que ha encontrado la comprobación automática tras la pasada de la IA (comprobacion.json) */
const chkKey=a=>'chk|'+(a.k||a.msg);
function chkAvisos(){if(S.rama)return[];const ok=new Set(S.rv?.ok||[]),old=[...ok].filter(o=>o.startsWith('chk|El apellido'));return(S.chk||[]).filter(a=>a.tipo!=='vínculos'&&!ok.has(chkKey(a))&&!ok.has('chk|'+a.msg)&&!(a.k&&old.some(o=>o.startsWith('chk|El apellido está escrito de dos formas en el árbol: '+a.k.slice(10)+'.'))))}   // los vínculos que faltan los propone la IA en Revisar, no son un aviso para la familia
function dupDocs(){const ok=new Set(S.rv?.ok||[]);return(S.dupd||[]).filter(g=>enRama(g.flatMap(n=>{const d=S.D.find(x=>x.name===n);return d?pids(d):[]}))).filter(g=>g.filter(n=>S.D.some(d=>d.name===n)).length>1&&!ok.has('dupdoc|'+g.join('|')))}
function avisos(){
  const out=[],ok=new Set(S.rv?.ok||[]),R=(id,t)=>yrange(get(S.indi[id],t)||'');
  const add=(tipo,ids,msg)=>{const k=tipo+'|'+ids.join(',');if(!ok.has(k))out.push({k,ids,msg})};
  for(const id in S.indi){
    const b=R(id,'BIRT.DATE'),d=R(id,'DEAT.DATE');
    if(b&&d&&d[1]<b[0])add('dnb',[id],`${nm(id)} murió antes de nacer, según las fechas.`);
    else if(b&&d&&d[0]-b[1]>110)add('vida',[id],`${nm(id)} habría vivido más de 110 años, según las fechas.`);
    for(const p of par(id)){
      const pb=R(p,'BIRT.DATE'),pd=R(p,'DEAT.DATE'),fem=get(S.indi[p],'SEX')==='F',rel=fem?'su madre':'su padre';
      if(b&&pb){const max=b[1]-pb[0],min=b[0]-pb[1];
        if(max<0)add('antes',[id,p],`${nm(id)} nació antes que ${rel}, ${nm(p)}.`);
        else if(max<12)add('joven',[id,p],`${nm(p)} tendría como mucho ${max} años al nacer ${nm(id)}.`);
        else if(min>(fem?55:80))add('mayor',[id,p],`${nm(p)} tendría al menos ${min} años al nacer ${nm(id)}.`)}
      if(b&&pd&&pd[1]+(fem?0:1)<b[0])add('postumo',[id,p],`${nm(id)} nació después de morir ${rel}, ${nm(p)}.`)}
  }
  /* hermanos de la misma madre con menos de 9 meses entre sus nacimientos (solo con fecha completa; los mellizos comparten día) */
  const full=d=>{const m=(d||'').match(/^(\d{1,2}) ([A-Z]{3}) (\d{4})$/);return m&&MK.includes(m[2])?Date.UTC(+m[3],MK.indexOf(m[2]),+m[1]):null};
  for(const m in S.indi){if(get(S.indi[m],'SEX')!=='F')continue;
    const hs=children(m).map(c=>[c,full(get(S.indi[c],'BIRT.DATE'))]).filter(x=>x[1]!==null).sort((x,y)=>x[1]-y[1]);
    for(let i=1;i<hs.length;i++){const dias=(hs[i][1]-hs[i-1][1])/864e5;if(dias>=3&&dias<270)add('hermanos',[hs[i-1][0],hs[i][0]],`${nm(hs[i-1][0])} y ${nm(hs[i][0])}, hijos de ${nm(m)}, nacieron con solo ${Math.round(dias)} días de diferencia.`)}}
  /* nuevo matrimonio antes de morir el cónyuge anterior */
  for(const id in S.indi){const fs=fams(id).map(f=>({f,y:yrange(get(f,'MARR.DATE')||''),sp:ptr(get(f,'HUSB'))===id?ptr(get(f,'WIFE')):ptr(get(f,'HUSB'))})).filter(x=>x.y&&x.sp&&S.indi[x.sp]).sort((x,y)=>x.y[0]-y.y[0]);
    for(let i=1;i<fs.length;i++){const prev=R(fs[i-1].sp,'DEAT.DATE');if(prev&&fs[i].y[1]<prev[0]&&fs[i].y[0]<fs[i].y[1]+1)add('remarriage',[id,fs[i-1].sp],`${nm(id)} se casa de nuevo (${fs[i].y[0]}) antes de morir su cónyuge anterior, ${nm(fs[i-1].sp)} (${prev[0]}).`)}}
  return out.filter(a=>enRama(a.ids));
}
/* cuánto falta: por generación de antepasados de la persona raíz */
function progreso(){
  if(!S.indi[S.root])return null;
  const base=sibs(S.root),gens=[],seen=new Set(base);let cur=base;
  for(let g=1;g<=10&&cur.length;g++){gens.push(cur);const nx=[];for(const id of cur)for(const p of par(id))if(!seen.has(p)&&!tentP(p)){seen.add(p);nx.push(p)}cur=nx}
  const doc=id=>S.D.some(d=>d.ids.includes(id)),dead=id=>S.indi[id].kids.some(k=>k.tag==='DEAT')||(+yr(get(S.indi[id],'BIRT.DATE'))||9999)<1925;
  return gens.map((L,k)=>({g:k+1,pos:k?2**k:L.length,n:L.length,nac:L.filter(i=>get(S.indi[i],'BIRT.DATE')).length,lug:L.filter(i=>get(S.indi[i],'BIRT.PLAC')).length,
    fall:L.filter(dead).length,fdat:L.filter(i=>dead(i)&&get(S.indi[i],'DEAT.DATE')).length,doc:L.filter(doc).length,
    sinDoc:L.filter(i=>!doc(i)),sinPadres:L.filter(i=>parc(i).length<2)}));
}
/* ramas que no se conectan con la persona raíz */
function loose(){
  const seen=new Set(),out=[];
  const comp=s=>{const c=[],q=[s];seen.add(s);while(q.length){const x=q.pop();c.push(x);for(const y of[...par(x),...spouses(x),...children(x),...(famc(x)?kids(famc(x),'CHIL').map(k=>ptr(k.val)):[]).filter(z=>S.indi[z])])if(!seen.has(y)){seen.add(y);q.push(y)}}return c};
  if(S.indi[S.root])comp(S.root);
  for(const id in S.indi)if(!seen.has(id)){const c=comp(id);c.sort((a,b)=>(yr(get(S.indi[a],'BIRT.DATE'))||9999)-(yr(get(S.indi[b],'BIRT.DATE'))||9999));out.push(c)}
  return out.filter(c=>enRama(c));
}

/* ---------- modelo ---------- */
const split=id=>{const v=get(S.indi[id],'NAME'),m=v.match(/^(.*?)\s*\/(.*?)\/\s*(.*)$/);return m?[m[1].trim(),m[2].trim()]:[v,'']};
/* «sin confirmar»: lo que viene de un indicio y aún no tiene documento oficial. Se marca con * y se explica en la ficha */
const scMarks=id=>(S.indi[id]?.kids||[]).filter(k=>k.tag==='_SINCONF'),tentP=id=>scMarks(id).some(k=>k.val==='PERSONA'),tentF=(id,c)=>scMarks(id).some(k=>k.val===c);
/* nivel de prueba de una persona (se calcula, no se guarda): sin confirmar < solo testimonio de la familia < documentada */
const nivel=id=>tentP(id)?0:(S.D||[]).some(d=>(d.ids||[]).includes(id))?2:1,NIVEL=['Por demostrar: viene de un indicio','Por demostrar: aún sin documento','Demostrado: tiene un documento'];
const nm=id=>{const[g,s]=split(id);return ([g,s].filter(Boolean).join(' ')||'(sin nombre)')+(tentP(id)?' *':'')};
const short=id=>{const[g,s]=split(id);return ([g,s.split(' ')[0]].filter(Boolean).join(' ')||'¿?')+(tentP(id)?' *':'')};
const ini=id=>{const[g,s]=split(id);return ((g[0]||'')+(s[0]||'')).toUpperCase()||'?'};
const famc=id=>S.fam[ptr(get(S.indi[id],'FAMC'))];
const parents=id=>{const f=famc(id);return f?[ptr(get(f,'HUSB')),ptr(get(f,'WIFE'))].map(x=>S.indi[x]?x:''):['','']};
/* hermanos que se dibujan en el centro: los de todas las familias de sus padres (si no, un padre repetido en el árbol los dejaba fuera) */
const sibs=id=>[id,...sibsAll(id)].sort(byBirth);
const byBirth=(a,b)=>(+yr(get(S.indi[a],'BIRT.DATE'))||9999)-(+yr(get(S.indi[b],'BIRT.DATE'))||9999);
const sibsAll=id=>{const o=new Set();for(const p of par(id))for(const c of children(p))if(c!==id)o.add(c);const f=famc(id);if(f)for(const k of kids(f,'CHIL')){const c=ptr(k.val);if(c!==id&&S.indi[c])o.add(c)}return[...o].sort(byBirth)};   /* también los de una familia sin padres en el árbol */
const dudosas=()=>{const o=new Set(Object.keys(S.indi).filter(tentP));const rec=blk=>{const seen=new Set(),q=[S.root];while(q.length)for(const p of par(q.pop()))if(!seen.has(p)){seen.add(p);if(!(blk&&tentP(p)))q.push(p)}return seen};const L=rec(false),C=rec(true);for(const p of L)if(!C.has(p))o.add(p);return o};   /* una sin confirmar y los antepasados a los que solo se llega a través de ella (sus hermanos o hijos sin confirmar no vuelven dudosos a sus padres) */
/* indicio del que cuelga una persona dudosa: el de su propia marca o el de la primera persona sin confirmar que desciende de ella */
const marcaInd=id=>{const seen=new Set(),q=[id];while(q.length){const x=q.shift();if(seen.has(x))continue;seen.add(x);const m=scMarks(x).find(k=>k.val==='PERSONA');if(m)return m.kids?.[0]?.val;q.push(...children(x))}return ''};
const par=id=>parents(id).filter(Boolean),parc=id=>par(id).filter(p=>!tentP(p));   /* parc: solo los padres confirmados (las estadísticas no cuentan lo «sin confirmar») */
const fams=id=>kids(S.indi[id],'FAMS').map(k=>S.fam[ptr(k.val)]).filter(Boolean);
const spouses=id=>fams(id).flatMap(f=>[ptr(get(f,'HUSB')),ptr(get(f,'WIFE'))]).filter(x=>x&&x!==id&&S.indi[x]);
const children=id=>fams(id).flatMap(f=>kids(f,'CHIL').map(k=>ptr(k.val))).filter(x=>S.indi[x]);
const MES={JAN:'ene',FEB:'feb',MAR:'mar',APR:'abr',MAY:'may',JUN:'jun',JUL:'jul',AUG:'ago',SEP:'sep',OCT:'oct',NOV:'nov',DEC:'dic'},MK=Object.keys(MES);
const fd=d=>d.replace(/\b(ABT|EST|CAL)\b/g,'h.').replace(/\bBEF\b/g,'antes de').replace(/\bAFT\b/g,'después de').replace(/\bBET\b/g,'entre').replace(/\bAND\b/g,'y').replace(/\b[A-Z]{3}\b/g,m=>MES[m]||m);
const yr=d=>d.match(/\d{4}/)?.[0]||'';
/* fechas escritas como 1931-08-22 o 1931-08 se pasan a la forma del árbol (22 AUG 1931) para que ordenen y se vean igual */
const gf=d=>{const m=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(d||'').trim());return m&&MK[+m[2]-1]?(m[3]?+m[3]+' ':'')+MK[+m[2]-1]+' '+m[1]:d};
const dkey=d=>{const y=+yr(d||'');if(!y)return 0;const m=MK.indexOf((d.match(/\b[A-Z]{3}\b/g)||[]).find(x=>MES[x])||'')+1,dd=+(d.match(/\b(\d{1,2})\s+[A-Z]{3}\b/)?.[1]||0);return y*10000+m*100+dd};
const toIso=d=>{const y=yr(d||'');const m=MK.indexOf((String(d).match(/\b[A-Z]{3}\b/g)||[]).find(x=>MES[x])||'')+1,dd=+(String(d).match(/\b(\d{1,2})\s+[A-Z]{3}\b/)?.[1]||0);return y&&m&&dd?`${y}-${String(m).padStart(2,'0')}-${String(dd).padStart(2,'0')}`:''};
const fromIso=v=>{const m=v.match(/^(\d{4})-(\d\d)-(\d\d)$/);return m?`${+m[3]} ${MK[+m[2]-1]} ${m[1]}`:''};
const pad=n=>String(n).padStart(2,'0');
function toGed(t){
  t=t.trim();let m;
  if((m=t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))&&MK[m[2]-1])return `${+m[1]} ${MK[m[2]-1]} ${m[3]}`;
  if((m=t.match(/^(\d{1,2})\/(\d{4})$/))&&MK[m[1]-1])return `${MK[m[1]-1]} ${m[2]}`;
  if(m=t.match(/^(?:h\.?|hacia|aprox\.?)\s*(\d{4})$/i))return 'ABT '+m[1];
  if(m=t.match(/^antes de (.+)$/i))return 'BEF '+toGed(m[1]);
  if(m=t.match(/^despu[eé]s de (.+)$/i))return 'AFT '+toGed(m[1]);
  if(m=t.match(/^entre (.+?) y (.+)$/i))return 'BET '+toGed(m[1])+' AND '+toGed(m[2]);
  return t.toUpperCase();
}
function fromGed(d){
  let m;
  if((m=d.match(/^(\d{1,2}) ([A-Z]{3}) (\d{4})$/))&&MK.includes(m[2]))return `${pad(m[1])}/${pad(MK.indexOf(m[2])+1)}/${m[3]}`;
  if((m=d.match(/^([A-Z]{3}) (\d{4})$/))&&MK.includes(m[1]))return `${pad(MK.indexOf(m[1])+1)}/${m[2]}`;
  if(m=d.match(/^ABT (\d{4})$/))return 'h. '+m[1];
  if(/^(BEF|AFT|BET) /.test(d))return fd(d.replace(/\b(\d{1,2}) ([A-Z]{3}) (\d{4})\b/g,(x,a,b,c)=>fromGed(x)));
  return d;
}
/* año (o rango) abreviado para etiquetas: 1989/90, ant. 2014, desp. 2005 */
function ydisp(d){const y=d.match(/\d{4}/g)||[];if(!y.length)return '';if(/^BEF/.test(d))return 'ant. '+y[0];if(/^AFT/.test(d))return 'desp. '+y[0];
  return /^BET/.test(d)&&y[1]&&y[1]!==y[0]?y[0]+'/'+(y[1].slice(0,2)===y[0].slice(0,2)?y[1].slice(2):y[1]):y[0]}
function life(id){
  const n=S.indi[id],b=ydisp(get(n,'BIRT.DATE')||''),d=ydisp(get(n,'DEAT.DATE')||''),dead=n.kids.some(k=>k.tag==='DEAT');
  return b||d?`${b||'?'}${dead?' – '+(d||'?'):''}`:'';
}
function genMap(){
  const g={};if(!S.indi[S.root])return g;let cur=sibs(S.root);
  for(let i=1;cur.length;i++){const nx=[];for(const id of cur)if(!g[id]){g[id]=i;nx.push(...par(id))}cur=nx}
  return g;
}
function events(){
  const o=[];
  for(const id in S.indi){
    const n=S.indi[id];if(tentP(id))continue;
    for(const[t,v,k]of[['BIRT','Nace'],['DEAT','Fallece'],['BAPM','Es bautizado:'],['CHR','Es bautizado:','BAPM'],['BURI','Es enterrado:'],['CREM','Es incinerado:','BURI'],['RESI','Vive:'],['OCCU','Trabaja de'],['EMIG','Emigra:'],['IMMI','Llega:','EMIG'],['CENS','Aparece en un censo:']]){
      kids(n,t).forEach((e,j)=>{const d=j===0&&tentF(id,t+'.DATE')?'':get(e,'DATE'),p=j===0&&tentF(id,t+'.PLAC')?'':get(e,'PLAC');
        if(d||(p&&t!=='OCCU'))o.push({id,y:+yr(d)||0,date:d,place:p,title:`${v} ${nm(id)}${t==='OCCU'&&e.val?' · '+e.val:''}`,kind:k||t})});
    }
  }
  for(const f of Object.values(S.fam)){
    const d=get(f,'MARR.DATE'),p=get(f,'MARR.PLAC'),a=ptr(get(f,'HUSB')),b=ptr(get(f,'WIFE'));
    if((d||p)&&S.indi[a]&&S.indi[b]&&!tentP(a)&&!tentP(b))o.push({id:a,y:+yr(d)||0,date:d,place:p,title:`Se casan ${nm(a)} y ${nm(b)}`,kind:'MARR'});
  }
  /* un mismo hecho contado en la ficha de dos personas (misma fecha, mismo lugar y algún documento en común) es una sola historia */
  const hs=[];for(const id in S.hist)for(const h of S.hist[id]){if(!histOk(h,[id,...(h.personas||[])]))continue;const ids=[id,...(h.personas||[])].filter(x=>S.indi[x]),f=h.fuentes||[],
    m=hs.find(e=>e.date===(h.fecha||'')&&norm(e.place)===norm(h.lugar||'')&&(e.fuentes||[]).some(x=>f.includes(x)));
    if(m){m.ids=[...new Set([...m.ids,...ids])];if((h.texto||'').length>(m.text||'').length){m.text=h.texto;m.title=h.titulo}m.fuentes=[...new Set([...(m.fuentes||[]),...f])]}
    else hs.push({id,ids:[...new Set(ids)],y:+yr(h.fecha||'')||0,date:h.fecha||'',place:h.lugar||'',title:h.titulo,text:h.texto,fuentes:f,kind:'HIST'})}
  o.push(...hs);
  for(const d of S.D){const x=S.dd[d.name];if(x&&x.lugar)for(const id of pids(d))o.push({id,y:+yr(x.fecha||'')||0,date:x.fecha||'',place:x.lugar,title:d.title||d.name,kind:'DOC',doc:d.name})}
  return o;
}

/* ---------- carpeta (File System Access) ---------- */
async function dirOf(path,create=false){
  let d=S.dir;if(!d)return null;
  for(const p of path){try{d=await d.getDirectoryHandle(p,{create})}catch{return null}}
  return d;
}
async function exists(d,name){try{await d.getFileHandle(name);return true}catch{return false}}
async function uniq(d,name){
  if(!await exists(d,name))return name;
  const i=name.lastIndexOf('.'),b=i>0?name.slice(0,i):name,e=i>0?name.slice(i):'';
  for(let n=2;;n++)if(!await exists(d,`${b} (${n})${e}`))return `${b} (${n})${e}`;
}
async function writeFile(d,name,data){const w=await(await d.getFileHandle(name,{create:true})).createWritable();await w.write(data);await w.close()}
async function readFile(d,name){try{return await(await d.getFileHandle(name)).getFile()}catch{return null}}
async function list(d){const o=[];if(d)for await(const[n,h]of d.entries())if(h.kind==='file')o.push(n);return o.sort()}
async function save(){if(S.demo||!S.dir)return;busy('Guardando…');try{await writeFile(S.dir,'arbol.ged',exportText())}finally{busy(false)}}
async function readJson(name,def){const f=await readFile(S.dir,name);try{return f?JSON.parse(await f.text()):def}catch{return def}}
const byName=(a,b)=>a.name.localeCompare(b.name);
async function saveVinc(){
  if(S.sample||!S.dir)return;
  await writeFile(S.dir,'vinculos.json',JSON.stringify(Object.fromEntries(S.D.filter(d=>d.ids.length).map(d=>[d.name,d.ids])),null,1));
}

/* ---------- Google Drive (misma interfaz que una carpeta local) ---------- */
const CLIENT_ID='822912086358-1bd4usn5iiuv5kda4cnh66jgs8vhpuha.apps.googleusercontent.com',FOLDER='Arbol familiar',FOLDER_ID='1mk4wMdUNpyr2E2Dxpd8dZjVnT24o8dxj',API='https://www.googleapis.com/drive/v3/files';
let TOKEN='',tokClient=null,CAMBIAR=false;
const ALL='corpora=allDrives&includeItemsFromAllDrives=true&supportsAllDrives=true'; /* también lista lo que otros comparten contigo por carpeta */
function login(){return new Promise((ok,ko)=>{
  if(!window.google?.accounts)return ko(new Error('No se pudo cargar el acceso de Google: ¿hay internet?'));
  tokClient=tokClient||google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:'https://www.googleapis.com/auth/drive',callback:()=>{}});
  tokClient.callback=r=>r.access_token?(TOKEN=r.access_token,localStorage.drive='1',localStorage.tok=JSON.stringify({t:TOKEN,e:Date.now()+(r.expires_in-120)*1000}),ok()):ko(new Error(r.error||'Sin permiso'));
  tokClient.error_callback=e=>ko(new Error(e.type||'Ventana cerrada'));
  tokClient.requestAccessToken({prompt:CAMBIAR?'select_account consent':localStorage.drive?'':'consent'});
})}
async function g(url,o={},retry=true){
  const r=await fetch(url,{...o,headers:{...o.headers,Authorization:'Bearer '+TOKEN}});
  if(r.status===401&&retry){try{await login()}catch{throw new Error('La sesión de Google caducó: pulsa + → Entrar con Google')}return g(url,o,false)}
  if(!r.ok)throw new Error('Drive '+r.status);
  return r;
}
const q1=s=>s.replace(/\\/g,'\\\\').replace(/'/g,"\\'");
const BLOBS=new Map();S.dd=S.dd||{};
class DFile{
  constructor(par,name,id){this.kind='file';this.par=par;this.name=name;this.id=id}
  async getFile(){const k=this.id;if(BLOBS.has(k))return BLOBS.get(k);
    const tx=/\.(md|json|ged|txt)$/i.test(this.name),/* los textos no piden el tipo aparte: una petición menos por fichero */
      [m,b]=await Promise.all([tx?{mimeType:/json$/i.test(this.name)?'application/json':'text/plain'}:g(`${API}/${k}?fields=mimeType`).then(x=>x.json()),g(`${API}/${k}?alt=media`).then(x=>x.blob())]),f=new File([b],this.name,{type:m.mimeType});
    /* fotos y PDF no cambian: se guardan en memoria para abrirlos al instante la segunda vez */
    if(/^(image\/|application\/pdf)/.test(m.mimeType)){BLOBS.set(k,f);if(BLOBS.size>40)BLOBS.delete(BLOBS.keys().next().value)}return f}
  async createWritable(){const me=this,parts=[];return{write:async d=>{parts.push(d)},close:async()=>{
    const blob=new Blob(parts),meta=me.id?{}:{name:me.name,parents:[me.par.id]};
    const body=new Blob(['--b\r\nContent-Type: application/json\r\n\r\n',JSON.stringify(meta),'\r\n--b\r\nContent-Type: application/octet-stream\r\n\r\n',blob,'\r\n--b--']);
    const r=await g(`https://www.googleapis.com/upload/drive/v3/files${me.id?'/'+me.id:''}?uploadType=multipart&fields=id`,{method:me.id?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary=b'},body});
    me.id=(await r.json()).id;me.par._fc?.set(me.name,me.id)}}}
}
class DDir{
  constructor(id,name){this.kind='directory';this.id=id;this.name=name;this._dc=new Map();this._fc=new Map()}
  async kids(extra=''){const o=[];let t='';do{const r=await(await g(`${API}?${ALL}&pageSize=1000&fields=nextPageToken,files(id,name,mimeType,createdTime,owners(displayName),lastModifyingUser(displayName))&q=${encodeURIComponent(`'${this.id}' in parents and trashed=false${extra}`)}${t?'&pageToken='+t:''}`)).json();if(r.error)throw new Error(r.error.message||'Error de Drive');o.push(...r.files);t=r.nextPageToken}while(t);return o}
  async getFileHandle(n,{create}={}){const c=this._fc.get(n);if(c)return new DFile(this,n,c);const f=(await this.kids(` and name='${q1(n)}' and mimeType!='application/vnd.google-apps.folder'`))[0];
    if(f){this._fc.set(n,f.id);return new DFile(this,n,f.id)}if(create)return new DFile(this,n,null);throw new DOMException('no existe','NotFoundError')}
  async getDirectoryHandle(n,{create}={}){if(this._dc.has(n))return this._dc.get(n);const h=await this._gdh(n,{create});this._dc.set(n,h);return h}
  async _gdh(n,{create}={}){let L=await this.kids(` and name='${q1(n)}' and mimeType='application/vnd.google-apps.folder'`);
    /* si por error hay carpetas repetidas con el mismo nombre, se usa la que tiene contenido */
    if(L.length>1){const c=await Promise.all(L.map(async x=>(await(await g(`${API}?${ALL}&pageSize=1&fields=files(id)&q=${encodeURIComponent(`'${x.id}' in parents and trashed=false`)}`)).json()).files.length));L=L.filter((x,i)=>c[i]).concat(L)}
    const f=L[0];
    if(f)return new DDir(f.id,n);if(!create)throw new DOMException('no existe','NotFoundError');
    const r=await g(API+'?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n,mimeType:'application/vnd.google-apps.folder',parents:[this.id]})});return new DDir((await r.json()).id,n)}
  async *entries(){for(const f of await this.kids()){(this._m=this._m||new Map()).set(f.name,{who:f.owners?.[0]?.displayName||f.lastModifyingUser?.displayName||'',fecha:f.createdTime||''});if(f.mimeType!=='application/vnd.google-apps.folder')this._fc.set(f.name,f.id);yield[f.name,f.mimeType==='application/vnd.google-apps.folder'?new DDir(f.id,f.name):new DFile(this,f.name,f.id)]}}
}
const busy=t=>{$('#busy').style.display=t?'flex':'none';if(t)$('#busyt').textContent=t};
async function perfil(){
  try{const u=(await(await g('https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress)')).json()).user;
    S.me=u.displayName||'';$('#prof').textContent=(u.displayName||u.emailAddress||'?')[0].toUpperCase();
    $('#pmenu').innerHTML=`<div>${esc(u.displayName||'')}<br>${esc(u.emailAddress||'')}</div><button data-act="salir">Cerrar sesión</button>`;$('#pw').style.display='block'}catch{}
}
function salir(){
  try{google.accounts.oauth2.revoke(TOKEN)}catch{}
  TOKEN='';delete localStorage.drive;delete localStorage.tok;S.dir=null;S.sample=false;S.demo=false;S.recs=[];S.indi={};S.fam={};S.D=[];S.dd={};S.prop=[];S.rech=[];S.rv={nodup:[],ok:[]};S.ind=[];S.fte=[];S.dupd=[];S.chk=[];S.acep=[];S.hist={};S.root=null;S.path=[];S.sel=null;
  $('#pw').style.display='none';$('#pmenu').style.display='none';render();
}
async function openDrive(){
  busy('Esperando a Google…');
  try{await login();await openDrive2()}finally{busy(false)}
}
const TMP={};const mk=k=>TMP[k]=Math.round(performance.now());   /* tiempos de carga: se ven añadiendo ?diag a la dirección */
async function openDrive2(){
  mk('inicio');
  busy('Conectando con tu Drive…');
  /* carpeta familiar fijada: todos suben al mismo sitio; si aún no te la han compartido, se busca por nombre */
  try{const f=await(await g(`${API}/${FOLDER_ID}?fields=id,trashed`)).json();if(f.id&&!f.trashed){mk('carpeta');busy('Cargando vuestro árbol…');perfil();return loadFolder(new DDir(f.id,FOLDER))}}catch{}
  const l=(await(await g(`${API}?${ALL}&fields=files(id,ownedByMe)&q=${encodeURIComponent(`name='${FOLDER}' and mimeType='application/vnd.google-apps.folder' and trashed=false`)}`)).json()).files;
  let id=(l.find(f=>!f.ownedByMe)||l[0])?.id;
  if(!id){ /* no se crea una carpeta vacía: esta cuenta no tiene acceso a la familiar */
    const u=(await(await g('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)')).json()).user||{};busy(false);
    $('#stage').innerHTML=`<div class="big"><div class="pill logo">Nuestro árbol</div><h1>Esta cuenta no tiene acceso</h1><p class="sub" style="max-width:460px">Has entrado con <b>${esc(u.emailAddress||'otra cuenta')}</b>, pero esa cuenta no tiene la carpeta «${FOLDER}» compartida. Entra con la cuenta de Google que se usó para compartirla, o pide que te la compartan.</p><button class="b" data-act="cambiar">Entrar con otra cuenta</button></div>`;
    return;
  }
  busy('Cargando vuestro árbol…');perfil();
  return loadFolder(new DDir(id,FOLDER));
}

const yaTiene=p=>p.campo==='PARIENTE'&&!p.existente&&/^(padre|madre)$/.test(p.relacion)&&S.indi[p.persona]&&famc(p.persona)&&ptr(get(famc(p.persona),p.relacion==='madre'?'WIFE':'HUSB'));
async function scan(pre){
  S.D=[];S.hist={};
  const[D,H]=await Promise.all([dirOf(['Documentos']),dirOf(['Historias']),pre||list(S.dir)]);   /* list(S.dir) deja los ficheros de la raíz en caché: sin una búsqueda por cada JSON */
  const[V,names,hn,prop,dd]=await Promise.all([readJson('vinculos.json',{}),list(D),list(H),readJson('propuestas.json',[]),readJson('docdatos.json',{})]);for(const k in dd)if(dd[k]&&dd[k].fecha)dd[k].fecha=gf(dd[k].fecha);S.dd=dd;
  const has=new Set(names);
  S.D=names.filter(n=>!n.endsWith('.md')).map(n=>{const mm=D._m?.get(n)||{};return{name:n,ids:V[n]||[],title:'',tr:has.has(n+'.md'),who:mm.who||'',fecha:mm.fecha||''}});
  titulos(D);   /* los títulos están dentro de cada transcripción: se leen después, sin hacer esperar a la página */
  trCaducados();
  await Promise.all(hn.map(async f=>{try{S.hist[f.replace(/\.json$/,'')]=JSON.parse(await(await readFile(H,f)).text()).map(h=>({...h,fecha:gf(h.fecha)}))}catch{}}));
  S.propSeen=new Set(prop.map(pk));S.prop=prop.filter(p=>!yaTiene(p));[S.rech,S.rv,S.chk,S.ind,S.fte,S.busq,S.dupd,S.acep]=await Promise.all([readJson('rechazadas.json',[]),readJson('revisado.json',{nodup:[],ok:[]}),readJson('comprobacion.json',[]),readJson('indicios.json',[]),readJson('fuentes.json',[]),readJson('busquedas.json',[]),readJson('duplicados.json',[]),readJson('aceptadas.json',[])]);S.scanT=Date.now();
}
async function titulos(D){const L=S.D.filter(d=>d.tr),dir=S.dir;let i=0;
  await Promise.all(Array.from({length:6},async()=>{while(i<L.length){const d=L[i++];try{const t=(await(await readFile(D,d.name+'.md')).text()).match(/^# (.+)/);if(t)d.title=t[1]}catch{}}}));
  if(S.dir===dir)(S.view==='arbol'||S.view==='lugares')?renderPanel():render()}   /* al llegar los títulos se repinta lo que ya se mostró con el nombre del archivo (propuestas, indicios, ficha…) */
async function loadFolder(h){
  S.dir=h;S.demo=false;S.sample=false;
  S.diag='';S.vacia=false;let f=null;
  S.recs=[];S.indi={};S.fam={};
  const L=list(h),sc=scan(L);L.catch(()=>{});   /* el resto de la carpeta se lee a la vez que el árbol; list(h) deja los nombres en caché */
  sc.catch(()=>{});
  try{await L;mk('lista');f=await(await h.getFileHandle('arbol.ged')).getFile()}catch(e){if(e.name!=='NotFoundError')S.diag='Error de Drive: '+e.message;else if(h instanceof DDir)try{S.vacia=!(await h.kids()).length}catch{}}
  if(f){
    const buf=await f.arrayBuffer();
    if(!await exists(h,'copia-original.ged'))await writeFile(h,'copia-original.ged',buf);
    mk('ged');setTree(parseGed(decode(buf)));
  }
  await sc;mk('resto');S.prop=S.prop.filter(p=>!yaTiene(p));start();mk('pintado');
  if(/diag/.test(location.search))toast(Object.entries(TMP).map(([k,v])=>k+' '+(v/1000).toFixed(1)+'s').join(' · '));
}
function setTree(recs){
  S.recs=recs;index();dedupePtrs();
  const ids=Object.keys(S.indi);
  S.root=ids.find(i=>get(S.indi[i],'_RAIZ'))||ids[0]||null;
  S.path=S.root?[S.root]:[];S.pi=0;S.sel=null;S.vz=null;
}
function chain(from,to){const prev={[from]:null},q=[from];while(q.length){const x=q.shift();if(x===to)break;for(const p of parents(x))if(p&&!(p in prev)){prev[p]=x;q.push(p)}}
  if(!(to in prev))return[to];const o=[];for(let x=to;x!==from;x=prev[x])o.unshift(x);return o}
function setRoot(id){if(id===S.root)return;S.path=S.path.slice(0,S.pi+1);S.path.push(...chain(S.root,id));S.pi=S.path.length-1;S.root=id;S.vz=null}
function goTo(k){if(k<0||k>=S.path.length)return;S.pi=k;S.root=S.path[k];S.vz=null;S.sel=null}
function showPerson(id){const g=genMap();if(!g[id]||g[id]>S.gens)setRoot(id);S.sel=id;S.tab='hist';S.view='arbol'}
const clabel=id=>{const l=sibs(id);return l.length>3?`${split(id)[0]} y ${l.length-1} hnos.`:l.map(x=>split(x)[0]).join(' y ')};

/* ---------- rama paterna / materna ---------- */
let RM=null;
function ramas(){if(RM)return RM;
  const r0=Object.keys(S.indi).find(i=>get(S.indi[i],'_RAIZ'))||S.path?.[0],[f,m]=r0?parents(r0):['',''];
  const anc=(x,s)=>{if(x&&!s.has(x)){s.add(x);parents(x).forEach(p=>anc(p,s))}return s};
  const down=s=>{const q=[...s];while(q.length)for(const c of children(q.pop()))if(!s.has(c)){s.add(c);q.push(c)}return s};
  const P=down(anc(f,new Set)),M=down(anc(m,new Set));/* antepasados de cada progenitor y todos sus descendientes; lo común (la raíz y sus hermanos) no es de ninguna */
  return RM={pat:new Set([...P].filter(x=>!M.has(x))),mat:new Set([...M].filter(x=>!P.has(x)))}}
/* buscador en una página que no es el árbol: filtra la lista por persona (S.bq); en el árbol sirve para ir a una persona */
const enBusq=ids=>{const q=(S.bq||'').trim();if(q.length<2)return true;const P=new Set(findPeople(q,300));return(ids||[]).some(i=>P.has(i))};
const enRama=ids=>!S.rama||(ids||[]).some(i=>ramas()[S.rama].has(i));
/* ---------- transcribir con la IA de cada uno: se descarga el documento para adjuntarlo y se copia el texto; luego se pega la transcripción ---------- */
/* limpieza de enlaces públicos temporales de una versión anterior (se pueden quitar estas dos líneas en unos días) */
async function trCaducados(){if(!S.dir||S.sample)return;try{const L=await readJson('enlaces.json',[]);if(!L.length)return;for(const x of L)try{const P=(await(await g(`${API}/${x.id}/permissions?fields=permissions(id,type)`)).json()).permissions||[];for(const p of P)if(p.type==='anyone')await g(`${API}/${x.id}/permissions/${p.id}`,{method:'DELETE'})}catch{}await writeFile(S.dir,'enlaces.json','[]')}catch{}}
/* ---------- abanico ---------- */
const P=(r,a)=>[(r*Math.sin(a*Math.PI/180)).toFixed(1),(-r*Math.cos(a*Math.PI/180)).toFixed(1)];
const sector=(r1,r2,a1,a2)=>`M${P(r2,a1)}A${r2} ${r2} 0 0 1 ${P(r2,a2)}L${P(r1,a2)}A${r1} ${r1} 0 0 0 ${P(r1,a1)}Z`;
const QC=['var(--q1)','var(--q2)','var(--q3)','var(--q4)'],SPAN=270,R0=58,RW=92;let RWm=RW;
function fanSvg(){
  const N=S.gens,DU=dudosas();let out='',txt='',bad='',gmax=2;const pts=[];
  /* 1) grosor de cada anillo: lo que pide el nombre más largo de esa generación (percentil 75), entre 84 y 128, sin saltos bruscos entre generaciones vecinas */
  const porG=[];{const rec=(id,g)=>{if(!id||g>N)return;(porG[g]=porG[g]||[]).push(id);parents(id).forEach(p=>rec(p,g+1))};parents(S.root).forEach(p=>rec(p,2))}
  const W=[0,0];for(let g=2;g<=N;g++){
    const L=(porG[g]||[]).map(id=>{const t=nm(id),w=t.split(' ').map(x=>x.length);return Math.max(...w,Math.ceil(t.length/2))}).sort((a,b)=>a-b),l=L.length?L[Math.min(L.length-1,Math.floor(L.length*.75))]:0;
    let w=Math.max(84,Math.min(128,14+6.7*l))+((porG[g]||[]).length>12?8:0);if(g>2)w=Math.max(W[g-1]-12,Math.min(W[g-1]+12,w));W[g]=w}
  const rA=[0,0,R0];for(let g=2;g<=N;g++)rA[g+1]=rA[g]+W[g];   /* rA[g]=radio interior de la generación g */
  RWm=N>1?(rA[N+1]-R0)/(N-1):RW;
  /* 2) reparto angular: cada persona ocupa lo que suman sus antepasados (en grados); una persona sin padres necesita al menos lo que mide su casilla (~26 px) */
  const memo=new Map(),peso=(id,g)=>{if(!id||g>N)return 0;const k=id+'@'+g;if(memo.has(k))return memo.get(k);
    const mn=Math.min(40,26/(rA[g]+W[g]/2)*180/Math.PI),sp=g<N?parents(id).reduce((a,p)=>a+peso(p,g+1),0):0,v=Math.max(mn,sp);memo.set(k,v);return v};
  /* el color es el del abuelo del que se desciende: cada línea conserva su color aunque cambie el reparto de ángulos */
  const walk=(id,g,a1,a2,qi)=>{
    if(!id||g>N)return;
    gmax=Math.max(gmax,g);
    const am=(a1+a2)/2;
    const r1=rA[g],r2=rA[g]+W[g],rm=(r1+r2)/2,aw=(a2-a1)*Math.PI/180*rm,RWg=W[g];
    const col=g===2?'var(--fan-mid)':QC[Math.min(3,qi)];
    {const y=+(get(S.indi[id],'BIRT.DATE')||'').match(/\d{4}/)?.[0];if(y)pts.push([rm,y])}
    const off=S.rama&&ramas()[S.rama==='pat'?'mat':'pat'].has(id);out+=`<g class="sec ${id===S.sel?'sel':''}${off?' off':''}" data-id="${id}" style="--g:${g}"><title>${esc(nm(id))} ${life(id)} · ${NIVEL[nivel(id)]}</title><path d="${sector(r1,r2,a1,a2)}" fill="var(--fan-empty)" stroke="none"/><path d="${sector(r1,r2,a1,a2)}" fill="${DU.has(id)?'var(--fan-tent)':col}" fill-opacity="${DU.has(id)?.85:S.pruebas&&nivel(id)<2?.18:Math.max(.45,.95-.08*g)}"${DU.has(id)?' stroke="var(--warn)" stroke-width="2.5" stroke-dasharray="7 4"':S.pruebas&&nivel(id)<2?' stroke="var(--warn)" stroke-dasharray="3 3" stroke-width="1"':''}/></g>`;
    /* el texto va aparte y encaja en la casilla: se prueba con 3 líneas, 2 líneas o 1 */
    const[gv,sv]=split(id),ws=gv.split(' ').filter(Boolean),sw=sv.split(' ').filter(Boolean);
    /* nombre en el menor número de líneas posible: se prueban todos los cortes de las palabras en 1, 2, 3… líneas y se elige el de letra más grande (la que cabe a lo largo del anillo y a lo ancho del sector) */
    const corta=(w,n)=>{let b=null;const go=(a,k,cur,mx)=>{if(k===1){const l=w.slice(a).join(' '),M=Math.max(mx,l.length);if(!b||M<b[0])b=[M,[...cur,l]];return}for(let z=a+1;z<=w.length-k+1;z++){const l=w.slice(a,z).join(' ');go(z,k-1,[...cur,l],Math.max(mx,l.length))}};go(0,n,[],0);return b};
    const mejor=w=>{let b=null;for(let n=1;n<=Math.min(w.length,6);n++){const[mx,L]=corta(w,n),fs=Math.min(13,(RWg-14)/(.56*mx),aw/(n*1.25));if(!b||fs>b[1]+.05)b=[L,fs]}return b};
    const tx=(ls,fs,c)=>{const rot=am-90+(am<0?180:0);return`<text class="${c}" transform="translate(${P(rm,am)}) rotate(${rot})" text-anchor="middle" data-fs="${fs.toFixed(1)}" font-size="${fs.toFixed(1)}"${off?' opacity=".2"':''}${c==='det'?' style="display:none"':''}>${ls.map((s,i)=>`<tspan x="0" dy="${i?'1.2em':(.35-(ls.length-1)*.6).toFixed(2)+'em'}">${esc(s)}</tspan>`).join('')}</text>`};
    const ch=mejor([...ws,sw[0]].filter(Boolean)),fu=mejor([...ws,...sw]),dist=sw.length>1;
    /* a zoom normal: nombre y primer apellido si la letra sale a 6,5 o más; al acercar: nombre completo (también el único texto de los sectores más finos) */
    const bas=ch&&ch[1]>=6.5?ch:null,det=fu&&fu[1]>=.9&&(dist||!bas)?fu:null;
    if(bas||det)txt+=`<g data-t="${id}">`+(bas?tx(bas[0],bas[1],'bas'):'<text class="bas" data-fs="0" style="display:none"></text>')+(det?tx(det[0],det[1],'det'):'')+'</g>';
    const nb=sibsAll(id).length,nbt=sibsAll(id).filter(tentP).length;
    /* el círculo de hermanos va sobre la línea que separa a los dos padres (si se dibujan los dos); si no, en el centro del sector */
    const[pf,pm]=g<N?parents(id):[],wpf=pf&&pm?Math.sqrt(peso(pf,g+1)):0,wpm=pf&&pm?Math.sqrt(peso(pm,g+1)):0,ab=wpf&&wpm?a1+(a2-a1)*wpf/(wpf+wpm):am;
    if(nb&&Math.max(aw,(r2-r1))>=18&&aw>=18){const[bx,by]=P(r2-1,ab);bad+=`<g class="bad" data-act="sibs" data-id2="${id}"><title>${nb} hermano${nb>1?'s':''}${nbt?` (${nbt} sin confirmar *)`:''}: pulsa para verlos</title><circle cx="${bx}" cy="${by}" r="9"${nbt?' style="stroke:var(--warn);stroke-width:2.5"':''}/><text x="${bx}" y="${by}">+${nb}</text></g>`}
    const[f,m]=parents(id);if(g<N)reparte(f,m,g+1,a1,a2,0,qi);
  };
  /* reparte [a1,a2] entre padre y madre según su peso; en la raíz deja un hueco claro entre las dos ramas principales */
  const reparte=(f,m,g,a1,a2,hueco,qi)=>{const fq=g===2?0:g===3?qi*2:qi,mq=g===2?1:g===3?qi*2+1:qi;const wf=Math.sqrt(peso(f,g)),wm=Math.sqrt(peso(m,g));   /* raíz cuadrada: más familiares, más sitio, pero sin que una rama grande se coma el abanico */if(!wf||!wm)return void(wf?walk(f,g,a1,a2,fq):walk(m,g,a1,a2,mq));
    const af=(a2-a1-hueco)*wf/(wf+wm);walk(f,g,a1,a1+af,fq);walk(m,g,a1+af+hueco,a2,mq)};
  {const[a,b]=parents(S.root);if(famc(S.root))reparte(a,b,2,-SPAN/2,SPAN/2,0)}
  const R=rA[N+1],c0=sibs(S.root),n0=c0.length,cols=n0>3?Math.ceil(n0/2):n0,rows=n0>3?2:1,rr=Math.min(28,(n0>3?46:R0-6)/cols);
  const centro=c0.map((id,i)=>{
    const r=Math.floor(i/cols),c=i%cols,inRow=Math.min(cols,n0-r*cols),x=(c-(inRow-1)/2)*2*rr,y=rows===1?0:(r-.5)*2*rr;
    return `<g class="sec ${id===S.sel?'sel':''}" data-id="${id}"><title>${esc(nm(id))}</title><circle cx="${x}" cy="${y}" r="${rr-1}" fill="${id===S.root?'var(--surface)':'var(--fan-hole)'}" stroke="var(--line-4)" stroke-width="1.5" style="cursor:pointer"/><text x="${x}" y="${y+(rr>20?6:4)}" text-anchor="middle" font-size="${rr>20?18:rr>12?12:9}" style="font-family:var(--serif);fill:var(--fan-text);pointer-events:none">${esc(ini(id))}</text></g>`}).join('');
  /* nombre bajo el centro: en dos líneas si hay varios hermanos, y con un borde claro para que se lea aunque toque el abanico */
  const lin=n0>3?[`${split(S.root)[0]} y ${n0-1} hermanos`]:[c0.map(i=>split(i)[0]).join(' y '),split(c0[0])[1]].filter(Boolean),
    etiqueta=lin.map((t,k)=>`<tspan x="0" dy="${k?16:0}">${esc(t)}</tspan>`).join('');
  const[eraR,era]=S.era?eraSvg(pts,rA[gmax+1]):['',''];
  const divisor='';
  return{html:eraR+centro+`<text text-anchor="middle" y="${R0+18}" font-size="13" style="fill:var(--fan-text-2);pointer-events:none;paint-order:stroke;stroke:var(--fan-empty);stroke-width:5px;stroke-linejoin:round">${etiqueta}</text>`+out+divisor+`<g class="lab">${txt}</g>${era}<g>${bad}</g>`,R};
}
/* Escala de años: marcas cada 50 años (…1900, 1950, 2000…) sobre los anillos, según el año de nacimiento de las personas que se ven.
   Cada anillo es una generación, no un año fijo: la posición de cada marca sale de una recta (mínimos cuadrados) año~radio con vuestras fechas. Se dibuja dentro del abanico, así que escala con el zoom. */
function eraSvg(pts,R){  /* devuelve [círculos completos (van debajo del árbol), años (van encima)] */  /* R = borde exterior de la última fila dibujada (con o sin fechas) */
  if(!pts.length)return ['',''];
  const ys=pts.map(p=>p[1]),lo=Math.min(...ys),hi=Math.max(...ys),n=pts.length,mr=pts.reduce((s,p)=>s+p[0],0)/n,my=ys.reduce((s,y)=>s+y,0)/n;
  let sl=pts.reduce((s,p)=>s+(p[0]-mr)*(p[1]-my),0)/(pts.reduce((s,p)=>s+(p[0]-mr)**2,0)||1);  /* años por unidad de radio (negativo: más lejos = más antiguo) */
  sl=Math.max(-45/RWm,Math.min(-15/RWm,sl>=0||!isFinite(sl)?-30/RWm:sl));
  const rad=y=>mr+(y-my)/sl,out=[],rings=[];
  const yOut=my+(R-mr)*sl;  /* año estimado en el borde exterior: las filas sin fechas también cuentan */
  for(let y=Math.floor(Math.min(lo,yOut)/50)*50;y<=Math.ceil(hi/50)*50;y+=50){
    const r=rad(y);if(r<R0-RWm*.4||r>R+RWm*.3)continue;
    const a=SPAN/2,[x1,y1]=P(r,-a),[x2,y2]=P(r,a),[lx,ly]=P(r,a+7),[mx,my2]=P(r,-a-7);
    const lab=(x,yy,anc)=>`<text x="${x}" y="${(+yy+4).toFixed(1)}" text-anchor="${anc}" font-size="12" style="fill:var(--fan-ring);paint-order:stroke;stroke:var(--fan-empty);stroke-width:4px;stroke-linejoin:round">${y}</text>`;
    out.push(`<g style="pointer-events:none"><title>Hacia ${y}: año aproximado de nacimiento en este anillo</title>${lab(lx,ly,'start')}${lab(mx,my2,'end')}</g>`);rings.push(`<circle r="${r.toFixed(1)}" fill="none" stroke="var(--fan-ring)" stroke-opacity=".2" stroke-width="1" stroke-dasharray="2 5" style="pointer-events:none"/>`);
  }
  return [`<g class="era">${rings.join('')}</g>`,`<g class="era">${out.join('')}</g>`];
}
/* Árbol clásico: la persona abajo y los antepasados hacia arriba, cada pareja unida a su hijo por un codo. Mismas personas, colores y clics que el abanico */
function clasicoSvg(){
  const N=S.gens,DU=dudosas(),BW=132,BH=54,GX=14,GY=44;let x0=0,cajas='',lineas='',bad='',xl=1e9,xr=-1e9,gmax=1;const pts=[];
  const fs=(t,mx,w)=>Math.max(6,Math.min(mx,(BW-16)/(w*(t.length||1)))).toFixed(1);   /* la letra se achica hasta que el texto cabe en la casilla */
  const walk=(id,g,lado)=>{
    const ps=g<N?parents(id).filter(Boolean):[],xs=ps.map(p=>walk(p,g+1,lado||(p===parents(id)[0]?'pat':'mat')));
    const x=xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:(x0+=BW+GX)-BW/2-GX;
    gmax=Math.max(gmax,g);xl=Math.min(xl,x);xr=Math.max(xr,x);{const yr=+(get(S.indi[id],'BIRT.DATE')||'').match(/\d{4}/)?.[0];if(yr)pts.push([g,yr])}
    const y=-(g-1)*(BH+GY),[gv,sv]=split(id),off=S.rama&&lado&&lado!==S.rama&&g>1,tent=DU.has(id);
    xs.forEach(px=>{const my=y-BH-GY/2;lineas+=`<path d="M${x} ${y-BH}V${my}H${px}V${y-BH-GY}" fill="none" stroke="var(--line-5)" stroke-width="1.5"/>`});
    const c=g===1?'var(--ink-3)':lado==='pat'?'var(--paterna)':'var(--materna)';
    const caja=(id,x,c,tent,off)=>{const y=-(g-1)*(BH+GY),[gv,sv]=split(id);cajas+=`<g class="sec ${id===S.sel?'sel':''}${off?' off':''}" data-id="${id}" style="--g:${g}"><title>${esc(nm(id))} ${life(id)} · ${NIVEL[nivel(id)]}</title><rect x="${x-BW/2}" y="${y-BH}" width="${BW}" height="${BH}" rx="6" fill="${tent?'var(--fan-tent)':'var(--surface)'}" stroke="${tent?'var(--warn)':'var(--line-4)'}" stroke-width="${tent?2.5:1}"${tent?' stroke-dasharray="7 4"':''}/><rect x="${x-BW/2}" y="${y-BH}" width="5" height="${BH}" rx="2" fill="${c}"/><text x="${x+2}" y="${y-BH+19}" text-anchor="middle" font-size="${fs(gv,12.5,.62)}" font-weight="600">${esc(gv)}</text><text x="${x+2}" y="${y-BH+33}" text-anchor="middle" font-size="${fs(sv,12,.56)}">${esc(sv)}</text><text class="y" x="${x+2}" y="${y-BH+47}" text-anchor="middle" font-size="10.5">${life(id)}</text></g>`};
    caja(id,x,c,tent,off);
    if(g===1)sibsAll(id).forEach((b,k)=>{const xb=x+(k+1)*(BW+GX);xr=Math.max(xr,xb);if(xs.length)lineas+=`<path d="M${xb} ${y-BH}V${y-BH-GY/2}H${x}" fill="none" stroke="var(--line-5)" stroke-width="1.5"/>`;caja(b,xb,'var(--ink-3)',tentP(b),false)});   /* los hermanos de la raíz salen en su misma fila, colgando del mismo enlace */
    const nb=g===1?0:sibsAll(id).length,nbt=sibsAll(id).filter(tentP).length;
    if(nb)bad+=`<g class="bad" data-act="sibs" data-id2="${id}"><title>${nb} hermano${nb>1?'s':''}${nbt?` (${nbt} sin confirmar *)`:''}: pulsa para verlos</title><circle cx="${x+BW/2}" cy="${y-BH}" r="9"${nbt?' style="stroke:var(--warn);stroke-width:2.5"':''}/><text x="${x+BW/2}" y="${y-BH}">+${nb}</text></g>`;
    return x};
  walk(S.root,1,'');
  /* escala de años: líneas horizontales; cada fila es una generación y su año sale de una recta (mínimos cuadrados) año~generación con vuestras fechas */
  let era='';
  if(S.era&&pts.length){
    const n=pts.length,mg=pts.reduce((a,p)=>a+p[0],0)/n,my=pts.reduce((a,p)=>a+p[1],0)/n;
    let sl=pts.reduce((a,p)=>a+(p[0]-mg)*(p[1]-my),0)/(pts.reduce((a,p)=>a+(p[0]-mg)**2,0)||1);
    sl=Math.max(-45,Math.min(-15,sl>=0||!isFinite(sl)?-30:sl));
    const L=xl-BW/2-26,Rt=xr+BW/2+26,ls=[],lo=my+(gmax+.4-mg)*sl,hi=my+(.6-mg)*sl;
    for(let a=Math.ceil(lo/50)*50;a<=hi;a+=50){
      const g=mg+(a-my)/sl,yy=(-(g-1)*(BH+GY)-BH/2).toFixed(1),t=(x,anc)=>`<text x="${x}" y="${(+yy+4).toFixed(1)}" text-anchor="${anc}" font-size="12" style="fill:var(--fan-ring);paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">${a}</text>`;
      ls.push(`<g style="pointer-events:none"><title>Hacia ${a}: año aproximado de nacimiento en esta fila</title><line x1="${L}" x2="${Rt}" y1="${yy}" y2="${yy}" stroke="var(--fan-ring)" stroke-opacity=".4" stroke-dasharray="2 5"/>${t(L-6,'end')}${t(Rt+6,'start')}</g>`)}
    era=`<g class="era">${ls.join('')}</g>`}
  return{html:`${era}<g>${lineas}</g>${cajas}<g>${bad}</g>`,R:Math.max(x0,(N-1)*(BH+GY))/2+BW}
}
/* generaciones que llegan hasta el antepasado más lejano del árbol, también las sin confirmar (sin tope: el selector llega hasta la generación más lejana) */
function profMax(raiz){const m=new Map();const f=(i,v)=>{if(!i||v.has(i))return 0;if(m.has(i))return m.get(i);v.add(i);const r=1+Math.max(0,...parents(i).map(p=>f(p,v)));v.delete(i);m.set(i,r);return r};return f(raiz,new Set())}
function vArbol(){
  const pm=Math.max(2,profMax(S.root));if(!S.gensManual)S.gens=pm;
  const{html,R}=(S.clasico?clasicoSvg:fanSvg)(),st=$('#stage');
  st.innerHTML=`<svg id="svg"><g id="gz">${html}</g></svg>`;
  $('#gens').innerHTML=Array.from({length:Math.max(pm,S.gens)-1},(_,k)=>k+2).map(n=>`<option value="${n}" ${n==S.gens?'selected':''}>${n} generaciones</option>`).join('');
  const sig=(S.clasico?'c':'a')+R+'/'+S.root;
  if(!S.vz||S.vz.sig!==sig){const W=st.clientWidth,H=$('#svg').clientHeight||st.clientHeight;let k=Math.min(W/(2*R)*.95,H/(1.5*R)*.88),x=W/2,y=H/2+.25*R*k;
    let bb=null,bs=null;
    try{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;st.querySelectorAll(S.clasico?'#gz .sec,#gz .era':'#gz .sec').forEach(g=>{const b=g.getBBox();x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.width);y1=Math.max(y1,b.y+b.height)});
      {let a0=1e9,b0=1e9,a1=-1e9,b1=-1e9;st.querySelectorAll('#gz .sec').forEach(g=>{const b=g.getBBox();a0=Math.min(a0,b.x);b0=Math.min(b0,b.y);a1=Math.max(a1,b.x+b.width);b1=Math.max(b1,b.y+b.height)});bs=[a0,b0,a1-a0,b1-b0]}
      const mt=84,mb=104,mx=24,w=x1-x0,h=y1-y0;if(w>0&&h>0&&W>0&&H>0){bb=[x0,y0,w,h];k=Math.min((W-2*mx)/w,(H-mt-mb)/h,4);x=W/2-(x0+w/2)*k;y=mt+(H-mt-mb)/2-(y0+h/2)*k}}catch{}
    S.vz={k,x,y,R,sig,bb,bs,k0:k}}
  if(S.revelado!==sig){S.revelado=sig;$('#svg').classList.add('revela')}   /* el abanico se abre una vez por árbol, no en cada clic */
  $('#vista').textContent=S.clasico?'Abanico':'Clásico';
  applyZ();
}
/* mini-plano: el árbol entero pequeño y un marco con lo que se ve ahora; solo sale si has ampliado */
function miniplano(){const z=S.vz,st=$('#stage');let m=$('#mm');
  if(!z||!z.bb||!st||z.R==='map'||z.k<z.k0*1.25){if(m)m.remove();return}
  const[x0,y0,w,h]=z.bb,W=st.clientWidth,H=st.clientHeight,p=Math.max(w,h)*.04,vb=`${x0-p} ${y0-p} ${w+2*p} ${h+2*p}`;
  if(!m){m=document.createElement('div');m.id='mm';m.innerHTML=`<svg viewBox="${vb}"><g>${$('#gz').innerHTML}</g><rect/></svg>`;st.appendChild(m);m.firstChild.setAttribute('viewBox',vb)}
  m.querySelector('svg>rect').setAttribute('x',-z.x/z.k);m.querySelector('svg>rect').setAttribute('y',-z.y/z.k);m.querySelector('svg>rect').setAttribute('width',W/z.k);m.querySelector('svg>rect').setAttribute('height',H/z.k)}
function applyZ(){const g=$('#gz');if(!g)return;g.setAttribute('transform',`translate(${S.vz.x} ${S.vz.y}) scale(${S.vz.k})`);$('#zp').textContent=Math.round(S.vz.k*100)+'%';miniplano();document.querySelectorAll('.mk').forEach(m=>m.setAttribute('transform',`translate(${m.dataset.x} ${m.dataset.y}) scale(${1/S.vz.k})`));document.querySelectorAll('#gz text.bas').forEach(t=>{const d=t.nextElementSibling,dd=!!d&&d.classList.contains('det')&&d.dataset.fs*S.vz.k>=(+d.dataset.fs<4?6:8);if(d&&d.classList.contains('det'))d.style.display=dd?'':'none';t.style.display=dd||t.dataset.fs*S.vz.k<6?'none':''})}
addEventListener('resize',()=>{if(S.view==='arbol'&&S.vz){S.vz=null;vArbol()}});
function clampZ(){const z=S.vz,st=$('#stage');if(z.R==='map'||!st)return;const W=st.clientWidth,H=st.clientHeight;/* el centro puede salirse de la pantalla tanto como el radio del dibujo, para poder acercarse a cualquier esquina; siempre queda a la vista un trozo */if(z.bs){const[bx,by,bw,bh]=z.bs;/* se puede arrastrar hasta cualquier borde del dibujo (en el clásico no está centrado en el origen) y siempre queda un trozo a la vista */z.x=Math.max(80-(bx+bw)*z.k,Math.min(W-80-bx*z.k,z.x));z.y=Math.max(80-(by+bh)*z.k,Math.min(H-80-by*z.k,z.y));return}const r=Math.max(0,(+z.R||0)*z.k-80);z.x=Math.max(-r,Math.min(W+r,z.x));z.y=Math.max(-r,Math.min(H+r,z.y))}
function zoomAt(f,cx,cy){const z=S.vz,k=Math.max(.15,Math.min(8,z.k*f));z.x=cx-(cx-z.x)*k/z.k;z.y=cy-(cy-z.y)*k/z.k;z.k=k;clampZ();applyZ()}
const stg=$('#stage');addEventListener('dragstart',e=>{if(e.target.closest?.('#vm,#stage'))e.preventDefault()});
const zv=()=>S.view==='arbol'||(S.view==='lugares'&&!S.lmap);
/* trackpad (dos dedos, deltas pequeños o con deltaX) = mover; pellizco (ctrl) o rueda de ratón = zoom */
const tpad=e=>!e.ctrlKey&&e.deltaMode===0&&(e.deltaX!==0||!Number.isInteger(e.deltaY)||Math.abs(e.deltaY)<40);
stg.addEventListener('wheel',e=>{if(!zv()||e.target.closest('#plist,#panel'))return;e.preventDefault();if(tpad(e)){S.vz.x-=e.deltaX;S.vz.y-=e.deltaY;clampZ();applyZ()}else zoomAt(e.deltaY<0?1.12:1/1.12,e.clientX,e.clientY)},{passive:false});
let drag=null;const ptrs=new Map();let pinch=0;
stg.addEventListener('pointerdown',e=>{if(!zv()||e.target.closest('#plist,#panel'))return;if(e.isPrimary)ptrs.clear();ptrs.set(e.pointerId,[e.clientX,e.clientY]);drag={x:e.clientX,y:e.clientY,moved:false};if(ptrs.size===2){pinch=0;drag.moved=true}});
addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'&&!(e.buttons&1)&&ptrs.size){ptrs.clear();drag=null;pinch=0}
  if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptrs.size===2){const[a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d;return}
  if(!drag||!(e.buttons&1))return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<5)return;drag.moved=true;S.vz.x+=dx;S.vz.y+=dy;clampZ();drag.x=e.clientX;drag.y=e.clientY;applyZ();
});
const pend=e=>{ptrs.delete(e.pointerId);pinch=0;if(ptrs.size){const[p]=[...ptrs.values()];drag={x:p[0],y:p[1],moved:true}}else{S.dragged=!!drag?.moved;drag=null;setTimeout(()=>S.dragged=false,0)}};
addEventListener('pointerup',pend);addEventListener('pointercancel',pend);


/* Linaje al pasar el ratón: se atenúa todo salvo la persona y sus antepasados (solo con ratón, no al tocar) */
{let hid=null,marcados=[];const limpia=()=>{marcados.forEach(e=>e.classList.remove('lin-on','lin-d'));marcados=[];$('#svg')?.classList.remove('lin');hid=null};
 const ancest=id=>{const r=[];const f=(i,d)=>{if(!i||d>S.gens)return;r.push(i);parents(i).forEach(p=>f(p,d+1))};f(id,1);return r};
 /* descendientes: las personas del camino entre la raíz y la que se señala */
 const camino=id=>{const on=new Set(),memo=new Map();const has=(n,d)=>{if(!n||d>S.gens)return false;if(n===id)return true;if(memo.has(n))return memo.get(n);let r=false;parents(n).forEach(p=>{if(has(p,d+1))r=true});if(r)on.add(n);memo.set(n,r);return r};has(S.root,1);return[...on]};
 matchMedia('(hover:hover)').matches&&document.addEventListener('mouseover',e=>{
  const g=e.target.closest?.('#svg .sec[data-id]'),svg=$('#svg');
  if(!g||!svg)return hid&&limpia();
  const id=g.dataset.id;if(id===hid)return;limpia();hid=id;
  ancest(id).forEach(i=>svg.querySelectorAll(`[data-id="${i}"],[data-t="${i}"]`).forEach(x=>{x.classList.add('lin-on');marcados.push(x)}));
  camino(id).forEach(i=>svg.querySelectorAll(`[data-id="${i}"],[data-t="${i}"]`).forEach(x=>{if(!x.classList.contains('lin-on')){x.classList.add('lin-on','lin-d');marcados.push(x)}}));
  svg.classList.add('lin')});
 document.addEventListener('mouseout',e=>{if(hid&&!e.relatedTarget?.closest?.('#svg .sec'))limpia()})}


/* Imprimir / guardar en PDF (A4 apaisado): se dibuja otra vez lo que se ve y se reparte en hojas. Si cabe legible en una, una; si no, una vista general con las hojas numeradas y después cada trozo a tamaño legible.
   El diálogo de impresión del navegador ofrece «Guardar como PDF». */
function imprime(){
  const{html}=(S.clasico?clasicoSvg:fanSvg)(),PX=96/25.4,W=277,H=180;   /* mm útiles de una hoja (sin la cabecera) */
  const tmp=document.createElement('div');tmp.innerHTML=`<svg style="position:absolute;visibility:hidden"><g>${html}</g></svg>`;document.body.append(tmp);
  const cj=[...tmp.querySelectorAll('.sec')].map(g=>g.getBBox());tmp.remove();   /* el encuadre sale de las personas, no de los círculos de la escala */
  const bb={x:Math.min(...cj.map(b=>b.x)),y:Math.min(...cj.map(b=>b.y))};bb.width=Math.max(...cj.map(b=>b.x+b.width))-bb.x;bb.height=Math.max(...cj.map(b=>b.y+b.height))-bb.y;
  const m=24,bx=bb.x-m,by=bb.y-m,bw=bb.width+2*m,bh=bb.height+2*m,sFit=Math.min(W/bw,H/bh),KT=S.clasico?1:1.4,LEG=KT/PX;   /* LEG: tamaño legible (mm por unidad) */
  /* a esa escala, la letra que se ve en pantalla a «k» píxeles por unidad: se muestra el texto que cabe, igual que al hacer zoom */
  const vis=(svg,k)=>svg.querySelectorAll('text.bas').forEach(t=>{const d=t.nextElementSibling,dd=!!d&&d.classList.contains('det')&&d.dataset.fs*k>=(+d.dataset.fs<4?6:8);if(d&&d.classList.contains('det'))d.style.display=dd?'':'none';t.style.display=dd||t.dataset.fs*k<6?'none':''});
  const titulo=`${S.clasico?'Árbol':'Abanico'} de los ${split(S.root)[1]||nm(S.root)} · ${S.gens} generaciones`;   /* por apellidos: así no se deja fuera a ningún hermano */
  const pag=(vb,k,n,tot,extra)=>{const d=document.createElement('section');d.className='pag';d.innerHTML=`<header><b>${esc(titulo)}</b><span>${tot>1?`Hoja ${n} de ${tot}`:''}</span></header><svg viewBox="${vb.join(' ')}" preserveAspectRatio="xMidYMid meet"><g>${html}${extra||''}</g></svg>`;vis(d.querySelector('svg'),k);return d};
  const hojas=[];
  /* una sola hoja si a ese tamaño cada persona conserva su nombre legible (letra de 8 px o más); si no, vista general + trozos */
  const una=pag([bx,by,bw,bh],sFit*PX*.75,1,1);
  const letra=Math.min(...[...una.querySelectorAll('.sec text')].map(t=>+t.getAttribute('font-size')||99))*sFit*PX;   /* letra más pequeña, en píxeles */
  if(S.clasico?letra>=7.5:[...una.querySelectorAll('g[data-t]')].every(g=>[...g.querySelectorAll('text')].some(t=>t.style.display!=='none')))hojas.push(una);
  else{
    const wu=W/LEG,hu=H/LEG,ov=30,cols=Math.max(1,Math.ceil((bw-ov)/(wu-ov))),rows=Math.max(1,Math.ceil((bh-ov)/(hu-ov))),fs=bw/38;
    const hay=(x,y)=>cj.some(b=>b.x<x+wu&&b.x+b.width>x&&b.y<y+hu&&b.y+b.height>y),T=[];let marco='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=bx+c*(wu-ov),y=by+r*(hu-ov);if(!hay(x,y))continue;T.push([x,y]);marco+=`<rect x="${x}" y="${y}" width="${wu}" height="${hu}" fill="none" stroke="var(--warn)" stroke-width="${fs/12}" stroke-dasharray="${fs/3} ${fs/4}"/><text x="${x+fs/2}" y="${y+fs*1.4}" font-size="${fs}" style="fill:var(--warn);font-family:var(--sans);font-weight:700">${T.length+1}</text>`}
    const tot=T.length+1,gw=Math.max(bw,(cols-1)*(wu-ov)+wu)+fs/2,gh=Math.max(bh,(rows-1)*(hu-ov)+hu)+fs/2;   /* la vista general incluye todas las hojas enteras, también las que sobresalen del dibujo */
    hojas.push(pag([bx-fs/4,by-fs/4,gw,gh],Math.min(W/gw,H/gh)*PX,1,tot,marco));
    T.forEach(([x,y],i)=>hojas.push(pag([x,y,wu,hu],KT,i+2,tot)))}
  const cont=document.createElement('div');cont.id='imprime';hojas.forEach(h=>cont.append(h));document.body.append(cont);
  const fin=()=>{cont.remove();removeEventListener('afterprint',fin)};addEventListener('afterprint',fin);
  toast(hojas.length>1?`${hojas.length} hojas A4. Elige «Guardar como PDF» en el destino de la impresión.`:'1 hoja A4. Elige «Guardar como PDF» en el destino de la impresión.');
  setTimeout(()=>print(),150);
}
/* ---------- otras vistas ---------- */
/* PDF con pdf.js (carpeta pdfjs/, Apache-2.0): se carga solo la primera vez que hace falta */
const abs=u=>new URL(u,location.href).href;let PJ,PQ=Promise.resolve();
const pdfjs=()=>PJ||(PJ=import(abs('pdfjs/pdf.min.mjs')).then(m=>(m.GlobalWorkerOptions.workerSrc=abs('pdfjs/pdf.worker.min.mjs'),m)));
const pdfOpen=async f=>(await pdfjs()).getDocument({data:await f.arrayBuffer(),wasmUrl:abs('pdfjs/wasm/')}).promise;
async function pdfCanvas(d,n,w){const p=await d.getPage(n),v=p.getViewport({scale:w/p.getViewport({scale:1}).width}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;await p.render({canvas:c,viewport:v}).promise;return c}
const pdfThumb=f=>PQ=PQ.then(async()=>{const d=await pdfOpen(f);try{return await pdfCanvas(d,1,360)}finally{d.destroy()}}).catch(()=>null); /* de una en una */
const tx=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
/* busca la cita en la capa de texto del PDF y devuelve [índice de página, rectángulos en %] (null si no hay texto o no coincide) */
async function pdfFind(d,cita,pg){const q=tx(cita).split(' '),ord=[...Array(Math.min(d.numPages,40)).keys()].sort((a,b)=>(a===(pg||1)-1?-1:0)-(b===(pg||1)-1?-1:0)||a-b);
  for(const k of ord){const p=await d.getPage(k+1),v=p.getViewport({scale:1}),it=(await p.getTextContent()).items.map(x=>({x,t:tx(x.str)})).filter(o=>o.t);let all='';it.forEach(o=>{o.s=all.length;all+=(all?' ':'')+o.t;o.s=all.length-o.t.length});
    for(const n of [14,8,5]){const w=q.slice(0,n).join(' ');if(w.length<12)continue;const at=all.indexOf(w);if(at<0)continue;const end=at+Math.min(tx(cita).length,160);
      return [k,it.filter(o=>o.s<end&&o.s+o.t.length>at).map(({x})=>{const m=x.transform,h=Math.abs(x.height||m[3]);return{l:m[4]/v.width*100,t:(v.height-m[5]-h)/v.height*100,w:x.width/v.width*100,h:h*1.25/v.height*100}})]}}
  return null}
async function pdfPages(f,el,pg,cita){el.textContent='Cargando páginas…';try{const d=await pdfOpen(f),w=Math.min(el.clientWidth||800,900)*(devicePixelRatio>1?1.5:1),hit=cita?await pdfFind(d,cita,pg).catch(()=>null):null;el.textContent='';for(let n=1;n<=Math.min(d.numPages,40);n++){const b=document.createElement('div');b.className='pw';b.append(await pdfCanvas(d,n,w));if(hit&&hit[0]===n-1)hit[1].forEach(r=>{const m=document.createElement('i');m.className='pwh';m.style.cssText=`left:${r.l}%;top:${r.t}%;width:${r.w}%;height:${r.h}%`;b.append(m)});el.append(b)}
  const tgt=hit?el.querySelector('.pwh')||el.children[hit[0]]:el.children[(pg||1)-1];tgt?.scrollIntoView({block:'center'})}catch{el.textContent='No se pudo mostrar el PDF.'}}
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
/* el contorno del mundo (150 KB) vive en mundo.txt y solo se descarga al abrir Lugares */
let WORLD='';const cargaMundo=async()=>WORLD||(WORLD=await(await fetch('mundo.txt')).text());
const GAZ=Object.fromEntries(`sevilla:37.39,-5.98;madrid:40.42,-3.70;barcelona:41.39,2.17;valencia:39.47,-0.38;zaragoza:41.65,-0.89;malaga:36.72,-4.42;murcia:37.98,-1.13;palma:39.57,2.65;las palmas:28.12,-15.43;bilbao:43.26,-2.93;alicante:38.35,-0.48;cordoba:37.89,-4.78;valladolid:41.65,-4.72;vigo:42.24,-8.72;gijon:43.54,-5.66;a coruna:43.37,-8.40;granada:37.18,-3.60;vitoria:42.85,-2.67;elche:38.27,-0.70;oviedo:43.36,-5.85;santa cruz de tenerife:28.47,-16.25;cartagena:37.60,-0.99;jerez de la frontera:36.69,-6.14;jerez:36.69,-6.14;pamplona:42.82,-1.64;san sebastian:43.32,-1.98;burgos:42.34,-3.70;santander:43.46,-3.81;castellon de la plana:39.99,-0.04;albacete:38.99,-1.86;alcorcon:40.35,-3.82;getafe:40.31,-3.73;mostoles:40.32,-3.87;leganes:40.33,-3.76;fuenlabrada:40.28,-3.80;alcala de henares:40.48,-3.36;salamanca:40.97,-5.66;logrono:42.47,-2.45;huelva:37.26,-6.95;badajoz:38.88,-6.97;cadiz:36.53,-6.29;leon:42.60,-5.57;tarragona:41.12,1.25;lleida:41.62,0.62;jaen:37.77,-3.79;ourense:42.34,-7.86;girona:41.98,2.82;lugo:43.01,-7.56;caceres:39.47,-6.37;guadalajara:40.63,-3.17;toledo:39.86,-4.02;pontevedra:42.43,-8.64;palencia:42.01,-4.53;ciudad real:38.99,-3.93;zamora:41.50,-5.75;avila:40.66,-4.70;cuenca:40.07,-2.14;huesca:42.14,-0.41;segovia:40.95,-4.12;soria:41.76,-2.47;teruel:40.34,-1.11;ceuta:35.89,-5.32;melilla:35.29,-2.94;salobrena:36.74,-3.59;carmona:37.47,-5.64;marbella:36.51,-4.89;ronda:36.74,-5.17;ecija:37.54,-5.08;algeciras:36.13,-5.45;almeria:36.84,-2.46;motril:36.75,-3.52;almunecar:36.73,-3.69;linares:38.09,-3.64;ubeda:38.01,-3.37;santiago de compostela:42.88,-8.54;merida:38.92,-6.34;tanger:35.77,-5.80;tetuan:35.57,-5.37;rabat:34.02,-6.84;casablanca:33.57,-7.59;oran:35.70,-0.63;argel:36.75,3.06;paris:48.86,2.35;lisboa:38.72,-9.14;roma:41.90,12.50;londres:51.51,-0.13;berlin:52.52,13.40;hamburgo:53.55,9.99;munich:48.14,11.58;frankfurt:50.11,8.68;la habana:23.11,-82.37;buenos aires:-34.60,-58.38;ciudad de mexico:19.43,-99.13;caracas:10.48,-66.90;bogota:4.71,-74.07;lima:-12.05,-77.04;santiago de chile:-33.45,-70.67;manila:14.60,120.98;montevideo:-34.90,-56.16;san juan:18.47,-66.11;espana:40.0,-4.0;francia:46.6,2.3;alemania:51.0,10.0;marruecos:31.8,-7.1;portugal:39.6,-8.0;italia:42.8,12.8;cuba:21.93,-79.44;pinar del rio:22.42,-83.70;santiago de cuba:20.02,-75.83;matanzas:23.05,-81.58;camaguey:21.38,-77.92;holguin:20.89,-76.26;cienfuegos:22.15,-80.44;guantanamo:20.14,-75.21;manzanillo:20.34,-77.12;sancti spiritus:21.93,-79.44;ciego de avila:21.84,-78.76;las tunas:20.96,-76.95;mexico:23.6,-102.5;argentina:-34.0,-64.0`.split(';').map(x=>{const[k,v]=x.split(':');return[k,v.split(',').map(Number)]}));
const mer=(lat,lon)=>[(lon+180)/360*3600,(1-Math.log(Math.tan(Math.PI/4+Math.max(-83,Math.min(83,lat))*Math.PI/360))/Math.PI)/2*3600];
const GEO=(()=>{try{return JSON.parse(localStorage.geo||'{}')}catch{return{}}})();
const segs=p=>p.split(',').map(x=>norm(x.replace(/\(.*?\)/g,'').trim())).filter(Boolean);
const canon=p=>{const s=segs(p);return GAZ[s[0]]?s[0]:norm(p)};
function locate(p){const k=canon(p);return GAZ[k]||GEO[k]||segs(p).map(x=>GAZ[x]).find(Boolean)||null}
const exacto=p=>{const k=canon(p);return !!(GAZ[k]||GEO[k])}
/* lugares que no están en la lista interna: se buscan en OpenStreetMap si hay internet (solo el nombre del lugar) */
async function geocode(p){
  const k=canon(p);if(k in GEO)return GEO[k];
  try{const j=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(p))).json();GEO[k]=j[0]?[+j[0].lat,+j[0].lon]:null}catch{return null}
  try{localStorage.geo=JSON.stringify(GEO)}catch{}
  await sleep(1100);return GEO[k];
}
function markerSvg(i,pt,n,name){const[x,y]=mer(...pt),r=n>9?16:14;return `<g class="mk" data-act="place" data-i="${i}" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}"><path class="pin" d="M0 0C-9-12-12-18-12-24A12 12 0 1 1 12-24C12-18 9-12 0 0Z"/><circle class="pd" cy="-24" r="4.5"/><text class="nm" y="16">${esc(name)}</text></g>`}
function fitMap(pts){
  const st=$('#stage'),mb=st.clientWidth<=700,L=mb?0:330,W=mb?st.clientWidth-40:Math.max(300,st.clientWidth-330),H=mb?st.clientHeight*.5-60:st.clientHeight-160,T=mb?90:80,P=pts.map(p=>mer(...p));
  const x0=Math.min(...P.map(p=>p[0]))-25,x1=Math.max(...P.map(p=>p[0]))+25,y0=Math.min(...P.map(p=>p[1]))-25,y1=Math.max(...P.map(p=>p[1]))+25;
  const k=Math.min(W/(x1-x0),H/(y1-y0),5);
  S.vz={k,x:L+(mb?20:0)+W/2-(x0+x1)/2*k,y:T+H/2-(y0+y1)/2*k,R:'map'};
}
function vTime(){
  const items=[];
  for(const e of events()){if(e.kind==='DOC'||!dkey(e.date))continue;
    const docs=(e.fuentes||[]).map(n=>S.D.findIndex(d=>d.name===n)).filter(i=>i>=0);
    items.push({k:dkey(e.date),date:e.date,title:e.title,place:e.place,text:e.text,ids:e.ids||[e.id],docs,kind:e.kind})}
  S.D.forEach((d,i)=>{const x=S.dd[d.name];if(x&&dkey(x.fecha))items.push({k:dkey(x.fecha),date:x.fecha,title:d.title||d.name,place:x.lugar||'',text:x.comentario||'',ids:pids(d),docs:[i],kind:'DOC'})});
  if(S.rama||(S.bq||'').trim().length>1)for(let i=items.length;i--;)if(!enRama(items[i].ids)||!enBusq(items[i].ids))items.splice(i,1);
  items.sort((a,b)=>a.k-b.k);
  const icon={BIRT:ic('leaf-outline'),DEAT:ic('flame-outline'),MARR:ic('heart-outline'),HIST:ic('document-text-outline'),DOC:ic('image-outline'),BAPM:ic('water-outline'),BURI:ic('flower-outline'),RESI:ic('home-outline'),OCCU:ic('briefcase-outline'),EMIG:ic('boat-outline'),CENS:ic('people-outline')};let last='';
  $('#stage').innerHTML=`<div class="col" style="max-width:760px"><h1>Cronología</h1><p class="sub">Los hechos de la familia por orden de fecha, con sus documentos. Para que un documento salga aquí, ábrelo y ponle fecha y lugar.</p>
  ${items.length?items.map(t=>{const y=yr(t.date),h=y!==last?`<h2 style="font:500 26px var(--serif);margin:26px 0 6px">${y}</h2>`:'';last=y;
    return h+`<div class="sheet" style="margin:8px 0"><small>${icon[t.kind]||'•'} ${esc(fd(t.date))}${t.place?' · '+esc(t.place):''}</small><div style="font-weight:600;margin:2px 0">${esc(t.title)}</div>${t.text?`<div class="sub">${esc(t.text)}</div>`:''}
    <div>${t.ids.filter(i=>S.indi[i]).map(i=>`<span class="chip" data-act="tperson" data-id="${i}">${esc(nm(i))}</span>`).join('')}</div>
    ${t.docs.length?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${t.docs.map(i=>`<div class="th" data-th="${esc(S.D[i].name)}" data-act="vopen" data-i="${i}" style="width:96px;height:96px;cursor:pointer" title="${esc(S.D[i].title||S.D[i].name)}">${esc(S.D[i].name)}</div>`).join('')}</div>`:''}</div>`}).join(''):'<p>Todavía no hay hechos con fecha.</p>'}</div>`;
  thumbs();
}
/* un mismo documento vinculado a varias personas es un solo hecho */
function agrupa(l){
  const g=[],vistos=new Map();
  for(const e of [...l].sort((a,b)=>a.y-b.y)){if(e.kind==='DOC'&&vistos.has(e.doc)){vistos.get(e.doc).ids.push(e.id);continue}const o={...e,ids:[e.id]};g.push(o);if(e.kind==='DOC')vistos.set(e.doc,o)}
  return g;
}
const plistHtml=ps=>`<div id="plist"><h2>Lugares <small class="sub">${ps.length}</small></h2>${ps.map((p,i)=>`<div class="frow" data-act="place" data-i="${i}"><div class="av">${ic('location-outline')}</div><div>${esc(p.name)}<small class="sub" style="display:block">${agrupa(p.l).length} hecho${agrupa(p.l).length>1?'s':''} · ${new Set(p.l.map(e=>e.id)).size} persona${new Set(p.l.map(e=>e.id)).size>1?'s':''}${locate(p.l[0].place)?'':' · sin localizar'}</small></div></div>`).join('')||'<p class="sub">Aún no hay lugares en el árbol.</p>'}</div>`;
const lugaresData=()=>{
  const by={},ev=events().filter(e=>e.place&&enRama(e.ids||[e.id])&&enBusq(e.ids||[e.id])).flatMap(e=>{/* «Villa - Provincia- España» = «Villa, Provincia, España»; «Villa y Madrid» (sin comas) son dos lugares */
    const p=e.place.replace(/\s+[–-]\s*|\s*[–-]\s+/g,', '),L=!p.includes(',')&&/\s+y\s+/.test(p)?p.split(/\s+y\s+/):[p];return L.map(x=>({...e,place:x.trim()}))});
  /* «Villaverde», «Villaverde, Toledo, España» y «Villaverde (Toledo)» son el mismo lugar; solo se separan homónimos con provincias distintas */
  const sec=p=>{const x=segs(p.replace(/\(([^)]*)\)/,', $1'))[1];return x&&x!=='espana'?x:''},prov={};
  ev.forEach(e=>{const f=segs(e.place)[0],c=sec(e.place);if(c)(prov[f]??=new Set).add(c)});
  ev.forEach(e=>{const f=segs(e.place)[0]||norm(e.place),k=prov[f]?.size>1?f+'|'+sec(e.place):f,o=by[k]??={name:e.place.split(',')[0].replace(/\(.*?\)/g,'').trim(),l:[]};o.l.push(e);if(e.place.length>(o.best||'').length)o.best=e.place});
  return Object.entries(by).map(([k,v])=>({key:k,...v})).sort((a,b)=>a.name.localeCompare(b.name,'es'))
};
async function vLugaresSvg(){
  try{await cargaMundo()}catch{}
  const ps=S.places=lugaresData();
  const st=$('#stage'),first=!S.vz;
  const draw=()=>{
    $('#mk').innerHTML=ps.map((p,i)=>{const c=locate(p.best||p.l[0].place);return c?markerSvg(i,c,new Set(p.l.map(e=>e.id)).size,p.name):''}).join('');
    applyZ();
  };
  st.innerHTML=`<svg id="svg"><g id="gz"><path class="land" d="${WORLD}"/><g id="mk"></g></g></svg>${plistHtml(ps)}`;
  const pts=ps.map(p=>locate(p.best||p.l[0].place)).filter(Boolean);
  if(first)S.vz=pts.length?(fitMap(pts),S.vz):{k:.6,x:innerWidth/2-1800*.6,y:innerHeight/2-1000*.6,R:'map'};
  draw();
  for(const p of ps){ /* los que faltan, con internet */
    if(S.view!=='lugares')return;
    if(!exacto(p.best||p.l[0].place)&&await geocode(p.best||p.l[0].place)){draw()}
  }
}
let LL;const leaf=()=>LL||(LL=new Promise((ok,no)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='leaflet/leaflet.css';document.head.append(l);const sc=document.createElement('script');sc.src='leaflet/leaflet.js';sc.onload=()=>ok(window.L);sc.onerror=()=>{LL=null;no()};document.head.append(sc)}));
/* Mapa de OpenStreetMap (Leaflet, carpeta leaflet/, BSD-2). Sin internet vuelve al mapa interno de siempre. */
async function vLugares(){
  S.lmap?.remove();S.lmap=null;
  let L;try{if(!navigator.onLine)throw 0;L=await leaf()}catch{return vLugaresSvg()}
  if(S.view!=='lugares')return;
  const ps=S.places=lugaresData(),st=$('#stage');
  st.innerHTML=`<div id="map"></div>${plistHtml(ps)}`;
  const m=S.lmap=L.map('map',{zoomControl:false,worldCopyJump:true,maxZoom:19,zoomSnap:.5}).setView(S.lview?.c||[40,-4],S.lview?.z||5);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(m);
  const lay=L.layerGroup().addTo(m),zp=()=>{$('#zp').textContent='Nivel '+m.getZoom()};
  m.on('zoomend moveend',()=>{S.lview={c:m.getCenter(),z:m.getZoom()};zp()});zp();
  const draw=()=>{lay.clearLayers();const pts=[];ps.forEach((p,i)=>{const c=locate(p.best||p.l[0].place);if(!c)return;pts.push(c);const n=new Set(p.l.map(e=>e.id)).size;
    L.marker(c,{icon:L.divIcon({className:'lmk',iconSize:[0,0],html:`<div class="mk2"><b></b><span>${esc(p.name)}</span></div>`}),title:`${p.name} · ${n} ${n>1?'personas':'persona'}`}).on('click',()=>placeSel(i)).addTo(lay)});return pts};
  const first=!S.lview,mb=st.clientWidth<=700,fit=pts=>pts.length&&m.fitBounds(pts,{paddingTopLeft:[mb?30:340,mb?90:80],paddingBottomRight:[40,80],maxZoom:12});
  let touched=false;['pointerdown','wheel'].forEach(t=>m.getContainer().addEventListener(t,()=>touched=true,{passive:true}));
  let pts=draw();if(first)fit(pts);
  for(const p of ps){
    if(S.view!=='lugares'||S.lmap!==m)return;
    if(!exacto(p.best||p.l[0].place)&&await geocode(p.best||p.l[0].place))pts=draw();
  }
  if(first&&!touched&&S.lmap===m)fit(pts); /* encuadre final, con todos los lugares ya localizados */
}
function placeSel(i){
  const p=S.places[i],c=locate(p.best||p.l[0].place);S.place={p:p.name,l:p.l};S.sel=null;
  if(c&&S.lmap){const mb=$('#stage').clientWidth<=700;S.lmap.flyTo(c,Math.max(S.lmap.getZoom(),13),{duration:.6});if(!mb)S.lmap.once('moveend',()=>S.lmap.panBy([-(400-330)/2,0],{animate:false}))}
  return renderPanel();
}
const chips=L=>L.slice(0,8).map(id=>`<span class="chip" data-act="tperson" data-id="${id}">${esc(nm(id))}</span>`).join(' ');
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

/* ---------- eventos ---------- */
/* el aviso de «ya hay un análisis» se lee siempre de Drive (sin la copia en memoria del id), para que desaparezca en cuanto el candado se borra */
const enCurso=async()=>{S.dir?._fc?.delete('pasada-en-curso.json');const x=await readJson('pasada-en-curso.json',null);return x&&Date.now()-new Date(x.latido||x.desde)<(x.latido?10*6e4:3*36e5)?x:null};
document.addEventListener('click',async e=>{
  const t=e.target;
  if(!t.closest('#nvMas'))$('#mas').style.display='none';
  if(!t.closest('#menuw'))$('#menu').style.display='none';if(!t.closest('#pw'))$('#pmenu').style.display='none';
  const vb=t.closest('[data-view]');
  if(vb){S.view=vb.dataset.view;S.place=null;S.sel=null;if(S.dir&&S.dir.id){if(Date.now()-(S.scanT||0)>30000){busy('Cargando…');try{await scan()}finally{busy(false)}}}else if(S.dir)await scan();return render()}
  const tb=t.closest('[data-tab]');if(tb){S.tab=tb.dataset.tab;S.link=null;return renderPanel()}
  const a=t.closest('[data-act]');
  if(a){
    const i=+a.dataset.i,act=a.dataset.act;
    if(act==='pmenu'){const m=$('#pmenu');m.style.display=m.style.display==='block'?'none':'block';return}
    if(act==='salir')return salir();
    if(act==='menu'){const m=$('#menu');m.style.display=m.style.display==='block'?'none':'block';return}
    if(act==='ayuda')return ayuda();
    if(act==='importar')return $('#fImp').click();
    if(act==='cambiar'){delete localStorage.tok;CAMBIAR=true;return openDrive().catch(e=>toast(e.message)).finally(()=>CAMBIAR=false)}
    if(act==='drive'||act==='entrar')return openDrive().catch(e=>toast(e.message));
    if(act==='cerrar'){S.sel=null;S.place=null;return render()}
    if(act==='zin')return S.lmap&&S.view==='lugares'?S.lmap.zoomIn():zoomAt(1.25,innerWidth/2,innerHeight/2);
    if(act==='imprimir')return imprime();
    if(act==='vista'){S.clasico=!S.clasico;S.vz=null;return render()}
    if(act==='pruebas'){S.pruebas=!S.pruebas;return render()}
    if(act==='era'){S.era=!S.era;return render()}
    if(act==='guia'){const w=/Win/.test(navigator.platform),R='https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/',
      t=w?`@echo off\r\npowershell -NoExit -Command "irm ${R}instalar.ps1 | iex"\r\n`:`#!/bin/bash\ncurl -fsSL ${R}instalar.sh | bash\necho; read -n1 -p "Pulsa una tecla para cerrar"\n`,
      l=document.createElement('a');l.href=URL.createObjectURL(new Blob([t]));l.download=w?'Instalar-IA-arbol.bat':'Instalar-IA-arbol.command';l.click();
      toast(w?'Ábrelo con doble clic desde Descargas. Antes: Drive para escritorio con la carpeta sincronizada.':'Ábrelo desde Descargas (clic derecho → Abrir). Antes: Drive para escritorio con la carpeta sincronizada.');return}
    if(act==='pasada'||act==='tdoc'||act==='chrome'){if(!S.dir||S.sample)return toast('Para esto entra primero con Google');if(act==='chrome'&&!confirm('Necesitas Chrome con la extensión de Claude y estar delante: la IA te preguntará lo que necesite y no inicia sesión por ti. Dura cerca de una hora y gasta bastante de tu plan. ¿Seguir?'))return;
      const x=await enCurso();if(x)return toast(`Ya hay un análisis en curso (${x.quien}, desde las ${String(x.desde).slice(11,16)}). Espera a que acabe.`);
      const d=S.D[S.vi];location.href='arbolfamiliar://'+(act==='chrome'?'chrome':act==='tdoc'&&d?'doc/'+encodeURIComponent(d.name):'analizar');toast('Si no se abre nada, instálalo primero: Más → Instalar la IA de análisis en mi ordenador');return}
    if(act==='mas'){const m=$('#mas'),ar=S.view==='arbol'&&S.root;m.innerHTML=`<button data-view="prog">Progreso</button><button data-act="pasada">Lanzar la IA de análisis en este ordenador</button><button data-act="chrome">Buscar documentos en línea con Chrome</button><button data-act="guia">Instalar la IA de análisis en mi ordenador</button>${ar?`<button data-act="pruebas">${S.pruebas?ic('checkmark-outline')+' ':''}Resaltar lo que falta por demostrar</button><button data-act="era">${S.era?ic('checkmark-outline')+' ':''}Escala de años en el árbol</button>`:''}`;m.style.display=m.style.display==='flex'?'none':'flex';return}
    if(act==='zout')return S.lmap&&S.view==='lugares'?S.lmap.zoomOut():zoomAt(.8,innerWidth/2,innerHeight/2);
    if(act==='exportar'){const u=URL.createObjectURL(new Blob([exportText()],{type:'text/plain'})),l=document.createElement('a');l.href=u;l.download='arbol.ged';l.click();return}
    if(act==='raiz'){setRoot(S.sel);S.view='arbol';return render()}
    if(act==='goroot'){goTo(i);return render()}
    if(act==='goback'){goTo(S.pi-1);return render()}
    if(act==='goforward'){goTo(S.pi+1);return render()}
    if(act==='unstage'){const n=S.D[i].name;S.stage[n]=(S.stage[n]||[]).filter(x=>x!==a.dataset.p);$('#dgrid').innerHTML=dGrid();thumbs();return}
    if(act==='sibs'){S.sel=a.dataset.id2;S.tab='fam';S.link=null;return renderPanel()}
    if(act==='borrar'){
      const id=S.sel;if(!confirm(`¿Borrar a «${nm(id)}» del árbol?\n\nSus parentescos se quitan y sus documentos quedan sin vincular a esta persona (los documentos no se borran). Esto no se puede deshacer.`))return;
      const n=nm(id);deletePerson(id);await save();S.tab='hist';toast(`Borrado: ${n}${S.demo?' (solo en el ejemplo)':''}`);return render();
    }
    if(act==='guardar'){
      const n=S.indi[S.sel],v=k=>$('#'+k).value.trim();
      for(const[k,p,f]of[['e1','BIRT.DATE',toGed],['e2','BIRT.PLAC',x=>x],['e3','DEAT.DATE',toGed],['e4','DEAT.PLAC',x=>x]])
        if(f(v(k))!==get(n,p))set(n,p,f(v(k)));
      const nn=`${v('e6')} /${v('e7')}/`;if(nn!==get(n,'NAME').replace(/\s+/g,' ').trim())set(n,'NAME',nn);
      if(v('e8')!==get(n,'SEX'))v('e8')?set(n,'SEX',v('e8')):n.kids=n.kids.filter(k=>k.tag!=='SEX');
      if(v('e5'))n.kids.push({tag:'NOTE',val:'Familia: '+v('e5'),kids:[]});
      S.tab='hist';await save();toast(S.demo?'Cambiado (solo en el ejemplo)':'Guardado');return render();
    }
    if(act==='add'){S.add=S.add===a.dataset.rel?null:a.dataset.rel;S.link=null;return renderPanel()}
    if(act==='addno'){S.add=null;return renderPanel()}
    if(act==='addok'){
      const v=k=>($('#'+k)?.value||'').trim();if(!v('a1')&&!v('a2'))return toast('Escribe al menos un nombre o un apellido');
      const x=addRelative(S.sel,S.add,{given:v('a1'),sur:v('a2'),sex:v('a3'),date:v('a4'),plac:v('a5')});if(!x)return;
      S.add=null;S.vz=null;await save();toast(`Añadido: ${nm(x)}${S.demo?' (solo en el ejemplo)':''}`);return render();
    }
    if(act==='lk'){S.link=a.dataset.m;S.add=null;return renderPanel()}
    if(act==='dolink'){
      const id=$('#lkin').dataset.pid;if(!S.indi[id])return toast('Elige una persona de la lista que aparece al escribir');const m=[0,id];
      if(S.link==='unir'){
        if(m[1]===S.sel)return toast('Es la misma ficha');
        if(!confirm(`¿Unir «${nm(m[1])}» con «${nm(S.sel)}» en una sola ficha?`))return;
        mergePersons(S.sel,m[1]);
      }else linkParent(S.sel,m[1]);
      S.link=null;S.vz=null;await save();return render();
    }
    if(act==='fte'){S.frj=i;render();return setTimeout(()=>$('#frj')?.focus(),0)}
    if(act==='fcancela'){S.frj=null;return render()}
    if(act==='rama'){S.rama=!S.rama?'pat':S.rama==='pat'?'mat':'';S.dpage=0;return render()}
    if(act==='fte2'){
      const e=($('#frj')?.value||'').trim();busy('Guardando…');
      try{const x=S.fte[i];x.estado='consultada';x.fecha=new Date().toISOString().slice(0,10);if(e){x.nota=e;x.revisada=false}S.frj=null;await saveFte();return render()}finally{busy(false)}
    }
    if(act==='nodup'){S.ndp=pairKey(a.dataset.a,a.dataset.b);render();return setTimeout(()=>$('#ndc')?.focus(),0)}
    if(act==='ndcancela'){S.ndp=null;return render()}
    if(act==='nodup2'){const e=($('#ndc')?.value||'').trim(),x=a.dataset.a,y=a.dataset.b;S.rv=S.rv||{};(S.rv.nodup=S.rv.nodup||[]).push(pairKey(x,y));if(e)(S.rv.notas=S.rv.notas||[]).push({par:[x,y],nombres:[nm(x),nm(y)],nota:e,fecha:new Date().toISOString().slice(0,10),revisada:false});S.ndp=null;await saveRv();return render()}
    if(act==='dupdel'){const gr=(dupDocs()[+a.dataset.i]||[]).filter(n=>S.D.some(d=>d.name===n));if(gr.length<2)return;const keep=gr.find(n=>!/\s\(\d+\)(\.[^.]+)?$/.test(n))||gr.find(n=>S.D.find(d=>d.name===n).title)||gr[0],del=gr.filter(n=>n!==keep);/* se queda el original: la copia es la que lleva «(1)», «(2)»… */
      if(!confirm(`Se queda «${keep}» y «${del.join('», «')}» va a la papelera de Drive (se puede recuperar). ¿Borrar?`))return;
      busy('Borrando la copia…');try{const dir=await dirOf(['Documentos']),K=S.D.find(d=>d.name===keep);
        for(const n of del){const x=S.D.find(d=>d.name===n);for(const id of x.ids)if(!K.ids.includes(id))K.ids.push(id);await g(`${API}/${(await dir.getFileHandle(n)).id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({trashed:true})});S.D=S.D.filter(d=>d.name!==n)}
        await saveVinc();
        /* las citas a la copia pasan al original (indicios, fuentes, propuestas, aceptadas, descargas y Pistas.md) */
        const rep=s=>del.reduce((r,n)=>r.split(n).join(keep).split(JSON.stringify(n).slice(1,-1)).join(JSON.stringify(keep).slice(1,-1)),s);
        for(const f of ['indicios.json','fuentes.json','propuestas.json','aceptadas.json','descargas.json','Pistas.md']){const fl=await readFile(S.dir,f);if(!fl)continue;const s=await fl.text(),r=rep(s);if(r!==s)await writeFile(S.dir,f,r)}
        for(const k of ['ind','fte','prop','acep'])if(S[k])S[k]=JSON.parse(rep(JSON.stringify(S[k])));
        toast('Copia en la papelera de Drive')}catch(e){toast('No se pudo borrar: '+(e.message||e))}busy('');return render()}
    if(act==='avok'){S.rv=S.rv||{};(S.rv.ok=S.rv.ok||[]).push(a.dataset.k);await saveRv();return render()}
    if(act==='unir2'){mergePersons(a.dataset.a,a.dataset.b);S.vz=null;await save();toast('Fichas unidas');return render()}
    if(act==='dsel'){S.dsel=!S.dsel;S.dpick=new Set();return render()}
    if(act==='dpickall'){S.dpick=new Set(pendientes().map(d=>d.name));$('#dbar').innerHTML=dBar();$('#dgrid').innerHTML=dGrid();thumbs();return}
    if(act==='tmulti'){if(!S.dir||S.sample)return toast('Para esto entra primero con Google');
      const x=await enCurso();if(x)return toast(`Ya hay en curso: ${x.cosa||'un análisis'} (${x.quien}, desde las ${String(x.desde).slice(11,16)}). Espera a que acabe.`);
      const L=a.dataset.m==='sel'?[...S.dpick]:null;if(L&&(!L.length||L.length>200))return toast(L.length?'Elige 200 como máximo':'No hay nada elegido');
      location.href='arbolfamiliar://docs/'+(L?L.map(n=>fnv(n.normalize('NFC'))).join(','):'todos');S.dsel=false;S.dpick=new Set();toast('Se abrirá una ventana del lanzador y te pedirá confirmar. Si no se abre nada, instálalo primero: Más → Instalar la IA de análisis en mi ordenador');return}
    if(act==='dpage'){S.dpage=+a.dataset.p;$('#dgrid').innerHTML=dGrid();thumbs();$('#dgrid').scrollIntoView({block:'start'});return}
    if(act==='dfilter'){S.dpage=0;S.dfilter=a.dataset.f;return render()}
    if(act==='place'){
      if(S.lmap)return placeSel(i);
      const p=S.places[i],c=locate(p.best||p.l[0].place);S.place={p:p.name,l:p.l};S.sel=null;
      if(c){const[mx,my]=mer(...c),st=$('#stage'),k=Math.max(S.vz.k,6),g=$('#gz');g.style.transition='transform .5s';const m=st.clientWidth<=700,cx=m?st.clientWidth/2:(330+Math.max(530,st.clientWidth-440))/2,cy=m?st.clientHeight*.28:st.clientHeight/2;S.vz={k,x:cx-mx*k,y:cy-my*k,R:'map'};applyZ();setTimeout(()=>g.style.transition='',550)}
      return renderPanel()}
    if(act==='dclear'){S.dpage=0;S.dq='';S.dperson='';return render()}
    if(act==='vsrc'){
      const p=S.prop[i],j=+(a.dataset.j||0),k=S.D.findIndex(d=>d.name===(FL(p.fuente)[j]||'').split('/').pop());
      return k>=0?openDoc(k,j?{}:{region:p.region,cita:p.cita,pagina:p.pagina}):toast('No encuentro ese documento');
    }
    if(act==='vlink'){
      const id=$('#vasg').dataset.pid;if(!S.indi[id])return toast('Elige una persona de la lista que aparece al escribir');
      await linkDoc(S.D[S.vi].name,id);await openDoc(S.vi);return render();
    }
    if(act==='unlink'){await linkDoc(S.D[S.vi].name,a.dataset.p,false);await openDoc(S.vi);return render()}
    if(act==='vopen'){if(S.dsel){const d=S.D[i];if(!d||d.tr||d.title)return;S.dpick.has(d.name)?S.dpick.delete(d.name):S.dpick.add(d.name);$('#dbar').innerHTML=dBar();$('#dgrid').innerHTML=dGrid();thumbs();return}return openDoc(i)}
    if(act==='vname'){const k=S.D.findIndex(d=>d.name===a.dataset.n);if(k>=0)return openDoc(k);return toast('No encuentro ese documento')}
    if(act==='vclose')return vclose();
    if(act==='vz'){if(+a.dataset.d)vzoom(+a.dataset.d);else{V.z=1;vapply()}return}
    if(act==='vprev')return openDoc((S.vi+S.D.length-1)%S.D.length);
    if(act==='vnext')return openDoc((S.vi+1)%S.D.length);
    if(act==='tperson'){S.sel=a.dataset.id;S.place=null;S.tab='hist';S.view='arbol';return render()}
    if(act==='vlect'||act==='vlsave'||act==='vlvolver'){const d=S.D[S.vi],n=act==='vlect'?+a.dataset.n:S.lec;
      try{
      const t=d.demo?d.demo.md:await(await readFile(await dirOf(['Documentos']),d.name+'.md')).text(),m=t.match(/^# .+\n?/),i0=m?m[0].length:0,x=[...t.slice(i0).matchAll(LEC)][n];if(!x)return toast('No encuentro esa palabra en la transcripción');
      const u=x[0].match(USR),ia=u?u[2]:x[0].slice(1,-1);
      if(act==='vlect'){S.lec=n;$('#lecbar')?.remove();$('#vs').insertAdjacentHTML('afterbegin',`<div id="lecbar" class="quote"><small>La IA dudó: <b>${esc(ia)}</b>. Escribe cómo lo lees tú:</small><input type="text" id="lecin" value="${esc(u?u[1]:'')}" style="margin:6px 0"><button class="b" data-act="vlsave">Guardar mi lectura</button> <button class="b o" data-act="vlvolver">Volver a la duda de la IA</button> <button class="b o" data-act="vlno">Cancelar</button></div>`);return $('#lecin').focus()}
      const v=act==='vlsave'?$('#lecin').value.replace(/[\[\]⟦⟧\n]/g,' ').trim():'',r=v?`⟦${v} ✎ usuario · la IA dudó: ${ia}⟧`:`[${ia}]`,o=i0+x.index,nt=t.slice(0,o)+r+t.slice(o+x[0].length);
      if(d.demo)d.demo.md=nt;else{busy('Guardando…');try{await writeFile(await dirOf(['Documentos']),d.name+'.md',nt)}finally{busy(false)}}
      await openDoc(S.vi);toast('Guardado')}catch(e){toast('No se pudo guardar: '+(e.message||e))}return}
    if(act==='vlno')return $('#lecbar')?.remove();
    if(act==='vdsave'){const d=S.D[S.vi],f=fromIso($('#vdf').value),l=$('#vdl').value.trim(),c=$('#vdc').value.trim();
      if(f||l||c)S.dd[d.name]={fecha:f,lugar:l,comentario:c};else delete S.dd[d.name];
      if(!S.demo&&S.dir){busy('Guardando…');try{await writeFile(S.dir,'docdatos.json',JSON.stringify(S.dd,null,1))}finally{busy(false)}}
      toast('Guardado');return}
    if(act==='vperson'){vclose();showPerson(a.dataset.id2);return render()}
    if(act==='archivar'){
      const n=S.D[i].name,ids=[...(S.stage[n]||[])],t=$('#asg'+i).dataset.pid;
      if(t&&S.indi[t]&&!ids.includes(t))ids.push(t);
      if(!ids.length)return toast('Escribe un nombre y elige a la persona de la lista');
      for(const x of ids)await linkDoc(n,x);
      delete S.stage[n];toast(`Vinculado a ${ids.map(x=>short(x)).join(', ')}`);return render();
    }
    if(act==='iponer'){const x=S.ind[i],A=x?.anadir;if(!A||x.puesto)return;const L=[].concat(A),ids=[];   /* anadir puede ser una lista (cadena de familiares): «@0» en persona se refiere a la persona creada por el elemento 0 */
      for(const a0 of L){const a={...a0},rf=/^@(\d+)$/.exec(a.persona||'');if(rf)a.persona=ids[+rf[1]];
        if(!a.persona||!S.indi[a.persona])return toast('Esa persona ya no existe');
        let pid=a.persona,mark='PERSONA';
        if(a.relacion){if(a.existente)return toast('Este indicio no se puede añadir solo');pid=applyPariente({persona:a.persona,relacion:a.relacion,nuevo:a.nuevo||{}});if(!pid||pid===true)return}
        else if(a.campo){applyField(a.persona,a.campo,a.valor,'');mark=a.campo}
        else return;
        ids.push(pid);if(!(mark==='PERSONA'&&tentP(pid)))S.indi[pid].kids.push({tag:'_SINCONF',val:mark,kids:[{tag:'_INDICIO',val:x.id,kids:[]}]})}
      x.puesto=true;x.puestoId=ids[0];await save();await saveInd();toast('Añadido al árbol como sin confirmar (*)');return render()}
    if(act==='scno'){const id=a.dataset.id,k=scMarks(id)[+a.dataset.i];if(!k)return;const ind=S.ind.find(z=>z.id===k.kids?.[0]?.val);
      const resetInd=()=>{if(ind)ind.puesto=false};
      if(k.val==='PERSONA'){const n=nm(id);deletePerson(id);resetInd();S.sel=null;toast('Quitado: '+n)}
      else{const[a1,a2]=k.val.split('.'),pa=kid(S.indi[id],a1);if(pa)pa.kids=pa.kids.filter(q=>q.tag!==a2);S.indi[id].kids=S.indi[id].kids.filter(q=>q!==k);resetInd()}
      await save();await saveInd();return render()}
    if(act==='odoc'){const k=S.D.findIndex(d=>d.name===a.dataset.n);return k>=0?openDoc(k,{}):toast('No encuentro ese documento')}
    if(act==='isrc'){const x=S.ind[i],j=+(a.dataset.j||0),k=S.D.findIndex(d=>d.name===(FL(x.fuente)[j]||'').split('/').pop());return k>=0?openDoc(k,j?{}:{cita:x.cita}):toast('No encuentro ese documento')}
    if(act==='icom'){S.irj=i;render();return setTimeout(()=>$('#irj')?.focus(),0)}
    if(act==='icancela'){S.irj=null;return render()}
    if(act==='itipo'){S.itipo=a.dataset.t||'';return render()}
    if(act==='npista'){S.npista={};render();return setTimeout(()=>$('#np_t')?.focus(),0)}
    if(act==='ncancela'){S.npista=null;return render()}
    if(act==='fpista'){const x=S.fte[i];S.npista={url:/^https?:\/\//.test(x.url||'')?x.url:'',persona:(x.personas||[])[0]};S.view='ind';return render()}
    if(act==='npista2'){
      const t=($('#np_t')?.value||'').trim(),n=($('#np_n')?.value||'').trim(),u=($('#np_u')?.value||'').trim(),pn=($('#np_p')?.value||'').trim().toLowerCase();
      if(!t)return toast('Escribe qué habéis visto');
      const id=Object.keys(S.indi).find(k=>nm(k).toLowerCase()===pn)||(!pn&&S.npista?.persona)||'';
      busy('Guardando…');
      try{(S.ind=S.ind||[]).push({id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),personas:id?[id]:[],titulo:t,motivo:n+(pn&&!id?(n?'\n':'')+'Persona mencionada: '+$('#np_p').value.trim():''),enlace:/^https?:\/\//.test(u)?u:'',tipo:'pista',origen:'familia',fecha:new Date().toISOString().slice(0,10),comentarios:[],estado:'abierto'});S.npista=null;await saveInd();toast('Pista guardada');return render()}finally{busy(false)}
    }
    if(act==='icom2'){
      const e=($('#irj')?.value||'').trim();if(!e){S.irj=null;return render()}
      busy('Guardando…');
      try{(S.ind[i].comentarios=S.ind[i].comentarios||[]).push({texto:e,fecha:new Date().toISOString().slice(0,10),revisado:false});S.irj=null;await saveInd();return render()}finally{busy(false)}
    }
    if(act==='rechaza'){S.rej=i;render();return setTimeout(()=>$('#rj')?.focus(),0)}
    if(act==='aceptadocs'){
      busy('Guardando…');
      try{const L=S.prop.filter(p=>p.campo==='DOCUMENTO'&&p.fuente),hoy=new Date().toISOString().slice(0,10);
        for(const p of L){await marcaDescarga(p,'aceptado');for(const x of p.indicios||[])(S.ind=S.ind||[]).push({comentarios:[],...x,id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),fuente:x.fuente||p.fuente||'',estado:'abierto'});(S.acep=S.acep||[]).push({...p,aceptada:hoy})}
        S.prop=S.prop.filter(p=>!L.includes(p));S.rej=null;await saveInd();await saveAcep();await savePropuestas();toast('¡Perfecto! En la próxima corrida de la IA los analizo.');return render()}
      finally{busy(false)}
    }
    if(act==='cancela'){S.rej=null;return render()}
    if(act==='acepta'||act==='rechaza2'){
      const p=S.prop[i];busy(act==='acepta'?'Aplicando el cambio…':'Guardando…');
      try{
        if(act==='acepta'){
          if(p.campo==='VINCULAR'||p.campo==='ARCHIVAR'){let mal=[];for(const f of p.fuente.split(';')){const n=f.trim().split('/').pop();if(!n)continue;for(const x of p.valor.split(','))if(!await linkDoc(n,x.trim()))mal.push(n)}if(mal.length){toast('No he podido vincular: '+[...new Set(mal)].join(', ')+' (recarga la página y repite)');return}}
          else if(p.campo==='PARIENTE'){if(!applyPariente(p))return;await save()}
          else if(p.campo==='DOCUMENTO'){
            if(!p.fuente){
              if(!S.dir)return toast('Para guardar documentos entra primero con Google');
              if(p.descargable===false||!await guardaOnline(p)){aIndicio(p);toast('No se puede descargar desde aquí: queda en Indicios, con el enlace para buscarlo')}
            }
            if(p.fuente){await marcaDescarga(p,'aceptado');toast('¡Perfecto! En la próxima corrida de la IA lo analizo.')}
            for(const x of p.indicios||[])(S.ind=S.ind||[]).push({comentarios:[],...x,id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),fuente:x.fuente||p.fuente||'',estado:'abierto'});
            await saveInd();
          }
          else if(p.campo==='EVENTO'){if(!S.indi[p.persona])return toast('Esa persona ya no existe');if(!EVT[p.tipo])return toast('Esta propuesta trae un tipo de hecho desconocido: rechazadla');addEvento(p.persona,p);await save()}
          else if(p.campo==='MARR.DATE'){const fm=S.fam[p.familia];if(!fm)return toast('Esa familia ya no existe');set(fm,'MARR.DATE',p.valor);if(p.lugar)set(fm,'MARR.PLAC',p.lugar);if(p.fuente)fm.kids.push({tag:'NOTE',val:`Fecha de la boda: ${fd(p.valor)}. Fuente: ${p.fuente}`,kids:[]});await save()}
          else{if(!S.indi[p.persona])return toast('Esa persona ya no existe');if(p.campo==='NAME'&&!/\/.+\//.test(p.valor||''))return toast('Esta propuesta no trae los apellidos entre barras: rechazadla');applyField(p.persona,p.campo,p.valor,p.fuente);await save()}
          if(await scConfirma(p))await save();
          (S.acep=S.acep||[]).push({...p,aceptada:new Date().toISOString().slice(0,10)});await saveAcep();
        }
        if(act==='rechaza2'&&p.campo==='DOCUMENTO'&&p.fuente)await marcaDescarga(p,'rechazado');
        if(act==='rechaza2'){const e=($('#rj')?.value||'').trim();(S.rech=S.rech||[]).push({...p,rechazada:new Date().toISOString().slice(0,10),...(e?{explicacion:e,revisada:false}:{})});await saveRech()}
        S.rej=null;S.prop.splice(i,1);await savePropuestas();return render();
      }finally{busy(false)}
    }
  }
  const c=t.closest('[data-id]');
  if(c&&c.id!=='panel'&&!S.dragged){S.sel=c.dataset.id;S.place=null;S.tab='hist';S.link=null;if(S.view==='arbol'||S.view==='lugares')renderPanel();else render();$('#res').innerHTML=''}
});
addEventListener('keydown',e=>{
  if(!$('#viewer').classList.contains('on'))return;
  if(e.key==='Escape')vclose();if(e.key==='ArrowLeft')openDoc((S.vi+S.D.length-1)%S.D.length);if(e.key==='ArrowRight')openDoc((S.vi+1)%S.D.length);
});
document.addEventListener('change',e=>{
  if(e.target.id==='gens'){S.gens=+e.target.value;S.gensManual=true;S.vz=null;return render()}
  if(e.target.dataset.up!==undefined)addFiles(e.target.dataset.up||null,[...e.target.files]);
});
$('#fImp').onchange=async e=>{
  const files=[...e.target.files];e.target.value='';
  let fresh=!Object.keys(S.indi).length||S.demo,added=0,merged=0,n=0;
  for(const f of files){
    const buf=await f.arrayBuffer(),recs=parseGed(decode(buf));
    if(!recs.some(r=>r.tag==='INDI')){toast(f.name+': no parece un GEDCOM válido');continue}
    if(S.dir){const O=await dirOf(['Originales'],true);await writeFile(O,await uniq(O,f.name),buf)}
    if(fresh){if(S.sample){S.sample=false;S.D=[];S.prop=[];S.hist={}}S.demo=!S.dir;setTree(recs);fresh=false;added+=Object.keys(S.indi).length}
    else{const r=mergeGed(recs);added+=r.added;merged+=r.merged}
    n++;
  }
  if(!n)return;
  S.vz=null;await save();S.view='arbol';
  toast(`${added} personas nuevas${merged?` y ${merged} que ya estaban se han unido`:''}`);render();
};
document.addEventListener('dragover',e=>{const d=e.target.closest('[data-drop]');if(d){e.preventDefault();d.classList.add('over')}});
document.addEventListener('dragleave',e=>e.target.closest?.('[data-drop]')?.classList.remove('over'));
document.addEventListener('drop',e=>{const d=e.target.closest('[data-drop]');if(d){e.preventDefault();addFiles(d.dataset.drop||null,[...e.dataTransfer.files])}});
document.addEventListener('change',e=>{if(e.target.id==='dord'){S.dpage=0;S.dord=e.target.value;$('#dgrid').innerHTML=dGrid();thumbs()}});
let dqT;document.addEventListener('input',e=>{if(e.target.id==='dq'){S.dpage=0;S.dq=e.target.value;clearTimeout(dqT);dqT=setTimeout(()=>{$('#dgrid').innerHTML=dGrid();thumbs()},250)}});
let bqT;$('#q').oninput=e=>{
  const q=e.target.value.trim();
  if(S.view!=='arbol'){$('#res').innerHTML='';S.bq=q;clearTimeout(bqT);bqT=setTimeout(render,250);return}
  $('#res').innerHTML=q.length<2?'':findPeople(q,12)
    .map(i=>`<div data-pick="${i}">${esc(nm(i))} <small class="sub">${life(i)}</small></div>`).join('');pintaDudosas()
};
$('#res').onclick=e=>{const i=e.target.closest('[data-pick]')?.dataset.pick;if(!i)return;showPerson(i);$('#res').innerHTML='';$('#q').value='';render()};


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

/* ---------- arranque ---------- */
function start(){S.view='arbol';S.sel=null;render()}
function welcome(){
  const on=S.dir&&!S.sample;
  $('#stage').innerHTML=on?`<div class="big"><div class="pill logo">Nuestro árbol</div><h1>Conectado a Google Drive</h1>
  <p class="sub">La carpeta «Arbol familiar» está lista, pero aún no hay ningún árbol. Importa el fichero GEDCOM para empezar.</p>
  <p class="sub" style="font-size:13px;max-width:480px">${S.vacia?'<b>Esta cuenta ve la carpeta vacía.</b> Casi seguro Drive ha metido «Arbol familiar» en <b>Spam</b>: abre Drive → menú ≡ → <b>Spam</b> → «Arbol familiar» → ⋮ → <b>No es spam</b>, y vuelve a entrar aquí.<br>':''}${esc(S.diag||'')}<br><span style="font-size:12px">Cuenta: ${esc(((($('#pmenu div')||{}).innerHTML)||'?').replace(/<br>/g,' · '))}</span></p>
  ${S.vacia?'':'<button class="b" data-act="importar">Importar GEDCOM</button>'}</div>`
  :`<div class="big"><div class="pill logo">Nuestro árbol</div><h1>Bienvenidos</h1>
  <p class="sub">Aquí iréis completando vuestro árbol genealógico y guardando los documentos de cada persona.</p>
  <button class="b" data-act="drive">Entrar con Google</button><button class="b o" id="demo">Probar con un árbol de ejemplo</button><p><a href="#" data-act="ayuda">${ic('help-circle-outline')} Cómo funciona</a></p></div>`;
  if(!on)$('#demo').onclick=()=>{loadSample();setTree(parseGed(sampleGed()));start()};
}
async function init(){
  if(localStorage.drive){
    try{const k=JSON.parse(localStorage.tok||'null');if(k&&k.e>Date.now()){TOKEN=k.t;busy('Conectando con tu Drive…');try{return await openDrive2()}finally{busy(false)}}}catch{}
    $('#stage').innerHTML=`<div class="big"><div class="pill logo">Nuestro árbol</div><h1>Bienvenidos de nuevo</h1><button class="b" data-act="drive">Continuar con Google</button></div>`;return}
  welcome();
}

/* ---------- ejemplo (datos inventados) ---------- */
const DEMO_HIST={
  I5:[{fecha:'1952',lugar:'Sevilla',titulo:'Una boda en la Macarena',texto:'José y María se casaron en la parroquia del barrio. Según el acta, él era albañil y ella trabajaba en una fábrica de tejidos.',fuentes:['acta-matrimonio-1952.svg']}],
  I9:[{fecha:'1900',lugar:'Sevilla',titulo:'Bautizado a los pocos días',texto:'La partida de bautismo de Francisco recoge a sus padres y a sus padrinos.',fuentes:['partida-bautismo-1900.svg']}],
  I12:[{fecha:'1930',lugar:'Carmona',titulo:'Una casa en la calle Real',texto:'El padrón municipal la sitúa viviendo con sus padres y tres hermanos.',fuentes:['padron-carmona-1930.svg']}],
  I3:[{fecha:'1985',lugar:'Sevilla',titulo:'Primer trabajo',texto:'Antonio empezó a trabajar en el taller de su padre.',fuentes:[]}]
};
function demoDoc(titulo,lineas,md){
  const t=lineas.map((l,i)=>`<text x="60" y="${190+i*46}" font-size="28" fill="#4a3b26" font-family="'Segoe Script','Brush Script MT','Snell Roundhand',cursive">${esc(l)}</text>`).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="860" viewBox="0 0 640 860"><defs><filter id="n"><feTurbulence baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .4 0 0 0 0 .25 0 0 0 .12 0"/></filter></defs><rect width="640" height="860" fill="#e7d9b8"/><rect width="640" height="860" filter="url(#n)"/><rect x="18" y="18" width="604" height="824" fill="none" stroke="#b9a578" stroke-width="2"/><text x="320" y="110" text-anchor="middle" font-size="26" fill="#5a4630" font-family="Georgia,serif">${esc(titulo)}</text>${t}<text x="320" y="820" text-anchor="middle" font-size="14" fill="#8a7650" font-family="sans-serif">Documento de ejemplo (inventado)</text></svg>`;
  return{url:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),type:'image/svg+xml',md};
}
function loadSample(){
  S.sample=S.demo=true;S.dir=null;S.hist=DEMO_HIST;
  const D=(name,ids,titulo,lineas,md)=>({name,ids,title:md.match(/^# (.+)/)?.[1]||'',demo:demoDoc(titulo,lineas,md)});
  S.D=[
    D('acta-matrimonio-1952.svg',['I5','I6'],'Acta de matrimonio',['En Sevilla, a doce de abril','de mil novecientos cincuenta y dos,','contrajeron matrimonio José','Rodríguez Martín, albañil, y','María García Ruiz, obrera','textil, ante el párroco de la','Macarena.'],'# Una boda en la Macarena\n\nActa parroquial de matrimonio. Recoge la fecha, el oficio de los dos contrayentes y la parroquia donde se casaron.\n\nEn Sevilla, a doce de abril de mil novecientos cincuenta y dos, contrajeron matrimonio José Rodríguez Martín, albañil, y María García Ruiz, obrera textil, ante el párroco de la Macarena.'),
    D('certificado-defuncion-2010.svg',['I5'],'Certificado de defunción',['Registro Civil de Sevilla','José Rodríguez Martín','falleció en Sevilla el','tres de marzo de dos mil diez.'],'# El final de una vida de trabajo\n\nCertificado de defunción de José Rodríguez Martín. Confirma el lugar y el año de su fallecimiento.\n\nRegistro Civil de Sevilla. José Rodríguez Martín falleció en Sevilla el tres de marzo de dos mil diez.'),
    D('partida-bautismo-1900.svg',['I9','I17','I18'],'Partida de bautismo',['En la parroquia de San Bernardo','fue bautizado un niño de pocos','días, al que se puso por nombre','Francisco, hijo de Juan','Rodríguez Gil y de Ana Torres','Molina.'],'# Bautizado a los pocos días\n\nPartida de bautismo de Francisco Rodríguez Torres. Nombra a sus padres, Juan y Ana, y confirma que nació en 1900.\n\nEn la parroquia de San Bernardo fue bautizado un niño de pocos días, al que se puso por nombre Francisco, hijo de Juan Rodríguez Gil y de Ana Torres Molina.'),
    D('padron-carmona-1930.svg',['I12'],'Padrón municipal',['Calle Real, número 14','Isabel Ruiz Navarro, 19 años','Padres y tres hermanos','Carmona, 1930'],'# Una casa en la calle Real\n\nHoja del padrón municipal de Carmona. Isabel aparece en casa de sus padres junto a tres hermanos.\n\nCalle Real, número 14. Isabel Ruiz Navarro, 19 años. Padres y tres hermanos.'),
    D('escaneo-001.svg',[],'Partida de bautismo',['En Sevilla, parroquia de San','Bernardo, fue bautizada una','niña a la que se puso por','nombre Dolores, hija de','Miguel Martín Lara y de','Remedios Vega Ortiz.'],'# Una niña llamada Dolores\n\nPartida de bautismo. Menciona a Dolores y a sus padres, Miguel y Remedios.\n\nEn Sevilla, parroquia de San Bernardo, fue bautizada una niña a la que se puso por nombre Dolores, hija de Miguel Martín Lara y de Remedios Vega Ortiz.'),
    D('carta-antigua.svg',[],'Carta',['Querida hermana:','Te escribo desde Córdoba','para decirte que ya llegamos','todos bien…'],'# Una carta desde Córdoba\n\nCarta familiar sin fecha. No se ve a quién va dirigida.\n\nQuerida hermana: te escribo desde Córdoba para decirte que ya llegamos todos bien…')
  ];
  S.prop=[
    {persona:'I10',campo:'VINCULAR',valor:'I10,I19,I20',fuente:'Documentos/escaneo-001.svg',cita:'Dolores, hija de Miguel Martín Lara y de Remedios Vega Ortiz',region:{x:.07,y:.35,w:.86,h:.15},motivo:'La partida nombra a Dolores y a sus dos padres, Miguel y Remedios.'},
    {persona:'I10',campo:'BIRT.PLAC',valor:'Sevilla',fuente:'Documentos/escaneo-001.svg',cita:'En Sevilla, parroquia de San Bernardo, fue bautizada',region:{x:.07,y:.185,w:.86,h:.1},motivo:'La partida indica que fue bautizada en la parroquia de San Bernardo, en Sevilla.'}
  ];
}

function sampleGed(){
  const P=[[1,'Pablo','Rodríguez Peña','M'],[2,'Lucía','Rodríguez Peña','F'],
  [3,'Antonio','Rodríguez García','M','1960','Sevilla'],[4,'Carmen','Peña López','F','1963','Córdoba'],
  [5,'José','Rodríguez Martín','M','1930','Sevilla','2010','Sevilla'],[6,'María','García Ruiz','F','1934','Sevilla'],
  [7,'Manuel','Peña Gómez','M','1936','Córdoba','2015'],[8,'Juana','López Díaz','F','1938'],
  [9,'Francisco','Rodríguez Torres','M','1900','Sevilla','1975'],[10,'Dolores','Martín Vega','F','1905','','1990'],
  [11,'Pedro','García Soto','M','1908'],[12,'Isabel','Ruiz Navarro','F','1911','Carmona','1999'],
  [13,'Rafael','Peña Cano','M','1905','Córdoba','1980'],[14,'Josefa','Gómez Luque','F'],
  [15,'Luis','López Mora','M','1912'],[16,'Rosario','Díaz Prieto','F','1915'],
  [17,'Juan','Rodríguez Gil','M','1870','','1940'],[18,'Ana','Torres Molina','F','1875','','1950'],
  [19,'Miguel','Martín Lara','M','1880'],[20,'Remedios','Vega Ortiz','F'],
  [21,'Pilar','Peña López','F','1960','Córdoba'],[22,'Luis','Peña López','M','1966'],[23,'Elena','Rodríguez García','F','1965','Sevilla']];
  const F=[[3,4,[1,2]],[5,6,[3,23]],[7,8,[4,21,22]],[9,10,[5]],[11,12,[6]],[13,14,[7]],[15,16,[8]],[17,18,[9]],[19,20,[10]]];
  let t='0 HEAD\n1 CHAR UTF-8\n';
  for(const[i,g,s,x,b,bp,d,dp]of P){
    t+=`0 @I${i}@ INDI\n1 NAME ${g} /${s}/\n1 SEX ${x}\n`;
    if(b)t+=`1 BIRT\n2 DATE ${b}\n${bp?`2 PLAC ${lugarFull(bp)}\n`:''}`;
    if(d)t+=`1 DEAT\n2 DATE ${d}\n${dp?`2 PLAC ${lugarFull(dp)}\n`:''}`;
    F.forEach(([h,w,c],k)=>{if(c.includes(i))t+=`1 FAMC @F${k+1}@\n`;if(h===i||w===i)t+=`1 FAMS @F${k+1}@\n`});
  }
  F.forEach(([h,w,c],k)=>t+=`0 @F${k+1}@ FAM\n1 HUSB @I${h}@\n1 WIFE @I${w}@\n${c.map(x=>`1 CHIL @I${x}@\n`).join('')}`);
  return t+'0 TRLR\n';
}

/* comprobación: abrir index.html#test y mirar la consola */
if(location.hash==='#test'){
  const r=parseGed(sampleGed());S.recs=r;index();S.root='I1';
  console.assert(Object.keys(S.indi).length===23,'23 personas');
  console.assert(Object.keys(genMap()).length===20,'20 antepasados');
  console.assert(ser(r[1],0)===ser(parseGed(ser(r[1],0))[0],0),'ida y vuelta');
  console.assert(toGed('12/03/1921')==='12 MAR 1921'&&fromGed('12 MAR 1921')==='12/03/1921'&&toGed('h. 1900')==='ABT 1900','fechas');
  console.assert(parseGed('0 @I1@ INDI\n1 NOTE a\n2 CONT b\n2 CONC c\n')[0].kids[0].val==='a\nbc','CONT/CONC');
  console.assert(parents('I3')[0]==='I5'&&parents('I1')[0]==='I3','padres posicionales');
  const ged=(n,b)=>parseGed(`0 HEAD\n0 @I1@ INDI\n1 NAME Pablo /Rodríguez Peña/\n1 BIRT\n2 DATE 1998\n1 FAMC @F1@\n0 @I2@ INDI\n1 NAME ${n}\n1 SEX ${b}\n1 FAMS @F1@\n0 @F1@ FAM\n1 ${b==='M'?'HUSB':'WIFE'} @I2@\n1 CHIL @I1@\n0 TRLR\n`);
  setTree(ged('José Luis /Rodríguez/','M'));const r1=mergeGed(ged('Concepción /Peña/','F')),jo=Object.keys(S.indi).find(i=>/Pablo/.test(nm(i)));
  console.assert(Object.keys(S.indi).length===3&&r1.merged===1,'une dos ficheros: 3 personas');
  console.assert(parents(jo).every(Boolean)&&Object.keys(S.fam).length===1,'Pablo con padre y madre en una sola familia');
  const ant=mergeGed(parseGed('0 HEAD\n0 @I1@ INDI\n1 NAME Antonio /Rodríguez/\n1 SEX M\n0 TRLR\n'));
  const padre=parents(jo)[0],aId=Object.keys(S.indi).find(i=>/Antonio/.test(nm(i)));
  console.assert(ant.added===1&&loose().length===1,'tatarabuelo suelto');
  linkParent(padre,aId);console.assert(parents(padre)[0]===aId&&loose().length===0,'vinculado como padre');
  console.log('tests ok');S.recs=[];S.indi={};S.fam={};
}
init();
