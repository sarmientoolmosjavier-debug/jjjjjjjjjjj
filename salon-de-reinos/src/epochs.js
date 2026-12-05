/* ---------- MÁQUINA DEL TIEMPO ---------- */
const EPOCHS=[
 {y:'1635',t:'El salón de Felipe IV',kk:'1635',
  p:['Así lo vieron embajadores y cortesanos el año en que se terminó: doce batallas, diez Hércules, cinco retratos ecuestres, doce consolas de jaspe con leones de plata, el balcón de hierro y los veinticuatro escudos en la bóveda. Todo el conjunto se pensó a la vez para transmitir una sola idea: la monarquía de Felipe IV es invencible y su dinastía tiene el futuro asegurado.',
     'Duró poco tal como era. Tras la muerte de Felipe IV, el Buen Retiro fue perdiendo protagonismo frente al Alcázar y, después, frente al Palacio Real. Los cuadros siguieron aquí, pero el palacio se fue degradando a lo largo del siglo XVIII.']},
 {y:'1808',t:'La Guerra de la Independencia',kk:'1808-1814',
  p:['Las tropas napoleónicas ocuparon el Buen Retiro y lo convirtieron en una fortaleza. La ocupación y los bombardeos arrasaron el palacio y sus jardines: de todo el conjunto solo sobrevivieron dos edificios, el Salón de Reinos y el antiguo Salón de Baile, el actual Casón del Buen Retiro.',
     'Las pinturas reales se amontonaron durante la ocupación, muchas precisamente en este salón, y una gran parte se trasladó al palacio de Buenavista, donde los franceses planeaban un museo. La decoración de 1635 se deshizo para siempre: los lienzos acabaron dispersos y, con el tiempo, casi todos llegaron al Museo del Prado, inaugurado en 1819.']},
 {y:'1841',t:'Museo del Ejército',kk:'1841-2005',
  p:['En 1841 se instaló aquí el museo militar que acabaría siendo el Museo del Ejército. Cañones, banderas, armaduras y uniformes ocuparon el lugar de las batallas pintadas, y el edificio se reformó con gusto historicista para recuperar un lugar emblemático de la monarquía.',
     'Durante más de siglo y medio, para los madrileños el edificio fue «el Museo del Ejército». En 2005 empezó el traslado de las colecciones al Alcázar de Toledo, donde el museo reabrió en 2010. Los escudos de la bóveda siguieron en su sitio todo ese tiempo.']},
 {y:'Hoy',t:'El Prado recupera la sala',kk:'2015-hoy',
  p:['Desde 2015 el edificio forma parte del Museo del Prado. El concurso internacional para rehabilitarlo lo ganaron Foster + Partners y Rubio Arquitectura, con un proyecto que recupera la fachada y los huecos originales del salón y lo conecta con el resto del campus del museo.',
     'Las obras empezaron en 2022. Se han retrasado, sobre todo por la aparición de restos arqueológicos durante los trabajos, y la reapertura está prevista para 2027. Por primera vez desde 1808, el Salón de Reinos volverá a ser un espacio para la pintura.']}];
EPOCHS[4]={y:'1638',t:'Una noche de ceremonia',kk:'1638 · recreación',
  p:['El salón no era un museo: era el escenario de la corte. Aquí se recibía a los embajadores, se celebraban saraos y se representaban comedias, y en 1638 se abrieron solemnemente las Cortes de Castilla.',
     'Esta escena es una recreación: la corte de pie a ambos lados, el rey en su estrado bajo el dosel y la sala iluminada solo por velas. No se conserva ninguna imagen de cómo era una ceremonia aquí, pero sí descripciones de su lujo.']};
let ERA=0;
const EG={war:new THREE.Group(),army:new THREE.Group(),works:new THREE.Group(),cer:new THREE.Group()};for(const k in EG){EG[k].visible=false;S.add(EG[k])}
function buildEpochs(){const R1=rng('epocas');
  /* --- 1808: lienzos amontonados y escombros --- */
  {const back=canv(256,256),g=back.getContext('2d');g.fillStyle='#b8a27a';g.fillRect(0,0,256,256);for(let i=0;i<1600;i++){g.fillStyle=`rgba(${90+R1()*60|0},${70+R1()*40|0},40,.12)`;g.fillRect(R1()*256,R1()*256,2,2)}
   g.fillStyle='#6b4e2e';g.fillRect(0,0,256,14);g.fillRect(0,242,256,14);g.fillRect(0,0,14,256);g.fillRect(242,0,14,256);g.fillRect(121,0,14,256);g.fillRect(0,121,256,14);
   const bm=std({map:tex(back),roughness:.95});
   const piles=[['N',-11],['N',-3.5],['N',6],['S',-8],['S',2.5],['S',11],['W',2.6],['E',-2.6]];
   for(const[w,u]of piles){const W=WALLS[w];const n=2+(R1()*3|0);for(let i=0;i<n;i++){const ww=2.2+R1()*1.4,hh=1.8+R1()*1.1;
     const m=new THREE.Mesh(new THREE.BoxGeometry(ww,hh,.06),bm);const p=W.at(u+(R1()-.5)*.5,hh/2*Math.cos(.22),.32+i*.16);m.position.copy(p);m.rotation.set(0,W.ry,0);m.rotateX(-.2-i*.03);EG.war.add(m)}}
   const rg=new THREE.DodecahedronGeometry(.12,0),rm=std({color:0x7d6e5c,roughness:1}),N=260,im=new THREE.InstancedMesh(rg,rm,N),M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
   for(let i=0;i<N;i++){const heap=R1()<.6;let x,z;if(heap){const c=[[-6,-3.6],[4,3.8],[12,-3.2],[-13,3.5]][i%4];x=c[0]+(R1()-.5)*2.2;z=c[1]+(R1()-.5)*1.4}else{x=(R1()-.5)*(L-2);z=(R1()-.5)*(2*HW-1.5)}
     const s=.4+R1()*1.6;e.set(R1()*3,R1()*3,R1()*3);q.setFromEuler(e);M.compose(new THREE.Vector3(x,.05*s,z),q,new THREE.Vector3(s,s*.7,s));im.setMatrixAt(i,M)}EG.war.add(im);
   const ash=new THREE.Mesh(new THREE.PlaneGeometry(L,2*HW).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x3a3128,transparent:true,opacity:.35,depthWrite:false}));ash.position.y=.012;EG.war.add(ash)}
  /* --- 1841: cañones, banderas, armaduras y vitrinas --- */
  {const bronze=std({color:0x8c6a36,metalness:.85,roughness:.35}),wood=std({color:0x4a2f1c,roughness:.8}),iron=std({color:0x2a2a2a,metalness:.6,roughness:.5}),steel=std({color:0xb8bcc2,metalness:.95,roughness:.25});
   const flag=(kind)=>{const c=canv(256,170),g=c.getContext('2d');
     if(kind===0){g.fillStyle='#b5121b';g.fillRect(0,0,256,170);g.fillStyle='#f1bf00';g.fillRect(0,42,256,86)}
     else{g.fillStyle='#efe9dc';g.fillRect(0,0,256,170);g.strokeStyle='#b31b1b';g.lineWidth=16;g.lineCap='round';
       for(const[a,b,c2,d]of[[20,15,236,155],[236,15,20,155]]){g.beginPath();g.moveTo(a,b);g.lineTo(c2,d);g.stroke();for(let t=.15;t<.9;t+=.18){const x=a+(c2-a)*t,y=b+(d-b)*t;g.beginPath();g.arc(x,y,9,0,7);g.fillStyle='#b31b1b';g.fill()}}}
     for(let i=0;i<900;i++){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(Math.random()*256,Math.random()*170,3,3)}return tex(c)};
   const fl=[flag(0),flag(1)];
   const fg=new THREE.PlaneGeometry(1.5,1.0,18,6);{const p=fg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+.75;p.setZ(i,Math.sin(x*4.2)*.06*x)}fg.computeVertexNormals();fg.translate(.77,-.5,0)}
   for(const w of['N','S']){const W=WALLS[w];battleX.forEach((u,k)=>{
     for(const s of[-1,1]){const g=new THREE.Group();g.position.copy(W.at(u+s*.25,2.9,.12));g.rotation.y=W.ry;
       const h=new THREE.Group();h.rotation.z=s*-.55;h.rotation.x=.25;g.add(h);
       const pole=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,2.3,6),wood);pole.position.y=1.15;h.add(pole);
       const tip=new THREE.Mesh(new THREE.ConeGeometry(.04,.14,8),bronze);tip.position.y=2.35;h.add(tip);
       const f=new THREE.Mesh(fg,std({map:fl[(k+(s>0?1:0))%2],side:THREE.DoubleSide,roughness:.9}));f.position.y=2.2;f.rotation.z=s*.55;if(s<0)f.scale.x=-1;h.add(f);EG.army.add(g)}
     /* vitrina */
     const base=new THREE.Mesh(new THREE.BoxGeometry(2.2,.8,.7),wood);base.position.copy(W.at(u,.4,.45));base.rotation.y=W.ry;EG.army.add(base);
     const glass=new THREE.Mesh(new THREE.BoxGeometry(2.1,.7,.62),new THREE.MeshStandardMaterial({color:0xcfe3ea,transparent:true,opacity:.18,roughness:.05,metalness:.2,depthWrite:false}));glass.position.copy(W.at(u,1.15,.45));glass.rotation.y=W.ry;EG.army.add(glass);
     for(let j=0;j<3;j++){const it=new THREE.Mesh(new THREE.BoxGeometry(.5,.08,.3),j===1?steel:std({color:0x24304a,roughness:.7}));it.position.copy(W.at(u-.65+j*.65,.86,.45));it.rotation.y=W.ry;EG.army.add(it)}
     /* cañón */
     if(k%1===0){const c=new THREE.Group();c.position.copy(W.at(u,0,2.2));c.rotation.y=W.ry;
       const br=new THREE.Mesh(new THREE.CylinderGeometry(.085,.15,1.8,16),bronze);br.rotation.x=Math.PI/2;br.position.set(0,.62,.15);c.add(br);
       const ring=new THREE.Mesh(new THREE.TorusGeometry(.15,.025,8,16),bronze);ring.position.set(0,.62,-.72);c.add(ring);
       const car=new THREE.Mesh(new THREE.BoxGeometry(.36,.3,1.5),wood);car.position.set(0,.42,-.25);car.rotation.x=-.12;c.add(car);
       for(const sx of[-1,1]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.07,20),wood);wh.rotation.z=Math.PI/2;wh.position.set(sx*.25,.38,.05);c.add(wh);
         const rim=new THREE.Mesh(new THREE.TorusGeometry(.38,.022,6,24),iron);rim.rotation.y=Math.PI/2;rim.position.set(sx*.29,.38,.05);c.add(rim)}
       EG.army.add(c)}})}
   /* armaduras donde estaban los retratos ecuestres */
   for(const w of['E','W'])for(const u of[-3.3,-2.2,2.2,3.3]){const W=WALLS[w],a=new THREE.Group();a.position.copy(W.at(u,0,.7));a.rotation.y=W.ry;
     const ped=new THREE.Mesh(new THREE.BoxGeometry(.6,.35,.6),wood);ped.position.y=.175;a.add(ped);
     for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.07,.06,.85,10),steel);l.position.set(sx*.1,.8,0);a.add(l)}
     const t=new THREE.Mesh(new THREE.CylinderGeometry(.2,.16,.6,12),steel);t.position.y=1.5;a.add(t);
     const sk=new THREE.Mesh(new THREE.CylinderGeometry(.17,.24,.25,12),steel);sk.position.y=1.15;a.add(sk);
     for(const sx of[-1,1]){const ar=new THREE.Mesh(new THREE.CylinderGeometry(.055,.045,.62,8),steel);ar.position.set(sx*.26,1.42,0);ar.rotation.z=sx*.15;a.add(ar);
       const sh=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),steel);sh.position.set(sx*.23,1.76,0);a.add(sh)}
     const hm=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),steel);hm.scale.set(1,1.15,1.05);hm.position.y=1.98;a.add(hm);
     const cr=new THREE.Mesh(new THREE.BoxGeometry(.02,.1,.26),steel);cr.position.y=2.12;a.add(cr);EG.army.add(a)}}
  /* --- Hoy: obras de rehabilitación --- */
  {const tube=std({color:0x9aa3a8,metalness:.8,roughness:.4}),plank=std({color:0xb48a4e,roughness:.85}),N2=[];
   for(const z0 of[-HW+.25,-HW+1.15,HW-.25,HW-1.15])for(let x=-L/2+.8;x<=L/2-.8;x+=2.05)N2.push([x,z0]);
   const vt=new THREE.InstancedMesh(new THREE.CylinderGeometry(.03,.03,6.6,6),tube,N2.length),M=new THREE.Matrix4();
   N2.forEach(([x,z],i)=>{M.makeTranslation(x,3.3,z);vt.setMatrixAt(i,M)});EG.works.add(vt);
   for(const zs of[-1,1])for(const lv of[2,4,6]){for(const off of[.25,1.15]){const h=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,L-1.4,6),tube);h.rotation.z=Math.PI/2;h.position.set(0,lv+.9,zs*(HW-off));EG.works.add(h)}
     const pk=new THREE.Mesh(new THREE.BoxGeometry(L-1.4,.05,.85),plank);pk.position.set(0,lv,zs*(HW-.7));EG.works.add(pk)}
   const sheet=std({color:0xf2f2ee,transparent:true,opacity:.78,roughness:.9,side:THREE.DoubleSide,depthWrite:false});
   for(const w of['E','W']){const m=new THREE.Mesh(new THREE.PlaneGeometry(9.4,6.8),sheet);m.position.copy(WALLS[w].at(0,3.6,.35));m.rotation.y=WALLS[w].ry;EG.works.add(m)}
   const fp=canv(256,256),g=fp.getContext('2d');g.fillStyle='#8d8b86';g.fillRect(0,0,256,256);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;for(let i=0;i<=256;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,256);g.moveTo(0,i);g.lineTo(256,i);g.stroke()}
   const prot=new THREE.Mesh(new THREE.PlaneGeometry(L,2*HW).rotateX(-Math.PI/2),std({map:tex(fp,L/2.4,2*HW/2.4),roughness:.95}));prot.position.y=.01;EG.works.add(prot);
   const sc=canv(1024,160),s2=sc.getContext('2d');s2.fillStyle='#111';s2.fillRect(0,0,1024,160);s2.fillStyle='#fff';s2.font='600 44px "Source Sans 3",Arial,sans-serif';s2.textAlign='center';s2.fillText('MUSEO NACIONAL DEL PRADO',512,66);s2.font='34px "Source Sans 3",Arial,sans-serif';s2.fillStyle='#ddd';s2.fillText('Rehabilitación del Salón de Reinos · reapertura prevista: 2027',512,120);
   const sign=new THREE.Mesh(new THREE.PlaneGeometry(5.2,.82),std({map:tex(sc),roughness:.6}));sign.position.copy(WALLS.W.at(0,4.9,.42));sign.rotation.y=WALLS.W.ry;EG.works.add(sign);
   const lampM=new THREE.MeshBasicMaterial({color:0xfdfcf4});for(const[x,z]of[[-9,3.2],[0,-3.2],[9,3.2]]){const st2=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2.2,6),tube);st2.position.set(x,1.1,z);EG.works.add(st2);
     const lp=new THREE.Mesh(new THREE.BoxGeometry(.5,.32,.12),lampM);lp.position.set(x,2.3,z);EG.works.add(lp)}
   const mix=std({color:0x6a6862,roughness:.9});const bx=new THREE.Mesh(new THREE.BoxGeometry(1.2,.9,.8),mix);bx.position.set(4.5,.45,-2);EG.works.add(bx)}}
const LOOK=[
 {pl:0xffffff,exp:.92,hemi:.45,sun:.8,fog:null,bg:0x15100b},
 {pl:0x6a5c4a,exp:.7,hemi:.22,sun:.26,fog:[0x5a4a3a,.075],bg:0x3d3832},
 {pl:0xf0e6d2,exp:.95,hemi:.6,sun:.55,fog:null,bg:0x15100b},
 {pl:0xe9e6df,exp:1.05,hemi:.85,sun:.5,fog:[0xd8d6d0,.012],bg:0xc9c7c2},
 {pl:0xfff1dc,exp:.9,hemi:.05,sun:0,fog:null,bg:0x05040a}];
let epBuilt=false;
function applyEra(n){if(!epBuilt){buildEpochs();buildEpochs2();buildCeremony();epBuilt=true}ERA=n;const v=LOOK[n];
  const full=n===0||n===4;paintObjs.forEach(o=>o.visible=full);mesas.forEach(o=>o.visible=full);holo.visible=full;beams.visible=n!==3&&n!==4;fill.intensity=n===4?.05:.3;
  HOLO.x=n===4?-L/2+3.7:L/2-7.3;vault.material.emissiveIntensity=n===4?.1:.42;shields.forEach(s=>{if(s.userData.e0===undefined)s.userData.e0=s.material.emissiveIntensity;s.material.emissiveIntensity=n===4?s.userData.e0*.25:s.userData.e0});holo.position.x=HOLO.x;
  EG.war.visible=n===1;EG.army.visible=n===2;EG.works.visible=n===3;EG.cer.visible=n===4;EPINS.forEach(p=>p.visible=p.userData.ei.n===n);
  plaster.color.setHex(v.pl);R.toneMappingExposure=v.exp;hemi.intensity=v.hemi;sun.intensity=v.sun;
  if(!EG.env)EG.env=S.environment;const hadEnv=!!S.environment;S.environment=n===4?null:EG.env;
  const hadFog=!!S.fog;S.fog=v.fog?new THREE.FogExp2(v.fog[0],v.fog[1]):null;if(hadFog!==!!S.fog||hadEnv!==!!S.environment)S.traverse(ob=>{if(ob.material)[].concat(ob.material).forEach(m=>m.needsUpdate=true)});S.background.setHex(v.bg);
  dust.material.opacity=n===1?.95:.6;document.getElementById('sub').textContent=['Palacio del Buen Retiro, Madrid · 1630-1635','Guerra de la Independencia · 1808-1814','Museo del Ejército · 1841-2005','Museo del Prado · obras de rehabilitación','Noche de ceremonia · 1638 · recreación'][n];if(n===4){HOLO.target=.85}else if(n!==0)HOLO.target=0}
/* ---------- DETALLE DE CADA ÉPOCA ---------- */
const EPINS=[];
const EINFO={
 1:[['Un almacén de cuadros','Durante la ocupación, el salón sirvió de depósito: aquí se amontonaron muchas de las pinturas de la colección real. Una gran parte se trasladó al palacio de Buenavista, donde José Bonaparte proyectaba un museo con los cuadros españoles. La decoración de 1635 desapareció para siempre.',[-3.5,1.6,-3.6]],
    ['El Retiro, cuartel francés','Las tropas napoleónicas convirtieron el Buen Retiro en un recinto fortificado. Soldados, caballos y pertrechos ocuparon salones y jardines. La Real Fábrica de Porcelana del Retiro, transformada en fortín, quedó destruida en 1812.',[1.5,1.4,.8]],
    ['Ventanas tapiadas','Con el palacio convertido en cuartel, muchos huecos se cegaron con tablones. La luz que entraba en 1635 por veinte ventanas, pensada para iluminar los cuadros, dejó de importar.',[winX[1],2.6,HW-.6]],
    ['Un palacio en ruinas','Los bombardeos y la ocupación arrasaron el Buen Retiro. De todo el conjunto solo sobrevivieron dos edificios: este salón y el antiguo Salón de Baile, hoy Casón del Buen Retiro. Las grietas y los escombros son una evocación de ese daño.',[-12,1.2,3.4]]],
 2:[['El Museo de Artillería','En 1841 se trasladó aquí el museo militar: piezas de artillería de distintas épocas ocuparon el centro del salón. Con el tiempo se convirtió en el Museo del Ejército, uno de los más visitados de Madrid.',[battleX[2],1.6,-HW+2.2]],
    ['Banderas y trofeos','Las banderas sustituyeron a las batallas pintadas. Entre ellas, la cruz de Borgoña, el aspa roja sobre fondo blanco que llevaban los tercios en la época de Felipe IV: la misma que aparece en algunos cuadros de batallas que colgaron aquí.',[battleX[3],4.6,HW-.5]],
    ['Armaduras y uniformes','Donde estaban los retratos ecuestres de los reyes, el museo expuso armaduras y uniformes. El edificio se reformó con gusto historicista, para evocar el pasado glorioso de la monarquía y del ejército.',[L/2-.9,2.4,2.8]],
    ['De Madrid a Toledo','En 2005 empezó el traslado de las colecciones al Alcázar de Toledo, donde el Museo del Ejército reabrió en 2010. El edificio quedó vacío y pasó al Museo del Prado.',[0,2.4,0]]],
 3:[['Restos arqueológicos','Durante las obras aparecieron restos arqueológicos bajo el suelo. Su estudio obligó a retrasar los trabajos, y la reapertura se aplazó hasta 2027.',[-6,1.3,0]],
    ['Foster + Partners y Rubio Arquitectura','Los estudios de Norman Foster y Carlos Rubio ganaron el concurso internacional para rehabilitar el edificio. Su proyecto recupera la fachada sur original y los huecos de las ventanas, y convierte el salón en sede expositiva del Prado.',[-L/2+.8,4.2,0]],
    ['Andamios hasta la bóveda','La rehabilitación afecta a muros, cubiertas e instalaciones. Los andamios permiten llegar a la bóveda, donde siguen los escudos de los reinos que dan nombre a la sala.',[8,6.6,-HW+1]],
    ['Un campus para el Prado','El salón se integra en el campus del Prado junto al edificio Villanueva, el Casón y el Jerónimos. Un túnel de instalaciones bajo el suelo lo conectará con el Casón del Buen Retiro.',[10,1.5,2.4]]]};
EINFO[4]=[['Las Cortes de Castilla','En 1638 se abrieron aquí solemnemente las Cortes de Castilla. Los procuradores de las ciudades con voto se reunían con el rey, sobre todo para aprobar los servicios, es decir, los impuestos que pedía la Corona para financiar las guerras que se ven en las paredes.',[0,2.7,0]],
  ['El estrado y el dosel','En las ceremonias, el rey ocupaba un estrado bajo un dosel, un baldaquino de tela rica que marcaba el lugar del poder. No se sabe exactamente dónde se colocaba en esta sala: el modelo lo sitúa en el testero como recreación.',[-L/2+1.2,3.9,1.6]],
  ['Luz de velas','De noche, el salón se iluminaba con velas en candeleros y arañas. Con esa luz cálida y temblorosa, el oro de los marcos, la plata de los leones y los arabescos de la bóveda brillaban de otra manera.',[6,4.6,0]],
  ['Saraos y comedias','Además de las ceremonias de Estado, el salón acogía saraos y comedias de tramoya. La corte se asomaba al balcón de hierro para verlas, y el rey las presidía desde su sitio.',[-10,6.2,-HW+1]]];
function pinTex(n){const c=canv(128,128),g=c.getContext('2d');g.beginPath();g.arc(64,64,54,0,7);g.fillStyle='rgba(214,176,100,.95)';g.fill();g.lineWidth=8;g.strokeStyle='#fff';g.stroke();
  g.fillStyle='#1a120c';g.font='700 62px Cinzel,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),64,68);return tex(c)}
function buildEpochs2(){const R2=rng('epocas2'),wood=std({color:0x5a3a22,roughness:.85}),dark=std({color:0x2b2118,roughness:.9}),iron=std({color:0x30302e,metalness:.7,roughness:.45});
  const mk=(m,p)=>{if(p.position)m.position.copy(p.position);if(p.rotation)m.rotation.copy(p.rotation);return m};
  const add=(grp,geo,mat,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);grp.add(m);return m};
  /* ===== 1808 ===== */
  {const G=EG.war;
   /* tablones en las ventanas */
   const plank=std({color:0x6b5034,roughness:.95});for(const w of['N','S'])winX.forEach((u,i)=>{if((i+(w==='S'?1:0))%2)return;const W=WALLS[w];
     for(let j=0;j<4;j++){const b=new THREE.Mesh(new THREE.BoxGeometry(2.0,.2,.05),plank);b.position.copy(W.at(u,1.2+j*.8+R2()*.2,.04));b.rotation.set(0,W.ry,(R2()-.5)*.35);G.add(b)}
     const d=new THREE.Mesh(new THREE.BoxGeometry(3.5,.18,.05),plank);d.position.copy(W.at(u,2.4,.07));d.rotation.set(0,W.ry,.95*(i%4?1:-1));G.add(d)});
   /* grietas */
   const cc=canv(512,512),cg=cc.getContext('2d');cg.strokeStyle='#2a1f16';cg.lineCap='round';
   const crack=(x,y,a,len,w)=>{cg.lineWidth=w;cg.beginPath();cg.moveTo(x,y);for(let i=0;i<len;i++){a+=(R2()-.5)*.9;x+=Math.cos(a)*14;y+=Math.sin(a)*14;cg.lineTo(x,y);if(R2()<.12&&w>1.5){crack(x,y,a+(R2()-.5)*2,len/2|0,w*.6);cg.beginPath();cg.moveTo(x,y)}}cg.stroke()};
   crack(256,10,Math.PI/2,32,4.5);const cm=std({map:tex(cc),transparent:true,alphaTest:.4,roughness:1});
   for(const[w,u,y,s]of[['N',-12,4.6,4],['N',4,3.8,3.2],['S',-6,4.4,3.6],['S',9,4.2,3],['E',2.5,4.6,3],['W',-3,4.2,3.4],['N',13,4.8,2.6]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),cm);m.position.copy(WALLS[w].at(u,y,.015));m.rotation.y=WALLS[w].ry;G.add(m)}
   /* vivac: hoguera, olla, fusiles, barriles, cajas y paja */
   const cx=1.5,cz=.8;for(let i=0;i<9;i++){const a=i/9*6.28;add(G,new THREE.DodecahedronGeometry(.11,0),std({color:0x6d675e,roughness:1}),cx+Math.cos(a)*.42,.07,cz+Math.sin(a)*.42,a,a,0)}
   add(G,new THREE.CircleGeometry(.4,20),new THREE.MeshBasicMaterial({color:0x1d1611}),cx,.016,cz,-Math.PI/2);
   for(let i=0;i<4;i++)add(G,new THREE.CylinderGeometry(.04,.05,.7,6),dark,cx,.1,cz,Math.PI/2,i*.8,0);
   const flame=new THREE.MeshBasicMaterial({color:0xffa53a,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}),fl=[];
   for(let i=0;i<5;i++){const f=add(G,new THREE.ConeGeometry(.09+R2()*.05,.4+R2()*.3,8),flame,cx+(R2()-.5)*.2,.3,cz+(R2()-.5)*.2);fl.push(f)}
   const fire=new THREE.PointLight(0xff8a2a,2.2,9,2);fire.position.set(cx,.7,cz);G.add(fire);EG.fire={fl,fire};
   for(let i=0;i<3;i++){const a=i/3*6.28;add(G,new THREE.CylinderGeometry(.015,.015,1.3,5),iron,cx+Math.cos(a)*.35,.6,cz+Math.sin(a)*.35,Math.sin(a)*.27,0,-Math.cos(a)*.27)}
   add(G,new THREE.SphereGeometry(.17,12,8,0,6.28,Math.PI/2,Math.PI/2),iron,cx,.75,cz,Math.PI);
   const mx=-1.2,mz=-1.6;for(let i=0;i<5;i++){const a=i/5*6.28;const g=add(G,new THREE.CylinderGeometry(.018,.02,1.55,6),wood,mx+Math.cos(a)*.22,.72,mz+Math.sin(a)*.22,Math.sin(a)*.2,0,-Math.cos(a)*.2);
     const bay=new THREE.Mesh(new THREE.CylinderGeometry(.004,.008,.4,4),std({color:0xbfc3c7,metalness:.9,roughness:.3}));bay.position.y=.95;g.add(bay)}
   const barrel=std({color:0x6e4a2a,roughness:.8});for(const[x,z]of[[4.2,-3.3],[4.8,-3.4],[4.5,-2.7],[-8,3.3],[-8.6,3.2]]){const b=add(G,new THREE.CylinderGeometry(.3,.27,.8,14),barrel,x,.4,z);for(const y of[-.28,.28]){const r=new THREE.Mesh(new THREE.TorusGeometry(.3,.015,4,18),iron);r.rotation.x=Math.PI/2;r.position.y=y;b.add(r)}}
   for(const[x,z,s]of[[6,-3.2,.6],[6.6,-3.3,.5],[6.2,-3.25,.45]])add(G,new THREE.BoxGeometry(s*1.4,s,s),wood,x,s/2+(x===6.2?.55:0),z,0,R2()*.4,0);
   const straw=std({color:0xb59a52,roughness:1});for(const[x,z]of[[-4,1.8],[-2.6,2.4],[3.5,2.6],[-6,-.6]]){const s=add(G,new THREE.SphereGeometry(.7,12,8),straw,x,.05,z);s.scale.set(1.4,.18,.9)}
   for(const[x,z]of[[-3.6,2.0],[3.2,2.4]]){const r=add(G,new THREE.CylinderGeometry(.12,.12,.9,10),std({color:0x3f4a5a,roughness:.9}),x,.13,z,0,0,Math.PI/2)}}
  /* ===== 1841 ===== */
  {const G=EG.army,red=std({color:0x7a1414,roughness:.9}),brass=std({color:0xb08a3a,metalness:.9,roughness:.3});
   const rug=add(G,new THREE.PlaneGeometry(L-5,2.2),red,0,.013,0,-Math.PI/2);
   const bord=std({color:0xc9a24a,roughness:.7});for(const z of[-1.15,1.15])add(G,new THREE.PlaneGeometry(L-5,.12),bord,0,.015,z,-Math.PI/2);
   for(const z of[-1.55,1.55])for(let x=-L/2+3;x<=L/2-3;x+=2.4){add(G,new THREE.CylinderGeometry(.035,.05,.95,10),brass,x,.48,z);add(G,new THREE.SphereGeometry(.055,10,8),brass,x,.98,z)}
   for(const z of[-1.55,1.55]){const rp=add(G,new THREE.CylinderGeometry(.022,.022,L-6,6),red,0,.86,z,0,0,Math.PI/2)}
   /* pirámides de balas */
   const ball=std({color:0x2a2a2a,metalness:.6,roughness:.5});for(const[x,z]of[[battleX[1],-HW+2.2],[battleX[4],HW-2.2]]){let k=0;for(let lv=0;lv<4;lv++){const n=4-lv;for(let i=0;i<n;i++)for(let j=0;j<n;j++){add(G,new THREE.SphereGeometry(.09,10,8),ball,x+1.1+(i-(n-1)/2)*.18,.09+lv*.15,z+(j-(n-1)/2)*.18*(z<0?1:-1))}}}
   /* tambores */
   for(const[x,z]of[[-L/2+2.2,-2.6],[-L/2+2.6,-2.1],[L/2-2.2,2.6]]){const d=add(G,new THREE.CylinderGeometry(.25,.25,.36,18),std({color:0x8e1b1b,roughness:.6}),x,.18,z);
     const top=new THREE.Mesh(new THREE.CircleGeometry(.25,18),std({color:0xe8dcc0,roughness:.8}));top.rotation.x=-Math.PI/2;top.position.y=.181;d.add(top)}
   /* uniformes en maniquíes */
   const coat=[0x1f3768,0x2c4a2a,0x1f3768],trou=std({color:0xe9e4d8,roughness:.8});
   [['E',-1.3],['E',1.3],['W',-1.3],['W',1.3]].forEach(([w,u],i)=>{const W=WALLS[w],a=new THREE.Group();a.position.copy(W.at(u,0,.75));a.rotation.y=W.ry;
     a.add(mk(new THREE.Mesh(new THREE.BoxGeometry(.5,.25,.5),wood),{position:new THREE.Vector3(0,.125,0)}));
     for(const sx of[-1,1])a.add(mk(new THREE.Mesh(new THREE.CylinderGeometry(.07,.06,.85,8),trou),{position:new THREE.Vector3(sx*.09,.7,0)}));
     const cm=std({color:coat[i%3],roughness:.8});a.add(mk(new THREE.Mesh(new THREE.CylinderGeometry(.19,.21,.62,12),cm),{position:new THREE.Vector3(0,1.42,0)}));
     a.add(mk(new THREE.Mesh(new THREE.BoxGeometry(.06,.5,.02),std({color:0xd9c27a,metalness:.6,roughness:.4})),{position:new THREE.Vector3(0,1.45,.2)}));
     for(const sx of[-1,1]){a.add(mk(new THREE.Mesh(new THREE.CylinderGeometry(.055,.05,.6,8),cm),{position:new THREE.Vector3(sx*.25,1.4,0)}));a.add(mk(new THREE.Mesh(new THREE.BoxGeometry(.14,.03,.1),std({color:0xd9c27a,metalness:.7,roughness:.3})),{position:new THREE.Vector3(sx*.2,1.74,0)}))}
     a.add(mk(new THREE.Mesh(new THREE.SphereGeometry(.11,12,8),std({color:0xd8cfc2,roughness:.7})),{position:new THREE.Vector3(0,1.86,0)}));
     a.add(mk(new THREE.Mesh(new THREE.CylinderGeometry(.11,.1,.22,12),std({color:0x151515,roughness:.5})),{position:new THREE.Vector3(0,2.04,0)}));G.add(a)});
   /* lámparas eléctricas */
   const bulb=new THREE.MeshBasicMaterial({color:0xfff2c8});for(const x of[-10,0,10]){const g=new THREE.Group();g.position.set(x,H-1.6,0);
     g.add(mk(new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,1.6,4),iron),{position:new THREE.Vector3(0,.8,0)}));
     const ring=new THREE.Mesh(new THREE.TorusGeometry(.6,.03,6,28),brass);ring.rotation.x=Math.PI/2;g.add(ring);
     for(let i=0;i<10;i++){const a=i/10*6.28;g.add(mk(new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),bulb),{position:new THREE.Vector3(Math.cos(a)*.6,.06,Math.sin(a)*.6)}))}G.add(g)}}
  /* ===== HOY ===== */
  {const G=EG.works,tube=std({color:0x9aa3a8,metalness:.8,roughness:.4}),yel=std({color:0xf2c200,roughness:.6}),org=std({color:0xf06a1a,roughness:.6});
   /* arriostramientos y escaleras */
   for(const zs of[-1,1])for(let x=-L/2+.8;x<L/2-2.8;x+=4.1){const d=add(G,new THREE.CylinderGeometry(.02,.02,Math.hypot(2.05,2),5),tube,x+1.02,3,zs*(HW-.25),0,0,Math.atan2(2.05,2));d.rotation.z=Math.atan2(2.05,2)*(x%8.2<4?1:-1)}
   for(const[x,zs]of[[-12,-1],[5,1]]){const g=new THREE.Group();g.position.set(x,0,zs*(HW-1.6));for(const s of[-.22,.22])g.add(mk(new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,6.2,6),yel),{position:new THREE.Vector3(s,3.1,0)}));
     for(let y=.3;y<6;y+=.35)g.add(mk(new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.44,5),yel),{position:new THREE.Vector3(0,y,0),rotation:new THREE.Euler(0,0,Math.PI/2)}));g.rotation.x=zs*-.12;G.add(g)}
   /* malla de obra */
   const mc=canv(128,128),mg=mc.getContext('2d');mg.strokeStyle='rgba(40,120,60,.85)';mg.lineWidth=3;for(let i=0;i<=128;i+=16){mg.beginPath();mg.moveTo(i,0);mg.lineTo(i,128);mg.moveTo(0,i);mg.lineTo(128,i);mg.stroke()}
   const mesh=std({map:tex(mc,8,4),transparent:true,alphaTest:.3,side:THREE.DoubleSide,roughness:.9});for(const zs of[-1,1])for(const x of[-9,7]){add(G,new THREE.PlaneGeometry(6,4.2),mesh,x,4.4,zs*(HW-1.2),0,0,0)}
   /* excavación arqueológica */
   const soil=canv(256,256),sg2=soil.getContext('2d');sg2.fillStyle='#6b4d32';sg2.fillRect(0,0,256,256);for(let i=0;i<2500;i++){sg2.fillStyle=`rgba(${60+R2()*80|0},${40+R2()*50|0},${25+R2()*30|0},.5)`;sg2.fillRect(R2()*256,R2()*256,3,3)}
   const px=-6,pw=4.4,pd=3;add(G,new THREE.PlaneGeometry(pw,pd),std({map:tex(soil),roughness:1}),px,.022,0,-Math.PI/2);
   const stone=std({color:0xa79a86,roughness:1});for(let i=0;i<7;i++)add(G,new THREE.BoxGeometry(.5,.18,.32),stone,px-1.5+i*.5,.1,-.6+(i%2)*.05,0,(R2()-.5)*.1,0);
   for(let i=0;i<4;i++)add(G,new THREE.BoxGeometry(.32,.16,.5),stone,px+1.4,.09,-.3+i*.5);
   add(G,new THREE.CylinderGeometry(.35,.38,.12,16),stone,px-.8,.07,.8);
   const str=new THREE.MeshBasicMaterial({color:0xf2f2f2});for(let i=-2;i<=2;i++)add(G,new THREE.BoxGeometry(.008,.008,pd),str,px+i*pw/4,.06,0);for(let j=-1;j<=1;j++)add(G,new THREE.BoxGeometry(pw,.008,.008),str,px,.06,j*pd/3);
   for(const[x,z]of[[px-pw/2,-pd/2],[px+pw/2,-pd/2],[px-pw/2,pd/2],[px+pw/2,pd/2]])add(G,new THREE.CylinderGeometry(.03,.03,1.0,6),tube,x-.15*Math.sign(x-px),.5,z+.15*Math.sign(-z));
   for(const[x0,z0,x1,z1]of[[px-pw/2-.15,-pd/2-.15,px+pw/2+.15,-pd/2-.15],[px-pw/2-.15,pd/2+.15,px+pw/2+.15,pd/2+.15],[px-pw/2-.15,-pd/2-.15,px-pw/2-.15,pd/2+.15],[px+pw/2+.15,-pd/2-.15,px+pw/2+.15,pd/2+.15]]){
     const len=Math.hypot(x1-x0,z1-z0),c=canv(256,32),g=c.getContext('2d');for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#d22';g.fillRect(i*32,0,32,32)}
     const t=add(G,new THREE.PlaneGeometry(len,.12),std({map:tex(c,len/2,1),side:THREE.DoubleSide,roughness:.7}),(x0+x1)/2,.85,(z0+z1)/2,0,Math.atan2(-(z1-z0),x1-x0),0)}
   for(let i=0;i<3;i++){const s=add(G,new THREE.SphereGeometry(.6,12,8),std({map:tex(soil),roughness:1}),px+3+i*.6,.02,1.6-i*.4);s.scale.set(1,.35+i*.08,.8)}
   /* plataforma elevadora junto a la bóveda */
   {const g=new THREE.Group();g.position.set(8,0,-2.6);g.add(mk(new THREE.Mesh(new THREE.BoxGeometry(2.4,.5,1.2),org),{position:new THREE.Vector3(0,.35,0)}));
    for(const wx of[-.9,.9])for(const wz of[-.55,.55])g.add(mk(new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.12,14),dark),{position:new THREE.Vector3(wx,.16,wz),rotation:new THREE.Euler(Math.PI/2,0,0)}));
    for(let i=0;i<4;i++)for(const s of[-1,1])g.add(mk(new THREE.Mesh(new THREE.BoxGeometry(.06,1.6,.05),tube),{position:new THREE.Vector3(0,1.15+i*1.3,s*.5),rotation:new THREE.Euler(0,0,(i%2?1:-1)*1.1)}));
    g.add(mk(new THREE.Mesh(new THREE.BoxGeometry(2.4,.08,1.3),org),{position:new THREE.Vector3(0,6.0,0)}));
    for(const s of[-1,1])g.add(mk(new THREE.Mesh(new THREE.BoxGeometry(2.4,.04,.04),yel),{position:new THREE.Vector3(0,6.9,s*.62)}));
    g.add(mk(new THREE.Mesh(new THREE.BoxGeometry(.4,.25,.1),new THREE.MeshBasicMaterial({color:0xfdfcf4})),{position:new THREE.Vector3(.6,6.4,0),rotation:new THREE.Euler(-.6,0,0)}));G.add(g)}
   /* conos, palés y sacos */
   for(const[x,z]of[[-9,-1.6],[-3,1.6],[1,-1.4],[12,1.2]]){add(G,new THREE.ConeGeometry(.15,.5,14),org,x,.25,z);add(G,new THREE.CylinderGeometry(.152,.13,.06,14),std({color:0xffffff,roughness:.5}),x,.3,z)}
   for(const[x,z]of[[12,-2.2],[-13,2.2]]){add(G,new THREE.BoxGeometry(1.2,.14,1.0),std({color:0xc9a46a,roughness:.9}),x,.07,z);for(let i=0;i<4;i++)add(G,new THREE.BoxGeometry(.5,.16,.38),std({color:0xe2dcc8,roughness:1}),x-.27+(i%2)*.54,.22+(i>1?.16:0),z-.2+(i%2)*.1)}
   const cable=std({color:0x111111,roughness:.6});add(G,new THREE.TorusGeometry(.35,.03,6,24),cable,11.5,.03,-1,-Math.PI/2)}
  /* ===== PINES ===== */
  for(const n of[1,2,3,4])EINFO[n].forEach(([t,d,p],k)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:pinTex(k+1),depthTest:false,transparent:true}));sp.scale.set(.42,.42,1);sp.position.set(...p);sp.renderOrder=20;sp.userData.ei={n,k};sp.visible=false;S.add(sp);EPINS.push(sp)})}
function epochTick(now){if(ERA===1&&EG.fire){const t=now/1000;EG.fire.fl.forEach((f,i)=>{f.scale.y=.8+.35*Math.sin(t*9+i*1.7)*Math.sin(t*5.3+i);f.scale.x=f.scale.z=.9+.15*Math.sin(t*7+i)});EG.fire.fire.intensity=2+.6*Math.sin(t*13)*Math.sin(t*7.7)}
  if(ERA)EPINS.forEach(p=>{if(p.visible){const s=.42+.04*Math.sin(now/300+p.userData.ei.k);p.scale.set(s,s,1)}})}

/* ---------- 1638: CEREMONIA ---------- */
function courtCanvas(kind){const W=300,H=1000,c=canv(W,H),g=c.getContext('2d'),X=W/2;const F=(col,fn)=>{g.fillStyle=col;g.beginPath();fn();g.fill()};
  if(kind===1){/* dama con guardainfante */
    F('#3a3a3a',()=>{g.moveTo(X-30,330);g.lineTo(X+30,330);g.lineTo(X+140,940);g.quadraticCurveTo(X,990,X-140,940);g.closePath()});
    F('#555',()=>{g.ellipse(X,345,128,26,0,0,7)});F('#4a4a4a',()=>{g.moveTo(X-44,170);g.lineTo(X+44,170);g.lineTo(X+30,340);g.lineTo(X-30,340);g.closePath()});
    for(const s of[-1,1])F('#5a5a5a',()=>{g.moveTo(X+s*44,175);g.quadraticCurveTo(X+s*80,250,X+s*60,330);g.lineTo(X+s*44,330);g.quadraticCurveTo(X+s*52,260,X+s*34,200);g.closePath()});
    F('#eee',()=>{g.ellipse(X,160,52,14,0,0,7)});F('#cfcfcf',()=>{g.ellipse(X,110,28,36,0,0,7)});F('#2a2a2a',()=>{g.ellipse(X,95,46,40,0,Math.PI,0)});F('#2a2a2a',()=>{g.ellipse(X,98,54,22,0,0,7)})}
  else{/* cortesano de negro con golilla */
    F('#333',()=>{g.moveTo(X-52,180);g.quadraticCurveTo(X-80,420,X-70,610);g.lineTo(X+70,610);g.quadraticCurveTo(X+80,420,X+52,180);g.closePath()});
    F('#4a4a4a',()=>{g.moveTo(X-44,180);g.lineTo(X+44,180);g.lineTo(X+40,460);g.lineTo(X-40,460);g.closePath()});
    F('#555',()=>{g.ellipse(X,500,58,48,0,0,7)});
    for(const s of[-1,1]){F('#3c3c3c',()=>{g.moveTo(X+s*14,540);g.lineTo(X+s*36,540);g.lineTo(X+s*32,930);g.lineTo(X+s*18,930);g.closePath()});F('#2e2e2e',()=>{g.ellipse(X+s*25,945,20,10,0,0,7)})}
    g.strokeStyle='#999';g.lineWidth=5;g.beginPath();g.moveTo(X+40,470);g.lineTo(X+86,860);g.stroke();
    F('#f2f2f2',()=>{g.ellipse(X,168,58,13,0,0,7)});F('#cfcfcf',()=>{g.ellipse(X,115,27,38,0,0,7)});F('#2a2a2a',()=>{g.ellipse(X,100,32,34,0,Math.PI*1.05,-Math.PI*.05)});
    g.strokeStyle='#2a2a2a';g.lineWidth=2.5;g.beginPath();g.moveTo(X-14,133);g.quadraticCurveTo(X-22,132,X-24,124);g.moveTo(X+14,133);g.quadraticCurveTo(X+22,132,X+24,124);g.stroke()}
  const o=canv(W,H),q=o.getContext('2d');q.shadowColor='#fff';q.shadowBlur=14;q.drawImage(c,0,0);q.shadowBlur=0;q.drawImage(c,0,0);return o}
let courtiers=[];
function buildCeremony(){const G=EG.cer,R3=rng('ceremonia');
  /* ventanas de noche */
  const night=new THREE.MeshBasicMaterial({color:0x0b1020});for(const w of['N','S'])for(const u of winX){for(const[y,h,ww]of[[.78+1.65,3.3,1.6],[6.08+.5,1.0,1.3]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(ww,h),night);m.position.copy(WALLS[w].at(u,y,-.3));m.rotation.y=WALLS[w].ry;G.add(m)}}
  /* velas */
  const flameM=new THREE.MeshBasicMaterial({color:0xffc46a,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}),wax=new THREE.MeshStandardMaterial({color:0xf3ead2,roughness:.6}),silver=new THREE.MeshStandardMaterial({color:0xd9dde2,metalness:.95,roughness:.25});
  const flames=[];const candle=(x,y,z,par)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.018,.02,.22,8),wax);c.position.set(x,y+.11,z);(par||G).add(c);const f=new THREE.Mesh(new THREE.ConeGeometry(.022,.07,8),flameM);f.position.set(x,y+.26,z);(par||G).add(f);flames.push(f)};
  /* candeleros sobre las consolas */
  for(const w of['N','S'])for(const u of battleX.slice(1,5))for(const s of[-1,1]){const p=WALLS[w].at(u+s*.55,0,.42);const st2=new THREE.Mesh(new THREE.CylinderGeometry(.05,.08,.4,10),silver);st2.position.set(p.x,1.06,p.z);G.add(st2);candle(p.x,1.26,p.z)}
  /* arañas */
  const lamps=[];for(const x of[-11,-5.5,0,5.5,11]){const g=new THREE.Group();g.position.set(x,4.6,0);
    g.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,3.2,4),silver),{}));g.children[0].position.y=1.6;
    const r=new THREE.Mesh(new THREE.TorusGeometry(.7,.035,8,30),silver);r.rotation.x=Math.PI/2;g.add(r);const r2=new THREE.Mesh(new THREE.TorusGeometry(.38,.03,8,24),silver);r2.rotation.x=Math.PI/2;r2.position.y=.35;g.add(r2);
    for(let i=0;i<12;i++){const a=i/12*6.28;candle(Math.cos(a)*.7,0,Math.sin(a)*.7,g)}for(let i=0;i<6;i++){const a=i/6*6.28+.3;candle(Math.cos(a)*.38,.35,Math.sin(a)*.38,g)}
    G.add(g);const L2=new THREE.PointLight(0xffb05a,1.5,13,1.6);L2.position.set(x,4.2,0);G.add(L2);lamps.push(L2)}
  /* estrado, dosel y silla */
  const red=new THREE.MeshStandardMaterial({color:0x6e0f14,roughness:.7}),gold=new THREE.MeshStandardMaterial({color:0xc9a24a,metalness:.85,roughness:.3});
  const dc=canv(256,256),dg=dc.getContext('2d');dg.fillStyle='#6a0d12';dg.fillRect(0,0,256,256);dg.strokeStyle='rgba(214,176,100,.55)';dg.lineWidth=3;for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){dg.beginPath();dg.ellipse(x+32,y+32,18,26,0,0,7);dg.moveTo(x+32,y+6);dg.lineTo(x+32,y+58);dg.stroke()}
  const broc=new THREE.MeshStandardMaterial({map:tex(dc,3,3),roughness:.65});
  const ex=-L/2;const est=new THREE.Mesh(new THREE.BoxGeometry(2.6,.36,4.4),red);est.position.set(ex+1.3+.05,.18,0);G.add(est);
  for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(2.62,.06,.06),gold);b.position.set(ex+1.35,.36,s*2.2);G.add(b)}
  const step=new THREE.Mesh(new THREE.BoxGeometry(.5,.18,3.2),red);step.position.set(ex+2.85,.09,0);G.add(step);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(3.4,4.2),broc);back.position.set(ex+.06,2.4,0);back.rotation.y=Math.PI/2;G.add(back);
  const can=new THREE.Mesh(new THREE.BoxGeometry(1.9,.32,3.6),broc);can.position.set(ex+.95,4.55,0);G.add(can);
  for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.BoxGeometry(1.9,.5,.04),broc);f.position.set(ex+.95,4.2,s*1.8);G.add(f)}
  const fr=new THREE.Mesh(new THREE.BoxGeometry(.04,.5,3.6),broc);fr.position.set(ex+1.9,4.2,0);G.add(fr);
  const fringe=new THREE.Mesh(new THREE.BoxGeometry(.05,.06,3.64),gold);fringe.position.set(ex+1.92,3.96,0);G.add(fringe);
  const chair=new THREE.Group();chair.position.set(ex+.9,.36,0);chair.rotation.y=Math.PI/2;
  chair.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(.8,.12,.7),red),{}));chair.children[0].position.y=.5;
  const cb=new THREE.Mesh(new THREE.BoxGeometry(.8,1.1,.1),red);cb.position.set(0,1.1,-.32);chair.add(cb);
  for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,.7),gold);a.position.set(s*.42,.8,0);chair.add(a);for(const zz of[-.3,.3]){const l=new THREE.Mesh(new THREE.BoxGeometry(.07,.5,.07),gold);l.position.set(s*.36,.22,zz);chair.add(l)}}
  G.add(chair);
  /* alfombra */
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(L-4,2.6),new THREE.MeshStandardMaterial({map:tex(dc,10,1),roughness:.8}));rug.rotation.x=-Math.PI/2;rug.position.set(1,.012,0);G.add(rug);
  /* la corte, en holograma */
  const texs=[0,1].map(k=>{const t=new THREE.CanvasTexture(courtCanvas(k));t.encoding=THREE.sRGBEncoding;return t});
  const mats=texs.map(t=>new THREE.ShaderMaterial({uniforms:{uTime:HU.uTime,uOp:{value:0},uGl:HU.uGl,uMap:{value:t}},vertexShader:kingMat.vertexShader,fragmentShader:kingMat.fragmentShader,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
  for(const zs of[-1,1])for(let x=-12;x<=12.5;x+=1.45){if(Math.abs(x)<.5)continue;const k=(R3()<.3)?1:0;const h=k?1.72:1.85,w=h*.3;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w*(k?1.25:1),h),mats[k]);m.position.set(x+(R3()-.5)*.3,h/2,zs*(1.9+R3()*.5));m.userData.ph=R3()*6;G.add(m);courtiers.push(m)}
  EG.cerFx={flames,lamps,mats}}
function cerTick(now){if(ERA!==4||!EG.cerFx)return;const t=now/1000,fx=EG.cerFx;
  fx.flames.forEach((f,i)=>{f.scale.y=.85+.25*Math.sin(t*11+i*2.1)*Math.sin(t*6.7+i)});fx.lamps.forEach((l,i)=>l.intensity=1.4+.25*Math.sin(t*9+i*3)*Math.sin(t*5.1+i));
  fx.mats.forEach(m=>m.uniforms.uOp.value=Math.min(.75,m.uniforms.uOp.value+.01));
  courtiers.forEach(m=>{m.rotation.y=Math.atan2(cam.position.x-m.position.x,cam.position.z-m.position.z)})}
