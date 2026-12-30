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

