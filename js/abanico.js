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
