/* ---------- ejemplo (datos inventados) ---------- */
const DEMO_HIST={
  I5:[{fecha:'1952',lugar:'Sevilla',titulo:'Una boda en la Macarena',texto:'José y María se casaron en la parroquia del barrio. Según el acta, él era albañil y ella trabajaba en una fábrica de tejidos.',fuentes:['acta-matrimonio-1952.svg']}],
  I9:[{fecha:'1900',lugar:'Sevilla',titulo:'Bautizado a los pocos días',texto:'La partida de bautismo de Francisco recoge a sus padres y a sus padrinos.',fuentes:['partida-bautismo-1900.svg']}],
  I12:[{fecha:'1930',lugar:'Carmona',titulo:'Una casa en la calle Real',texto:'El padrón municipal la sitúa viviendo con sus padres y tres hermanos.',fuentes:['padron-carmona-1930.svg']}],
  I3:[{fecha:'1985',lugar:'Sevilla',titulo:'Primer trabajo',texto:'Antonio empezó a trabajar en el taller de su padre.',fuentes:[]}]
};
function demoDoc(titulo,lineas,md){
  const t=lineas.map((l,i)=>`<text x="60" y="${190+i*46}" font-size="28" fill="#4a3b26" font-family="'Segoe Script','Brush Script MT','Snell Roundhand',cursive">${esc(l)}</text>`).join('');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="860" viewBox="0 0 640 860"><defs><filter id="n"><feTurbulence baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .4 0 0 0 0 .25 0 0 0 .12 0"/></filter></defs><rect width="640" height="860" fill="#e7d9b8"/><rect width="640" height="860" filter="url(#n)"/><rect x="18" y="18" width="604" height="824" fill="none" stroke="#b9a578" stroke-width="2"/><text x="320" y="110" text-anchor="middle" font-size="26" fill="#5a4630" font-family="Georgia,serif">${esc(titulo)}</text>${t}<text x="320" y="820" text-anchor="middle" font-size="14" fill="#8a7650" font-family="sans-serif">Documento de ejemplo (inventado)</text></svg>`;
  return{url:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),type:'image/svg+xml',md};
}
function loadSample(){
  S.sample=S.demo=true;S.dir=null;S.hist=DEMO_HIST;
  const D=(name,ids,titulo,lineas,md)=>({name,ids,title:md.match(/^# (.+)/)?.[1]||'',demo:demoDoc(titulo,lineas,md)});
  S.D=[
    D('acta-matrimonio-1952.svg',['I5','I6'],'Acta de matrimonio',['En Sevilla, a doce de abril','de mil novecientos cincuenta y dos,','contrajeron matrimonio José','Rodríguez Martín, albañil, y','María García Ruiz, obrera','textil, ante el párroco de la','Macarena.'],'# Una boda en la Macarena\n\nActa parroquial de matrimonio. Recoge la fecha, el oficio de los dos contrayentes y la parroquia donde se casaron.\n\nEn Sevilla, a doce de abril de mil novecientos cincuenta y dos, contrajeron matrimonio José Rodríguez Martín, albañil, y María García Ruiz, obrera textil, ante el párroco de la Macarena.'),
    D('certificado-defuncion-2010.svg',['I5'],'Certificado de defunción',['Registro Civil de Sevilla','José Rodríguez Martín','falleció en Sevilla el','tres de marzo de dos mil diez.'],'# El final de una vida de trabajo\n\nCertificado de defunción de José Rodríguez Martín. Confirma el lugar y el año de su fallecimiento.\n\nRegistro Civil de Sevilla. José Rodríguez Martín falleció en Sevilla el tres de marzo de dos mil diez.'),
    D('partida-bautismo-1900.svg',['I9','I17','I18'],'Partida de bautismo',['En la parroquia de San Bernardo','fue bautizado un niño de pocos','días, al que se puso por nombre','Francisco, hijo de Juan','Rodríguez Gil y de Ana Torres','Molina.'],'# Bautizado a los pocos días\n\nPartida de bautismo de Francisco Rodríguez Torres. Nombra a sus padres, Juan y Ana, y confirma que nació en 1900.\n\nEn la parroquia de San Bernardo fue bautizado un niño de pocos días, al que se puso por nombre Francisco, hijo de Juan Rodríguez Gil y de Ana Torres Molina.'),
    D('padron-carmona-1930.svg',['I12'],'Padrón municipal',['Calle Real, número 14','Isabel Ruiz Navarro, 19 años','Padres y tres hermanos','Carmona, 1930'],'# Una casa en la calle Real\n\nHoja del padrón municipal de Carmona. Isabel aparece en casa de sus padres junto a tres hermanos.\n\nCalle Real, número 14. Isabel Ruiz Navarro, 19 años. Padres y tres hermanos.'),
    D('escaneo-001.svg',[],'Partida de bautismo',['En Sevilla, parroquia de San','Bernardo, fue bautizada una','niña a la que se puso por','nombre Dolores, hija de','Miguel Martín Lara y de','Remedios Vega Ortiz.'],'# Una niña llamada Dolores\n\nPartida de bautismo. Menciona a Dolores y a sus padres, Miguel y Remedios.\n\nEn Sevilla, parroquia de San Bernardo, fue bautizada una niña a la que se puso por nombre Dolores, hija de Miguel Martín Lara y de Remedios Vega Ortiz.'),
    D('carta-antigua.svg',[],'Carta',['Querida hermana:','Te escribo desde Córdoba','para decirte que ya llegamos','todos bien…'],'# Una carta desde Córdoba\n\nCarta familiar sin fecha. No se ve a quién va dirigida.\n\nQuerida hermana: te escribo desde Córdoba para decirte que ya llegamos todos bien…')
  ];
  S.prop=[
    {persona:'I10',campo:'VINCULAR',valor:'I10,I19,I20',fuente:'Documentos/escaneo-001.svg',cita:'Dolores, hija de Miguel Martín Lara y de Remedios Vega Ortiz',region:{x:.07,y:.35,w:.86,h:.15},motivo:'La partida nombra a Dolores y a sus dos padres, Miguel y Remedios.'},
    {persona:'I10',campo:'BIRT.PLAC',valor:'Sevilla',fuente:'Documentos/escaneo-001.svg',cita:'En Sevilla, parroquia de San Bernardo, fue bautizada',region:{x:.07,y:.185,w:.86,h:.1},motivo:'La partida indica que fue bautizada en la parroquia de San Bernardo, en Sevilla.'}
  ];
}

function sampleGed(){
  const P=[[1,'Pablo','Rodríguez Peña','M'],[2,'Lucía','Rodríguez Peña','F'],
  [3,'Antonio','Rodríguez García','M','1960','Sevilla'],[4,'Carmen','Peña López','F','1963','Córdoba'],
  [5,'José','Rodríguez Martín','M','1930','Sevilla','2010','Sevilla'],[6,'María','García Ruiz','F','1934','Sevilla'],
  [7,'Manuel','Peña Gómez','M','1936','Córdoba','2015'],[8,'Juana','López Díaz','F','1938'],
  [9,'Francisco','Rodríguez Torres','M','1900','Sevilla','1975'],[10,'Dolores','Martín Vega','F','1905','','1990'],
  [11,'Pedro','García Soto','M','1908'],[12,'Isabel','Ruiz Navarro','F','1911','Carmona','1999'],
  [13,'Rafael','Peña Cano','M','1905','Córdoba','1980'],[14,'Josefa','Gómez Luque','F'],
  [15,'Luis','López Mora','M','1912'],[16,'Rosario','Díaz Prieto','F','1915'],
  [17,'Juan','Rodríguez Gil','M','1870','','1940'],[18,'Ana','Torres Molina','F','1875','','1950'],
  [19,'Miguel','Martín Lara','M','1880'],[20,'Remedios','Vega Ortiz','F'],
  [21,'Pilar','Peña López','F','1960','Córdoba'],[22,'Luis','Peña López','M','1966'],[23,'Elena','Rodríguez García','F','1965','Sevilla']];
  const F=[[3,4,[1,2]],[5,6,[3,23]],[7,8,[4,21,22]],[9,10,[5]],[11,12,[6]],[13,14,[7]],[15,16,[8]],[17,18,[9]],[19,20,[10]]];
  let t='0 HEAD\n1 CHAR UTF-8\n';
  for(const[i,g,s,x,b,bp,d,dp]of P){
    t+=`0 @I${i}@ INDI\n1 NAME ${g} /${s}/\n1 SEX ${x}\n`;
    if(b)t+=`1 BIRT\n2 DATE ${b}\n${bp?`2 PLAC ${lugarFull(bp)}\n`:''}`;
    if(d)t+=`1 DEAT\n2 DATE ${d}\n${dp?`2 PLAC ${lugarFull(dp)}\n`:''}`;
    F.forEach(([h,w,c],k)=>{if(c.includes(i))t+=`1 FAMC @F${k+1}@\n`;if(h===i||w===i)t+=`1 FAMS @F${k+1}@\n`});
  }
  F.forEach(([h,w,c],k)=>t+=`0 @F${k+1}@ FAM\n1 HUSB @I${h}@\n1 WIFE @I${w}@\n${c.map(x=>`1 CHIL @I${x}@\n`).join('')}`);
  return t+'0 TRLR\n';
}

/* comprobación: abrir index.html#test y mirar la consola */
if(location.hash==='#test'){
  const r=parseGed(sampleGed());S.recs=r;index();S.root='I1';
  console.assert(Object.keys(S.indi).length===23,'23 personas');
  console.assert(Object.keys(genMap()).length===20,'20 antepasados');
  console.assert(ser(r[1],0)===ser(parseGed(ser(r[1],0))[0],0),'ida y vuelta');
  console.assert(toGed('12/03/1921')==='12 MAR 1921'&&fromGed('12 MAR 1921')==='12/03/1921'&&toGed('h. 1900')==='ABT 1900','fechas');
  console.assert(parseGed('0 @I1@ INDI\n1 NOTE a\n2 CONT b\n2 CONC c\n')[0].kids[0].val==='a\nbc','CONT/CONC');
  console.assert(parents('I3')[0]==='I5'&&parents('I1')[0]==='I3','padres posicionales');
  const ged=(n,b)=>parseGed(`0 HEAD\n0 @I1@ INDI\n1 NAME Pablo /Rodríguez Peña/\n1 BIRT\n2 DATE 1998\n1 FAMC @F1@\n0 @I2@ INDI\n1 NAME ${n}\n1 SEX ${b}\n1 FAMS @F1@\n0 @F1@ FAM\n1 ${b==='M'?'HUSB':'WIFE'} @I2@\n1 CHIL @I1@\n0 TRLR\n`);
  setTree(ged('José Luis /Rodríguez/','M'));const r1=mergeGed(ged('Concepción /Peña/','F')),jo=Object.keys(S.indi).find(i=>/Pablo/.test(nm(i)));
  console.assert(Object.keys(S.indi).length===3&&r1.merged===1,'une dos ficheros: 3 personas');
  console.assert(parents(jo).every(Boolean)&&Object.keys(S.fam).length===1,'Pablo con padre y madre en una sola familia');
  const ant=mergeGed(parseGed('0 HEAD\n0 @I1@ INDI\n1 NAME Antonio /Rodríguez/\n1 SEX M\n0 TRLR\n'));
  const padre=parents(jo)[0],aId=Object.keys(S.indi).find(i=>/Antonio/.test(nm(i)));
  console.assert(ant.added===1&&loose().length===1,'tatarabuelo suelto');
  linkParent(padre,aId);console.assert(parents(padre)[0]===aId&&loose().length===0,'vinculado como padre');
  console.log('tests ok');S.recs=[];S.indi={};S.fam={};
}
