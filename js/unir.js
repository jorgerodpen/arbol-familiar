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

