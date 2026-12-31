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
