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


