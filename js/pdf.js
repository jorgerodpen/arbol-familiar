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
