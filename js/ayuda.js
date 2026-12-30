function ayuda(){
  $('#menu').style.display='none';
  const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:150;background:rgba(241,237,228,.92);backdrop-filter:blur(4px);overflow:auto;padding:5vh 16px';
  o.innerHTML=`<div style="max-width:680px;margin:0 auto;background:#fff;border-radius:18px;padding:28px 32px;box-shadow:0 8px 30px rgba(0,0,0,.12);line-height:1.5;font-size:16px">
  <div style="display:flex;justify-content:space-between;align-items:center"><h1 style="font:500 30px var(--serif);margin:0">Cómo funciona</h1><button class="b o" id="ayc">Cerrar</button></div>
  <p>Este es <b>nuestro árbol familiar</b>: un sitio para ver quiénes somos, guardar los documentos y fotos antiguos que tengamos por casa y completarlo entre todos poco a poco.</p>
  <h3>Moverse por el árbol</h3>
  <ul><li>El árbol sale como un <b>abanico</b>: en el centro la persona de partida y, alrededor, sus padres, abuelos, bisabuelos…</li>
  <li><b>Pincha en una persona</b> y se abre su ficha a la derecha, con sus datos, su familia y sus documentos.</li>
  <li>Pincha de nuevo para <b>ver el árbol desde esa persona</b>. Arriba aparece el camino y las flechas ← → para volver atrás.</li>
  <li>Arrastra para mover el abanico y usa la rueda del ratón para acercar o alejar. El <b>+n</b> junto a una persona indica que tiene hermanos.</li>
  <li>El buscador de arriba encuentra a cualquiera por su nombre.</li></ul>
  <h3>Completar el árbol</h3>
  <ul><li>En la ficha, pestaña <b>Familia</b>: «Añadir familiar» (padre, madre, pareja, hijo o hermano).</li>
  <li>En la pestaña <b>Editar</b>: nombre, fechas y lugares de nacimiento y fallecimiento, y notas. Si alguien está en el árbol por error, se puede borrar.</li>
  <li>Si no sabéis un dato, dejadlo en blanco: <b>mejor vacío que inventado</b>.</li>
  <li>Todo se <b>guarda solo</b> en la carpeta de Drive que compartimos. Hay un historial de los cambios del árbol.</li></ul>
  <h3>Cronología y lugares</h3>
  <ul><li><b>Cronología</b> muestra los hechos de la familia por orden de fecha, con las fotos y documentos de cada uno.</li>
  <li>Para que un documento o una foto salga ahí, ábrelo y pon <b>fecha y lugar</b> en la parte de arriba de la ficha. Ahí mismo puedes escribir un <b>comentario</b> (por ejemplo «Viaje familiar a Illa Pancha, 2023»): sirve de contexto para la IA, que lo lee al procesar el documento. También aparecerá en el mapa de <b>Lugares</b>.</li></ul>
  <h3>Documentos y fotos</h3>
  <ul><li>En <b>Documentos</b> pulsad «+ Añadir documentos» o arrastrad ficheros (fotos, PDF, partidas, cartas…).</li>
  <li>Un documento puede mencionar a <b>varias personas</b>: ábrelo y vincúlalo a todas las que salgan. Mientras tanto aparece como «Sin vincular».</li>
  <li>Al abrirlo, la transcripción aparece al lado y se marca dónde está lo que cuenta.</li>
  <li>Son documentos de la familia: <b>solo documentos oficiales y propios</b>, no información copiada de otras webs de árboles.</li></ul>
  <h3>Qué hace la IA</h3>
  <p style="margin-top:0">Es como una ayudante que trabaja una vez al día, <b>solo si hay algo nuevo</b> (un documento o una persona añadida). Esto es lo que hace:</p>
  <ul><li><b>Lee y transcribe</b> cada documento nuevo, aunque sea una letra antigua, y escribe un resumen sencillo de lo que cuenta.</li>
  <li><b>Apunta los nombres</b> que aparecen y mira si pueden ser alguien de nuestro árbol. Te dice si <i>coincide</i>, si es <i>posible</i> o si esa persona <i>no está en el árbol</i>.</li>
  <li><b>Propone</b>, no cambia nada: «este documento es de tal persona», «nació el…», con la frase del documento que lo demuestra. Tú lo ves en <b>Revisar → Propuestas</b> y lo aceptas o lo rechazas.</li>
  <li><b>Revisar → Indicios</b> son cosas que parecen ciertas pero que ningún documento demuestra todavía (por ejemplo, un posible hermano por coincidir los apellidos). No se aceptan ni se rechazan: podéis añadir comentarios con lo que sepáis y la IA los valora; solo si encuentra una prueba en un documento pasa a ser una propuesta.</li>
  <li><b>Comprueba</b> que los datos nuevos cuadran con los que ya hay y avisa si algo se contradice.</li>
  <li><b>Busca pistas</b> de lo que falta (de personas ya fallecidas) en archivos oficiales de internet y te dice qué documento convendría pedir y dónde, en un fichero llamado <b>Pistas</b> de la carpeta de Drive.</li></ul>
  <p><b>Lo que nunca hace:</b> cambiar el árbol por su cuenta, usar webs de árboles de otras familias (Geneanet, Ancestry…), ni buscar datos de personas vivas. Si no está segura, lo dice en vez de inventar.</p>
  <h3>Cosas a tener en cuenta</h3>
  <ul><li>Entrad con vuestro Gmail. Si sale «app no verificada»: <b>Avanzado → Ir a…</b> y aceptad. Es normal.</li>
  <li><b>No editéis a la vez</b>: si dos personas guardan al mismo tiempo, gana quien guarde el último.</li>
  <li>La sesión se mantiene una hora; después pulsad «Continuar con Google».</li>
  <li>Para salir, el botón de vuestro perfil (arriba a la derecha) → Cerrar sesión.</li></ul></div>`;
  document.body.appendChild(o);o.onclick=e=>{if(e.target===o||e.target.id==='ayc')o.remove()};
}
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',3500)}

