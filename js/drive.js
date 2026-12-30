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

