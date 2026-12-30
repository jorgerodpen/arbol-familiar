/* ---------- abanico ---------- */
const P=(r,a)=>[(r*Math.sin(a*Math.PI/180)).toFixed(1),(-r*Math.cos(a*Math.PI/180)).toFixed(1)];
const sector=(r1,r2,a1,a2)=>`M${P(r2,a1)}A${r2} ${r2} 0 0 1 ${P(r2,a2)}L${P(r1,a2)}A${r1} ${r1} 0 0 0 ${P(r1,a1)}Z`;
const QC=['#e6dac0','#cfe4c6','#cddbe8','#efd2d2'],SPAN=240,R0=58,RW=92;
function fanSvg(){
  const N=S.gens,DU=dudosas();let out='',txt='',bad='',gmax=2;const pts=[];
  const walk=(id,g,k)=>{
    if(!id||g>N)return;
    gmax=Math.max(gmax,g);
    const n=1<<(g-1),a1=-SPAN/2+SPAN*k/n,a2=a1+SPAN/n,am=(a1+a2)/2;
    const r1=R0+(g-2)*RW,r2=r1+RW,rm=(r1+r2)/2,aw=(a2-a1)*Math.PI/180*rm;
    const q=Math.min(3,Math.floor((am+SPAN/2)/(SPAN/4))),col=g===2?'#ebe5d8':QC[q];
    {const y=+(get(S.indi[id],'BIRT.DATE')||'').match(/\d{4}/)?.[0];if(y)pts.push([rm,y])}
    const off=S.rama&&ramas()[S.rama==='pat'?'mat':'pat'].has(id);out+=`<g class="sec ${id===S.sel?'sel':''}${off?' off':''}" data-id="${id}"><title>${esc(nm(id))} ${life(id)} · ${NIVEL[nivel(id)]}</title><path d="${sector(r1,r2,a1,a2)}" fill="#f4f2ed" stroke="none"/><path d="${sector(r1,r2,a1,a2)}" fill="${DU.has(id)?'#f0b9a6':col}" fill-opacity="${DU.has(id)?.85:S.pruebas&&nivel(id)<2?.18:Math.max(.45,.95-.08*g)}"${DU.has(id)?' stroke="#c2410c" stroke-width="2.5"':S.pruebas&&nivel(id)<2?' stroke="#c2410c" stroke-dasharray="3 3" stroke-width="1"':''}/></g>`;
    /* el texto va aparte y encaja en la casilla: se prueba con 3 líneas, 2 líneas o 1 */
    const[gv,sv]=split(id),ws=gv.split(' ').filter(Boolean),w2=sv.split(' ')[0]||'',yl='',w1=ws[0]||'';
    const fit=len=>Math.min(13,(RW-16)/(.56*Math.max(len,1)));
    const mk=(ls,y)=>{const l=[...ls,w2,y].filter(Boolean);return[l,fit(Math.max(...l.map(t=>t===y?t.length*.8:t.length))),true]};
    const cand=[[ws,yl],[ws,''],[[ws.join(' ')],''],[[w1],yl],[[w1],'']].map(([l,y])=>mk(l,y));
    const o=cand.find(x=>x[1]>=6.5&&aw>=x[0].length*x[1]*1.25);
    const sw=sv.split(' ').filter(Boolean),sl=sw.length===2?sw:sw.length?[sv]:[];
    /* con zoom se ven los dos apellidos: segunda versión del texto (más pequeña) que solo se muestra cuando, ya ampliada, se lee bien */
    const od=sw.length>1&&[ws,[ws.join(' ')],[w1]].map(l=>{const L=[...l,...sl].filter(Boolean);return[L,fit(Math.max(...L.map(s=>s.length)))]}).find(x=>x[1]>=4&&aw>=x[0].length*x[1]*1.25);
    const tx=(ls,fs,c)=>{const rot=am-90+(am<0?180:0);return`<text class="${c}" transform="translate(${P(rm,am)}) rotate(${rot})" text-anchor="middle" data-fs="${fs.toFixed(1)}" font-size="${fs.toFixed(1)}"${off?' opacity=".2"':''}${c==='det'?' style="display:none"':''}>${ls.map((s,i)=>`<tspan x="0" dy="${i?'1.2em':(.35-(ls.length-1)*.6).toFixed(2)+'em'}">${esc(s)}</tspan>`).join('')}</text>`};
    /* sectores muy finos: no cabe ni el nombre corto, así que se escribe entero con letra pequeña y solo se ve al acercar (zoom) */
    const oz=!o&&!od&&(()=>{const L=[...ws,...sw].filter(Boolean);if(!L.length)return null;const fs=Math.min(fit(Math.max(...L.map(t=>t.length))),aw/(L.length*1.25));return fs>=.9?[L,fs]:null})();
    if(oz)txt+='<text class="bas" data-fs="0" style="display:none"></text>'+tx(oz[0],oz[1],'det');
    if(o||od)txt+=(o?tx(o[0],o[1],'bas'):'<text class="bas" data-fs="0" style="display:none"></text>')+(od?tx(od[0],od[1],'det'):'');
    const nb=sibsAll(id).length,nbt=sibsAll(id).filter(tentP).length;
    if(nb&&Math.max(aw,(r2-r1))>=18&&aw>=18){const[bx,by]=P(r2-1,am);bad+=`<g class="bad" data-act="sibs" data-id2="${id}"><title>${nb} hermano${nb>1?'s':''}${nbt?` (${nbt} sin confirmar *)`:''}: pulsa para verlos</title><circle cx="${bx}" cy="${by}" r="9"${nbt?' style="stroke:#c2410c;stroke-width:2.5"':''}/><text x="${bx}" y="${by}">+${nb}</text></g>`}
    const[f,m]=parents(id);walk(f,g+1,2*k);walk(m,g+1,2*k+1);
  };
  if(famc(S.root)){const[a,b]=parents(S.root);walk(a,2,0);walk(b,2,1)}
  const R=R0+(N-1)*RW,c0=sibs(S.root),n0=c0.length,cols=n0>3?Math.ceil(n0/2):n0,rows=n0>3?2:1,rr=Math.min(28,(n0>3?46:R0-6)/cols);
  const centro=c0.map((id,i)=>{
    const r=Math.floor(i/cols),c=i%cols,inRow=Math.min(cols,n0-r*cols),x=(c-(inRow-1)/2)*2*rr,y=rows===1?0:(r-.5)*2*rr;
    return `<g class="sec ${id===S.sel?'sel':''}" data-id="${id}"><title>${esc(nm(id))}</title><circle cx="${x}" cy="${y}" r="${rr-1}" fill="${id===S.root?'#fff':'#f6f3ea'}" stroke="#d9d2bf" stroke-width="1.5" style="cursor:pointer"/><text x="${x}" y="${y+(rr>20?6:4)}" text-anchor="middle" font-size="${rr>20?18:rr>12?12:9}" style="font-family:var(--serif);fill:#3b372d;pointer-events:none">${esc(ini(id))}</text></g>`}).join('');
  /* nombre bajo el centro: en dos líneas si hay varios hermanos, y con un borde claro para que se lea aunque toque el abanico */
  const lin=n0>3?[`${split(S.root)[0]} y ${n0-1} hermanos`]:[c0.map(i=>split(i)[0]).join(' y '),split(c0[0])[1]].filter(Boolean),
    etiqueta=lin.map((t,k)=>`<tspan x="0" dy="${k?16:0}">${esc(t)}</tspan>`).join('');
  const[eraR,era]=S.era?eraSvg(pts,R0+(gmax-1)*RW):['',''];
  return{html:eraR+centro+`<text text-anchor="middle" y="${R0+18}" font-size="13" style="fill:#4f4a40;pointer-events:none;paint-order:stroke;stroke:#f4f2ed;stroke-width:5px;stroke-linejoin:round">${etiqueta}</text>`+out+`<g class="lab">${txt}</g>${era}<g>${bad}</g>`,R};
}
/* Escala de años: marcas cada 50 años (…1900, 1950, 2000…) sobre los anillos, según el año de nacimiento de las personas que se ven.
   Cada anillo es una generación, no un año fijo: la posición de cada marca sale de una recta (mínimos cuadrados) año~radio con vuestras fechas. Se dibuja dentro del abanico, así que escala con el zoom. */
function eraSvg(pts,R){  /* devuelve [círculos completos (van debajo del árbol), años (van encima)] */  /* R = borde exterior de la última fila dibujada (con o sin fechas) */
  if(!pts.length)return ['',''];
  const ys=pts.map(p=>p[1]),lo=Math.min(...ys),hi=Math.max(...ys),n=pts.length,mr=pts.reduce((s,p)=>s+p[0],0)/n,my=ys.reduce((s,y)=>s+y,0)/n;
  let sl=pts.reduce((s,p)=>s+(p[0]-mr)*(p[1]-my),0)/(pts.reduce((s,p)=>s+(p[0]-mr)**2,0)||1);  /* años por unidad de radio (negativo: más lejos = más antiguo) */
  sl=Math.max(-45/RW,Math.min(-15/RW,sl>=0||!isFinite(sl)?-30/RW:sl));
  const rad=y=>mr+(y-my)/sl,out=[],rings=[];
  const yOut=my+(R-mr)*sl;  /* año estimado en el borde exterior: las filas sin fechas también cuentan */
  for(let y=Math.floor(Math.min(lo,yOut)/50)*50;y<=Math.ceil(hi/50)*50;y+=50){
    const r=rad(y);if(r<R0-RW*.4||r>R+RW*.3)continue;
    const a=SPAN/2,[x1,y1]=P(r,-a),[x2,y2]=P(r,a),[lx,ly]=P(r,a+7),[mx,my2]=P(r,-a-7);
    const lab=(x,yy,anc)=>`<text x="${x}" y="${(+yy+4).toFixed(1)}" text-anchor="${anc}" font-size="12" style="fill:#6b6454;paint-order:stroke;stroke:#f4f2ed;stroke-width:4px;stroke-linejoin:round">${y}</text>`;
    out.push(`<g style="pointer-events:none"><title>Hacia ${y}: año aproximado de nacimiento en este anillo</title>${lab(lx,ly,'start')}${lab(mx,my2,'end')}</g>`);rings.push(`<circle r="${r.toFixed(1)}" fill="none" stroke="#6b6454" stroke-opacity=".4" stroke-width="1" stroke-dasharray="2 5" style="pointer-events:none"/>`);
  }
  return [`<g class="era">${rings.join('')}</g>`,`<g class="era">${out.join('')}</g>`];
}
function vArbol(){
  const{html,R}=fanSvg(),st=$('#stage');
  st.innerHTML=`<svg id="svg"><g id="gz">${html}</g></svg>`;
  $('#gens').innerHTML=[2,3,4,5,6,7,8,9,10,11,12].map(n=>`<option value="${n}" ${n==S.gens?'selected':''}>${n} generaciones</option>`).join('');
  const sig=R+'/'+S.root;
  if(!S.vz||S.vz.sig!==sig){const W=st.clientWidth,H=st.clientHeight;let k=Math.min(W/(2*R)*.95,H/(1.5*R)*.88),x=W/2,y=H/2+.25*R*k;
    try{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;st.querySelectorAll('#gz .sec').forEach(g=>{const b=g.getBBox();x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.width);y1=Math.max(y1,b.y+b.height)});
      const mt=84,mb=104,mx=24,w=x1-x0,h=y1-y0;if(w>0&&h>0&&W>0&&H>0){k=Math.min((W-2*mx)/w,(H-mt-mb)/h,4);x=W/2-(x0+w/2)*k;y=mt+(H-mt-mb)/2-(y0+h/2)*k}}catch{}
    S.vz={k,x,y,R,sig}}
  applyZ();
}
function applyZ(){const g=$('#gz');if(!g)return;g.setAttribute('transform',`translate(${S.vz.x} ${S.vz.y}) scale(${S.vz.k})`);$('#zp').textContent=Math.round(S.vz.k*100)+'%';document.querySelectorAll('.mk').forEach(m=>m.setAttribute('transform',`translate(${m.dataset.x} ${m.dataset.y}) scale(${1/S.vz.k})`));document.querySelectorAll('#gz text.bas').forEach(t=>{const d=t.nextElementSibling,dd=!!d&&d.classList.contains('det')&&d.dataset.fs*S.vz.k>=(+d.dataset.fs<4?6:8);if(d&&d.classList.contains('det'))d.style.display=dd?'':'none';t.style.display=dd||t.dataset.fs*S.vz.k<6?'none':''})}
addEventListener('resize',()=>{if(S.view==='arbol'&&S.vz){S.vz=null;vArbol()}});
function clampZ(){const z=S.vz,st=$('#stage');if(z.R==='map'||!st)return;const W=st.clientWidth,H=st.clientHeight;/* el centro puede salirse de la pantalla tanto como el radio del dibujo, para poder acercarse a cualquier esquina; siempre queda a la vista un trozo */const r=Math.max(0,(+z.R||0)*z.k-80);z.x=Math.max(-r,Math.min(W+r,z.x));z.y=Math.max(-r,Math.min(H+r,z.y))}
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

