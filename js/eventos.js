/* ---------- eventos ---------- */
/* el aviso de «ya hay un análisis» se lee siempre de Drive (sin la copia en memoria del id), para que desaparezca en cuanto el candado se borra */
const enCurso=async()=>{S.dir?._fc?.delete('pasada-en-curso.json');const x=await readJson('pasada-en-curso.json',null);return x&&Date.now()-new Date(x.latido||x.desde)<(x.latido?10*6e4:3*36e5)?x:null};
document.addEventListener('click',async e=>{
  const t=e.target;
  if(!t.closest('#nvMas'))$('#mas').style.display='none';
  if(!t.closest('#menuw'))$('#menu').style.display='none';if(!t.closest('#pw'))$('#pmenu').style.display='none';
  const vb=t.closest('[data-view]');
  if(vb){S.view=vb.dataset.view;S.place=null;S.sel=null;if(S.dir&&S.dir.id){if(Date.now()-(S.scanT||0)>30000){busy('Cargando…');try{await scan()}finally{busy(false)}}}else if(S.dir)await scan();return render()}
  const tb=t.closest('[data-tab]');if(tb){S.tab=tb.dataset.tab;S.link=null;return renderPanel()}
  const a=t.closest('[data-act]');
  if(a){
    const i=+a.dataset.i,act=a.dataset.act;
    if(act==='pmenu'){const m=$('#pmenu');m.style.display=m.style.display==='block'?'none':'block';return}
    if(act==='salir')return salir();
    if(act==='menu'){const m=$('#menu');m.style.display=m.style.display==='block'?'none':'block';return}
    if(act==='ayuda')return ayuda();
    if(act==='importar')return $('#fImp').click();
    if(act==='cambiar'){delete localStorage.tok;CAMBIAR=true;return openDrive().catch(e=>toast(e.message)).finally(()=>CAMBIAR=false)}
    if(act==='drive'||act==='entrar')return openDrive().catch(e=>toast(e.message));
    if(act==='cerrar'){S.sel=null;S.place=null;return render()}
    if(act==='zin')return S.lmap&&S.view==='lugares'?S.lmap.zoomIn():zoomAt(1.25,innerWidth/2,innerHeight/2);
    if(act==='imprimir')return imprime();
    if(act==='vista'){S.clasico=!S.clasico;S.vz=null;return render()}
    if(act==='pruebas'){S.pruebas=!S.pruebas;return render()}
    if(act==='era'){S.era=!S.era;return render()}
    if(act==='guia'){const w=/Win/.test(navigator.platform),R='https://raw.githubusercontent.com/jorgerodpen/arbol-familiar/main/ia/app/',
      t=w?`@echo off\r\npowershell -NoExit -Command "irm ${R}instalar.ps1 | iex"\r\n`:`#!/bin/bash\ncurl -fsSL ${R}instalar.sh | bash\necho; read -n1 -p "Pulsa una tecla para cerrar"\n`,
      l=document.createElement('a');l.href=URL.createObjectURL(new Blob([t]));l.download=w?'Instalar-IA-arbol.bat':'Instalar-IA-arbol.command';l.click();
      toast(w?'Ábrelo con doble clic desde Descargas. Antes: Drive para escritorio con la carpeta sincronizada.':'Ábrelo desde Descargas (clic derecho → Abrir). Antes: Drive para escritorio con la carpeta sincronizada.');return}
    if(act==='pasada'||act==='tdoc'||act==='chrome'){if(!S.dir||S.sample)return toast('Para esto entra primero con Google');if(act==='chrome'&&!confirm('Necesitas Chrome con la extensión de Claude y estar delante: la IA te preguntará lo que necesite y no inicia sesión por ti. Dura cerca de una hora y gasta bastante de tu plan. ¿Seguir?'))return;
      const x=await enCurso();if(x)return toast(`Ya hay un análisis en curso (${x.quien}, desde las ${String(x.desde).slice(11,16)}). Espera a que acabe.`);
      const d=S.D[S.vi];location.href='arbolfamiliar://'+(act==='chrome'?'chrome':act==='tdoc'&&d?'doc/'+encodeURIComponent(d.name):'analizar');toast('Si no se abre nada, instálalo primero: Más → Instalar la IA de análisis en mi ordenador');return}
    if(act==='mas'){const m=$('#mas'),ar=S.view==='arbol'&&S.root;m.innerHTML=`<button data-view="prog">Progreso</button><button data-act="pasada">Lanzar la IA de análisis en este ordenador</button><button data-act="chrome">Buscar documentos en línea con Chrome</button><button data-act="guia">Instalar la IA de análisis en mi ordenador</button>${ar?`<button data-act="pruebas">${S.pruebas?ic('checkmark-outline')+' ':''}Resaltar lo que falta por demostrar</button><button data-act="era">${S.era?ic('checkmark-outline')+' ':''}Escala de años en el árbol</button>`:''}`;m.style.display=m.style.display==='flex'?'none':'flex';return}
    if(act==='zout')return S.lmap&&S.view==='lugares'?S.lmap.zoomOut():zoomAt(.8,innerWidth/2,innerHeight/2);
    if(act==='exportar'){const u=URL.createObjectURL(new Blob([exportText()],{type:'text/plain'})),l=document.createElement('a');l.href=u;l.download='arbol.ged';l.click();return}
    if(act==='raiz'){setRoot(S.sel);S.view='arbol';return render()}
    if(act==='goroot'){goTo(i);return render()}
    if(act==='goback'){goTo(S.pi-1);return render()}
    if(act==='goforward'){goTo(S.pi+1);return render()}
    if(act==='unstage'){const n=S.D[i].name;S.stage[n]=(S.stage[n]||[]).filter(x=>x!==a.dataset.p);$('#dgrid').innerHTML=dGrid();thumbs();return}
    if(act==='sibs'){S.sel=a.dataset.id2;S.tab='fam';S.link=null;return renderPanel()}
    if(act==='borrar'){
      const id=S.sel;if(!confirm(`¿Borrar a «${nm(id)}» del árbol?\n\nSus parentescos se quitan y sus documentos quedan sin vincular a esta persona (los documentos no se borran). Esto no se puede deshacer.`))return;
      const n=nm(id);deletePerson(id);await save();S.tab='hist';toast(`Borrado: ${n}${S.demo?' (solo en el ejemplo)':''}`);return render();
    }
    if(act==='guardar'){
      const n=S.indi[S.sel],v=k=>$('#'+k).value.trim();
      for(const[k,p,f]of[['e1','BIRT.DATE',toGed],['e2','BIRT.PLAC',x=>x],['e3','DEAT.DATE',toGed],['e4','DEAT.PLAC',x=>x]])
        if(f(v(k))!==get(n,p))set(n,p,f(v(k)));
      const nn=`${v('e6')} /${v('e7')}/`;if(nn!==get(n,'NAME').replace(/\s+/g,' ').trim())set(n,'NAME',nn);
      if(v('e8')!==get(n,'SEX'))v('e8')?set(n,'SEX',v('e8')):n.kids=n.kids.filter(k=>k.tag!=='SEX');
      if(v('e5'))n.kids.push({tag:'NOTE',val:'Familia: '+v('e5'),kids:[]});
      S.tab='hist';await save();toast(S.demo?'Cambiado (solo en el ejemplo)':'Guardado');return render();
    }
    if(act==='add'){S.add=S.add===a.dataset.rel?null:a.dataset.rel;S.link=null;return renderPanel()}
    if(act==='addno'){S.add=null;return renderPanel()}
    if(act==='addok'){
      const v=k=>($('#'+k)?.value||'').trim();if(!v('a1')&&!v('a2'))return toast('Escribe al menos un nombre o un apellido');
      const x=addRelative(S.sel,S.add,{given:v('a1'),sur:v('a2'),sex:v('a3'),date:v('a4'),plac:v('a5')});if(!x)return;
      S.add=null;S.vz=null;await save();toast(`Añadido: ${nm(x)}${S.demo?' (solo en el ejemplo)':''}`);return render();
    }
    if(act==='lk'){S.link=a.dataset.m;S.add=null;return renderPanel()}
    if(act==='dolink'){
      const id=$('#lkin').dataset.pid;if(!S.indi[id])return toast('Elige una persona de la lista que aparece al escribir');const m=[0,id];
      if(S.link==='unir'){
        if(m[1]===S.sel)return toast('Es la misma ficha');
        if(!confirm(`¿Unir «${nm(m[1])}» con «${nm(S.sel)}» en una sola ficha?`))return;
        mergePersons(S.sel,m[1]);
      }else linkParent(S.sel,m[1]);
      S.link=null;S.vz=null;await save();return render();
    }
    if(act==='fte'){S.frj=i;render();return setTimeout(()=>$('#frj')?.focus(),0)}
    if(act==='fcancela'){S.frj=null;return render()}
    if(act==='rama'){S.rama=!S.rama?'pat':S.rama==='pat'?'mat':'';S.dpage=0;return render()}
    if(act==='fte2'){
      const e=($('#frj')?.value||'').trim();busy('Guardando…');
      try{const x=S.fte[i];x.estado='consultada';x.fecha=new Date().toISOString().slice(0,10);if(e){x.nota=e;x.revisada=false}S.frj=null;await saveFte();return render()}finally{busy(false)}
    }
    if(act==='nodup'){S.ndp=pairKey(a.dataset.a,a.dataset.b);render();return setTimeout(()=>$('#ndc')?.focus(),0)}
    if(act==='ndcancela'){S.ndp=null;return render()}
    if(act==='nodup2'){const e=($('#ndc')?.value||'').trim(),x=a.dataset.a,y=a.dataset.b;S.rv=S.rv||{};(S.rv.nodup=S.rv.nodup||[]).push(pairKey(x,y));if(e)(S.rv.notas=S.rv.notas||[]).push({par:[x,y],nombres:[nm(x),nm(y)],nota:e,fecha:new Date().toISOString().slice(0,10),revisada:false});S.ndp=null;await saveRv();return render()}
    if(act==='dupdel'){const gr=(dupDocs()[+a.dataset.i]||[]).filter(n=>S.D.some(d=>d.name===n));if(gr.length<2)return;const keep=gr.find(n=>!/\s\(\d+\)(\.[^.]+)?$/.test(n))||gr.find(n=>S.D.find(d=>d.name===n).title)||gr[0],del=gr.filter(n=>n!==keep);/* se queda el original: la copia es la que lleva «(1)», «(2)»… */
      if(!confirm(`Se queda «${keep}» y «${del.join('», «')}» va a la papelera de Drive (se puede recuperar). ¿Borrar?`))return;
      busy('Borrando la copia…');try{const dir=await dirOf(['Documentos']),K=S.D.find(d=>d.name===keep);
        for(const n of del){const x=S.D.find(d=>d.name===n);for(const id of x.ids)if(!K.ids.includes(id))K.ids.push(id);await g(`${API}/${(await dir.getFileHandle(n)).id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({trashed:true})});S.D=S.D.filter(d=>d.name!==n)}
        await saveVinc();
        /* las citas a la copia pasan al original (indicios, fuentes, propuestas, aceptadas, descargas y Pistas.md) */
        const rep=s=>del.reduce((r,n)=>r.split(n).join(keep).split(JSON.stringify(n).slice(1,-1)).join(JSON.stringify(keep).slice(1,-1)),s);
        for(const f of ['indicios.json','fuentes.json','propuestas.json','aceptadas.json','descargas.json','Pistas.md']){const fl=await readFile(S.dir,f);if(!fl)continue;const s=await fl.text(),r=rep(s);if(r!==s)await writeFile(S.dir,f,r)}
        for(const k of ['ind','fte','prop','acep'])if(S[k])S[k]=JSON.parse(rep(JSON.stringify(S[k])));
        toast('Copia en la papelera de Drive')}catch(e){toast('No se pudo borrar: '+(e.message||e))}busy('');return render()}
    if(act==='avok'){S.rv=S.rv||{};(S.rv.ok=S.rv.ok||[]).push(a.dataset.k);await saveRv();return render()}
    if(act==='unir2'){mergePersons(a.dataset.a,a.dataset.b);S.vz=null;await save();toast('Fichas unidas');return render()}
    if(act==='dsel'){S.dsel=!S.dsel;S.dpick=new Set();return render()}
    if(act==='dpickall'){S.dpick=new Set(pendientes().map(d=>d.name));$('#dbar').innerHTML=dBar();$('#dgrid').innerHTML=dGrid();thumbs();return}
    if(act==='tmulti'){if(!S.dir||S.sample)return toast('Para esto entra primero con Google');
      const x=await enCurso();if(x)return toast(`Ya hay en curso: ${x.cosa||'un análisis'} (${x.quien}, desde las ${String(x.desde).slice(11,16)}). Espera a que acabe.`);
      const L=a.dataset.m==='sel'?[...S.dpick]:null;if(L&&(!L.length||L.length>200))return toast(L.length?'Elige 200 como máximo':'No hay nada elegido');
      location.href='arbolfamiliar://docs/'+(L?L.map(n=>fnv(n.normalize('NFC'))).join(','):'todos');S.dsel=false;S.dpick=new Set();toast('Se abrirá una ventana del lanzador y te pedirá confirmar. Si no se abre nada, instálalo primero: Más → Instalar la IA de análisis en mi ordenador');return}
    if(act==='dpage'){S.dpage=+a.dataset.p;$('#dgrid').innerHTML=dGrid();thumbs();$('#dgrid').scrollIntoView({block:'start'});return}
    if(act==='dfilter'){S.dpage=0;S.dfilter=a.dataset.f;return render()}
    if(act==='place'){
      if(S.lmap)return placeSel(i);
      const p=S.places[i],c=locate(p.best||p.l[0].place);S.place={p:p.name,l:p.l};S.sel=null;
      if(c){const[mx,my]=mer(...c),st=$('#stage'),k=Math.max(S.vz.k,6),g=$('#gz');g.style.transition='transform .5s';const m=st.clientWidth<=700,cx=m?st.clientWidth/2:(330+Math.max(530,st.clientWidth-440))/2,cy=m?st.clientHeight*.28:st.clientHeight/2;S.vz={k,x:cx-mx*k,y:cy-my*k,R:'map'};applyZ();setTimeout(()=>g.style.transition='',550)}
      return renderPanel()}
    if(act==='dclear'){S.dpage=0;S.dq='';S.dperson='';return render()}
    if(act==='vsrc'){
      const p=S.prop[i],j=+(a.dataset.j||0),k=S.D.findIndex(d=>d.name===(FL(p.fuente)[j]||'').split('/').pop());
      return k>=0?openDoc(k,j?{}:{region:p.region,cita:p.cita,pagina:p.pagina}):toast('No encuentro ese documento');
    }
    if(act==='vlink'){
      const id=$('#vasg').dataset.pid;if(!S.indi[id])return toast('Elige una persona de la lista que aparece al escribir');
      await linkDoc(S.D[S.vi].name,id);await openDoc(S.vi);return render();
    }
    if(act==='unlink'){await linkDoc(S.D[S.vi].name,a.dataset.p,false);await openDoc(S.vi);return render()}
    if(act==='vopen'){if(S.dsel){const d=S.D[i];if(!d||d.tr||d.title)return;S.dpick.has(d.name)?S.dpick.delete(d.name):S.dpick.add(d.name);$('#dbar').innerHTML=dBar();$('#dgrid').innerHTML=dGrid();thumbs();return}return openDoc(i)}
    if(act==='vname'){const k=S.D.findIndex(d=>d.name===a.dataset.n);if(k>=0)return openDoc(k);return toast('No encuentro ese documento')}
    if(act==='vclose')return vclose();
    if(act==='vz'){if(+a.dataset.d)vzoom(+a.dataset.d);else{V.z=1;vapply()}return}
    if(act==='vprev')return openDoc((S.vi+S.D.length-1)%S.D.length);
    if(act==='vnext')return openDoc((S.vi+1)%S.D.length);
    if(act==='tperson'){S.sel=a.dataset.id;S.place=null;S.tab='hist';S.view='arbol';return render()}
    if(act==='vlect'||act==='vlsave'||act==='vlvolver'){const d=S.D[S.vi],n=act==='vlect'?+a.dataset.n:S.lec;
      try{
      const t=d.demo?d.demo.md:await(await readFile(await dirOf(['Documentos']),d.name+'.md')).text(),m=t.match(/^# .+\n?/),i0=m?m[0].length:0,x=[...t.slice(i0).matchAll(LEC)][n];if(!x)return toast('No encuentro esa palabra en la transcripción');
      const u=x[0].match(USR),ia=u?u[2]:x[0].slice(1,-1);
      if(act==='vlect'){S.lec=n;$('#lecbar')?.remove();$('#vs').insertAdjacentHTML('afterbegin',`<div id="lecbar" class="quote"><small>La IA dudó: <b>${esc(ia)}</b>. Escribe cómo lo lees tú:</small><input type="text" id="lecin" value="${esc(u?u[1]:'')}" style="margin:6px 0"><button class="b" data-act="vlsave">Guardar mi lectura</button> <button class="b o" data-act="vlvolver">Volver a la duda de la IA</button> <button class="b o" data-act="vlno">Cancelar</button></div>`);return $('#lecin').focus()}
      const v=act==='vlsave'?$('#lecin').value.replace(/[\[\]⟦⟧\n]/g,' ').trim():'',r=v?`⟦${v} ✎ usuario · la IA dudó: ${ia}⟧`:`[${ia}]`,o=i0+x.index,nt=t.slice(0,o)+r+t.slice(o+x[0].length);
      if(d.demo)d.demo.md=nt;else{busy('Guardando…');try{await writeFile(await dirOf(['Documentos']),d.name+'.md',nt)}finally{busy(false)}}
      await openDoc(S.vi);toast('Guardado')}catch(e){toast('No se pudo guardar: '+(e.message||e))}return}
    if(act==='vlno')return $('#lecbar')?.remove();
    if(act==='vdsave'){const d=S.D[S.vi],f=fromIso($('#vdf').value),l=$('#vdl').value.trim(),c=$('#vdc').value.trim();
      if(f||l||c)S.dd[d.name]={fecha:f,lugar:l,comentario:c};else delete S.dd[d.name];
      if(!S.demo&&S.dir){busy('Guardando…');try{await writeFile(S.dir,'docdatos.json',JSON.stringify(S.dd,null,1))}finally{busy(false)}}
      toast('Guardado');return}
    if(act==='vperson'){vclose();showPerson(a.dataset.id2);return render()}
    if(act==='archivar'){
      const n=S.D[i].name,ids=[...(S.stage[n]||[])],t=$('#asg'+i).dataset.pid;
      if(t&&S.indi[t]&&!ids.includes(t))ids.push(t);
      if(!ids.length)return toast('Escribe un nombre y elige a la persona de la lista');
      for(const x of ids)await linkDoc(n,x);
      delete S.stage[n];toast(`Vinculado a ${ids.map(x=>short(x)).join(', ')}`);return render();
    }
    if(act==='iponer'){const x=S.ind[i],A=x?.anadir;if(!A||x.puesto)return;const L=[].concat(A),ids=[];   /* anadir puede ser una lista (cadena de familiares): «@0» en persona se refiere a la persona creada por el elemento 0 */
      for(const a0 of L){const a={...a0},rf=/^@(\d+)$/.exec(a.persona||'');if(rf)a.persona=ids[+rf[1]];
        if(!a.persona||!S.indi[a.persona])return toast('Esa persona ya no existe');
        let pid=a.persona,mark='PERSONA';
        if(a.relacion){if(a.existente)return toast('Este indicio no se puede añadir solo');pid=applyPariente({persona:a.persona,relacion:a.relacion,nuevo:a.nuevo||{}});if(!pid||pid===true)return}
        else if(a.campo){applyField(a.persona,a.campo,a.valor,'');mark=a.campo}
        else return;
        ids.push(pid);if(!(mark==='PERSONA'&&tentP(pid)))S.indi[pid].kids.push({tag:'_SINCONF',val:mark,kids:[{tag:'_INDICIO',val:x.id,kids:[]}]})}
      x.puesto=true;x.puestoId=ids[0];await save();await saveInd();toast('Añadido al árbol como sin confirmar (*)');return render()}
    if(act==='scno'){const id=a.dataset.id,k=scMarks(id)[+a.dataset.i];if(!k)return;const ind=S.ind.find(z=>z.id===k.kids?.[0]?.val);
      const resetInd=()=>{if(ind)ind.puesto=false};
      if(k.val==='PERSONA'){const n=nm(id);deletePerson(id);resetInd();S.sel=null;toast('Quitado: '+n)}
      else{const[a1,a2]=k.val.split('.'),pa=kid(S.indi[id],a1);if(pa)pa.kids=pa.kids.filter(q=>q.tag!==a2);S.indi[id].kids=S.indi[id].kids.filter(q=>q!==k);resetInd()}
      await save();await saveInd();return render()}
    if(act==='odoc'){const k=S.D.findIndex(d=>d.name===a.dataset.n);return k>=0?openDoc(k,{}):toast('No encuentro ese documento')}
    if(act==='isrc'){const x=S.ind[i],j=+(a.dataset.j||0),k=S.D.findIndex(d=>d.name===(FL(x.fuente)[j]||'').split('/').pop());return k>=0?openDoc(k,j?{}:{cita:x.cita}):toast('No encuentro ese documento')}
    if(act==='icom'){S.irj=i;render();return setTimeout(()=>$('#irj')?.focus(),0)}
    if(act==='icancela'){S.irj=null;return render()}
    if(act==='itipo'){S.itipo=a.dataset.t||'';return render()}
    if(act==='npista'){S.npista={};render();return setTimeout(()=>$('#np_t')?.focus(),0)}
    if(act==='ncancela'){S.npista=null;return render()}
    if(act==='fpista'){const x=S.fte[i];S.npista={url:/^https?:\/\//.test(x.url||'')?x.url:'',persona:(x.personas||[])[0]};S.view='ind';return render()}
    if(act==='npista2'){
      const t=($('#np_t')?.value||'').trim(),n=($('#np_n')?.value||'').trim(),u=($('#np_u')?.value||'').trim(),pn=($('#np_p')?.value||'').trim().toLowerCase();
      if(!t)return toast('Escribe qué habéis visto');
      const id=Object.keys(S.indi).find(k=>nm(k).toLowerCase()===pn)||(!pn&&S.npista?.persona)||'';
      busy('Guardando…');
      try{(S.ind=S.ind||[]).push({id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),personas:id?[id]:[],titulo:t,motivo:n+(pn&&!id?(n?'\n':'')+'Persona mencionada: '+$('#np_p').value.trim():''),enlace:/^https?:\/\//.test(u)?u:'',tipo:'pista',origen:'familia',fecha:new Date().toISOString().slice(0,10),comentarios:[],estado:'abierto'});S.npista=null;await saveInd();toast('Pista guardada');return render()}finally{busy(false)}
    }
    if(act==='icom2'){
      const e=($('#irj')?.value||'').trim();if(!e){S.irj=null;return render()}
      busy('Guardando…');
      try{(S.ind[i].comentarios=S.ind[i].comentarios||[]).push({texto:e,fecha:new Date().toISOString().slice(0,10),revisado:false});S.irj=null;await saveInd();return render()}finally{busy(false)}
    }
    if(act==='rechaza'){S.rej=i;render();return setTimeout(()=>$('#rj')?.focus(),0)}
    if(act==='aceptadocs'){
      busy('Guardando…');
      try{const L=S.prop.filter(p=>p.campo==='DOCUMENTO'&&p.fuente),hoy=new Date().toISOString().slice(0,10);
        for(const p of L){await marcaDescarga(p,'aceptado');for(const x of p.indicios||[])(S.ind=S.ind||[]).push({comentarios:[],...x,id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),fuente:x.fuente||p.fuente||'',estado:'abierto'});(S.acep=S.acep||[]).push({...p,aceptada:hoy})}
        S.prop=S.prop.filter(p=>!L.includes(p));S.rej=null;await saveInd();await saveAcep();await savePropuestas();toast('¡Perfecto! En la próxima corrida de la IA los analizo.');return render()}
      finally{busy(false)}
    }
    if(act==='cancela'){S.rej=null;return render()}
    if(act==='acepta'||act==='rechaza2'){
      const p=S.prop[i];busy(act==='acepta'?'Aplicando el cambio…':'Guardando…');
      try{
        if(act==='acepta'){
          if(p.campo==='VINCULAR'||p.campo==='ARCHIVAR'){let mal=[];for(const f of p.fuente.split(';')){const n=f.trim().split('/').pop();if(!n)continue;for(const x of p.valor.split(','))if(!await linkDoc(n,x.trim()))mal.push(n)}if(mal.length){toast('No he podido vincular: '+[...new Set(mal)].join(', ')+' (recarga la página y repite)');return}}
          else if(p.campo==='PARIENTE'){if(!applyPariente(p))return;await save()}
          else if(p.campo==='DOCUMENTO'){
            if(!p.fuente){
              if(!S.dir)return toast('Para guardar documentos entra primero con Google');
              if(p.descargable===false||!await guardaOnline(p)){aIndicio(p);toast('No se puede descargar desde aquí: queda en Indicios, con el enlace para buscarlo')}
            }
            if(p.fuente){await marcaDescarga(p,'aceptado');toast('¡Perfecto! En la próxima corrida de la IA lo analizo.')}
            for(const x of p.indicios||[])(S.ind=S.ind||[]).push({comentarios:[],...x,id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),fuente:x.fuente||p.fuente||'',estado:'abierto'});
            await saveInd();
          }
          else if(p.campo==='EVENTO'){if(!S.indi[p.persona])return toast('Esa persona ya no existe');if(!EVT[p.tipo])return toast('Esta propuesta trae un tipo de hecho desconocido: rechazadla');addEvento(p.persona,p);await save()}
          else if(p.campo==='MARR.DATE'){const fm=S.fam[p.familia];if(!fm)return toast('Esa familia ya no existe');set(fm,'MARR.DATE',p.valor);if(p.lugar)set(fm,'MARR.PLAC',p.lugar);if(p.fuente)fm.kids.push({tag:'NOTE',val:`Fecha de la boda: ${fd(p.valor)}. Fuente: ${p.fuente}`,kids:[]});await save()}
          else{if(!S.indi[p.persona])return toast('Esa persona ya no existe');if(p.campo==='NAME'&&!/\/.+\//.test(p.valor||''))return toast('Esta propuesta no trae los apellidos entre barras: rechazadla');applyField(p.persona,p.campo,p.valor,p.fuente);await save()}
          if(await scConfirma(p))await save();
          (S.acep=S.acep||[]).push({...p,aceptada:new Date().toISOString().slice(0,10)});await saveAcep();
        }
        if(act==='rechaza2'&&p.campo==='DOCUMENTO'&&p.fuente)await marcaDescarga(p,'rechazado');
        if(act==='rechaza2'){const e=($('#rj')?.value||'').trim();(S.rech=S.rech||[]).push({...p,rechazada:new Date().toISOString().slice(0,10),...(e?{explicacion:e,revisada:false}:{})});await saveRech()}
        S.rej=null;S.prop.splice(i,1);await savePropuestas();return render();
      }finally{busy(false)}
    }
  }
  const c=t.closest('[data-id]');
  if(c&&c.id!=='panel'&&!S.dragged){S.sel=c.dataset.id;S.place=null;S.tab='hist';S.link=null;if(S.view==='arbol'||S.view==='lugares')renderPanel();else render();$('#res').innerHTML=''}
});
addEventListener('keydown',e=>{
  if(!$('#viewer').classList.contains('on'))return;
  if(e.key==='Escape')vclose();if(e.key==='ArrowLeft')openDoc((S.vi+S.D.length-1)%S.D.length);if(e.key==='ArrowRight')openDoc((S.vi+1)%S.D.length);
});
document.addEventListener('change',e=>{
  if(e.target.id==='gens'){S.gens=+e.target.value;S.gensManual=true;S.vz=null;return render()}
  if(e.target.dataset.up!==undefined)addFiles(e.target.dataset.up||null,[...e.target.files]);
});
$('#fImp').onchange=async e=>{
  const files=[...e.target.files];e.target.value='';
  let fresh=!Object.keys(S.indi).length||S.demo,added=0,merged=0,n=0;
  for(const f of files){
    const buf=await f.arrayBuffer(),recs=parseGed(decode(buf));
    if(!recs.some(r=>r.tag==='INDI')){toast(f.name+': no parece un GEDCOM válido');continue}
    if(S.dir){const O=await dirOf(['Originales'],true);await writeFile(O,await uniq(O,f.name),buf)}
    if(fresh){if(S.sample){S.sample=false;S.D=[];S.prop=[];S.hist={}}S.demo=!S.dir;setTree(recs);fresh=false;added+=Object.keys(S.indi).length}
    else{const r=mergeGed(recs);added+=r.added;merged+=r.merged}
    n++;
  }
  if(!n)return;
  S.vz=null;await save();S.view='arbol';
  toast(`${added} personas nuevas${merged?` y ${merged} que ya estaban se han unido`:''}`);render();
};
document.addEventListener('dragover',e=>{const d=e.target.closest('[data-drop]');if(d){e.preventDefault();d.classList.add('over')}});
document.addEventListener('dragleave',e=>e.target.closest?.('[data-drop]')?.classList.remove('over'));
document.addEventListener('drop',e=>{const d=e.target.closest('[data-drop]');if(d){e.preventDefault();addFiles(d.dataset.drop||null,[...e.dataTransfer.files])}});
document.addEventListener('change',e=>{if(e.target.id==='dord'){S.dpage=0;S.dord=e.target.value;$('#dgrid').innerHTML=dGrid();thumbs()}});
let dqT;document.addEventListener('input',e=>{if(e.target.id==='dq'){S.dpage=0;S.dq=e.target.value;clearTimeout(dqT);dqT=setTimeout(()=>{$('#dgrid').innerHTML=dGrid();thumbs()},250)}});
let bqT;$('#q').oninput=e=>{
  const q=e.target.value.trim();
  if(S.view!=='arbol'){$('#res').innerHTML='';S.bq=q;clearTimeout(bqT);bqT=setTimeout(render,250);return}
  $('#res').innerHTML=q.length<2?'':findPeople(q,12)
    .map(i=>`<div data-pick="${i}">${esc(nm(i))} <small class="sub">${life(i)}</small></div>`).join('');pintaDudosas()
};
$('#res').onclick=e=>{const i=e.target.closest('[data-pick]')?.dataset.pick;if(!i)return;showPerson(i);$('#res').innerHTML='';$('#q').value='';render()};


