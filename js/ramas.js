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
