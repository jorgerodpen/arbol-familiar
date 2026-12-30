/* ---------- arranque ---------- */
function start(){S.view='arbol';S.sel=null;render()}
function welcome(){
  const on=S.dir&&!S.sample;
  $('#stage').innerHTML=on?`<div class="big"><div class="pill logo">Nuestro árbol</div><h1>Conectado a Google Drive</h1>
  <p class="sub">La carpeta «Arbol familiar» está lista, pero aún no hay ningún árbol. Importa el fichero GEDCOM para empezar.</p>
  <p class="sub" style="font-size:13px;max-width:480px">${S.vacia?'<b>Esta cuenta ve la carpeta vacía.</b> Casi seguro Drive ha metido «Arbol familiar» en <b>Spam</b>: abre Drive → menú ≡ → <b>Spam</b> → «Arbol familiar» → ⋮ → <b>No es spam</b>, y vuelve a entrar aquí.<br>':''}${esc(S.diag||'')}<br><span style="font-size:12px">Cuenta: ${esc(((($('#pmenu div')||{}).innerHTML)||'?').replace(/<br>/g,' · '))}</span></p>
  ${S.vacia?'':'<button class="b" data-act="importar">Importar GEDCOM</button>'}</div>`
  :`<div class="big"><div class="pill logo">Nuestro árbol</div><h1>Bienvenidos</h1>
  <p class="sub">Aquí iréis completando vuestro árbol genealógico y guardando los documentos de cada persona.</p>
  <button class="b" data-act="drive">Entrar con Google</button><button class="b o" id="demo">Probar con un árbol de ejemplo</button><p><a href="#" data-act="ayuda">${ic('help-circle-outline')} Cómo funciona</a></p></div>`;
  if(!on)$('#demo').onclick=()=>{loadSample();setTree(parseGed(sampleGed()));start()};
}
async function init(){
  if(localStorage.drive){
    try{const k=JSON.parse(localStorage.tok||'null');if(k&&k.e>Date.now()){TOKEN=k.t;busy('Conectando con tu Drive…');try{return await openDrive2()}finally{busy(false)}}}catch{}
    $('#stage').innerHTML=`<div class="big"><div class="pill logo">Nuestro árbol</div><h1>Bienvenidos de nuevo</h1><button class="b" data-act="drive">Continuar con Google</button></div>`;return}
  welcome();
}

