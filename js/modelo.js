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

