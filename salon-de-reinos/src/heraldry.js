/* ---------- HERÁLDICA: los 24 escudos de la bóveda ---------- */
const HC={g:'#b3282b',o:'#dcb043',a:'#f3efe5',z:'#1f55a6',s:'#1c1a18',v:'#2e7c3a',p:'#7a3478',n:'#c98a5e'};
const ESCUDOS=[
 ['castilla','Reinos de Castilla y de León','Cuartelado: 1.º y 4.º, de gules, un castillo de oro; 2.º y 3.º, de plata, un león rampante de púrpura, coronado de oro.','En la bóveda los leones se ven rojizos y sin corona clara. Ocupa la cabecera, junto al trono.'],
 ['aragon','Reino de Aragón','Tal como está pintado: en la mitad superior, de oro, cuatro palos de gules; en la inferior, a la izquierda, la cruz de San Jorge con cuatro cabezas de moro (Alcoraz) y, a la derecha, una cruz roja sobre campo azul (la de Íñigo Arista).','Es la forma compuesta de las armas de Aragón, no solo los palos. Ocupa la cabecera, junto al de Castilla.'],
 ['cerdena','Reino de Cerdeña','De plata, una cruz de gules acompañada de cuatro cabezas de moro de sable con vendas de plata.',''],
 ['cordoba','Reino de Córdoba','Tal como está pintado: de plata, un león rampante de sable; bordura lisa de gules.','Identificado por la cartela «CORDOBA» pintada bajo el escudo.'],
 ['galicia','Reino de Galicia','Tal como está pintado: de gules, un cáliz cubierto (copón) de oro, acompañado de cruces de plata.','En la bóveda el campo es rojo, no azul como en el escudo actual de Galicia.'],
 ['granada','Reino de Granada','De plata, una granada al natural, abierta de gules y con tallo y hojas de sinople.',''],
 ['jaen','Reino de Jaén','Cuartelado de plata y de gules; bordura componada de Castilla y León (castillos y leones).','Versión usada desde 1466; en el siglo XIX la plata se cambió por oro.'],
 ['mexico','Reino de México (Nueva España)','De azur, un castillo de oro sobre una laguna con tres puentes, sostenido por dos leones rampantes; bordura de oro con hojas de nopal de sinople.','Son las armas concedidas a la Ciudad de México en 1523, con las que solía representarse el reino.'],
 ['murcia','Reino de Murcia','De gules, seis coronas reales de oro.','La séptima corona se añadió en 1709, ya con Felipe V.'],
 ['napoles','Reino de Nápoles','Tal como está pintado: de plata, una cruz potenzada de oro acompañada de cuatro crucetas (la cruz de Jerusalén).','En la bóveda Nápoles se representa solo con la cruz de Jerusalén. En las armas grandes de los Austrias lleva además Hungría y Anjou. Identificado por su cartela.'],
 ['navarra','Reino de Navarra','De gules, cadenas de oro puestas en cruz, en aspa y en orla, con una esmeralda en el centro.','Su sitio está confirmado por la cartela «NAVARRA», en la cabecera opuesta al trono, pero en las fotos se ve demasiado pequeño para recortarlo.'],
 ['portugal','Reino de Portugal','De plata, cinco escudetes de azur en cruz, cada uno con cinco bezantes de plata; bordura de gules con siete castillos de oro.','Portugal formó parte de la monarquía de 1580 a 1640.'],
 ['sevilla','Reino de Sevilla','De azur, un rey sentado en su trono, de oro.','Es el «rey mayestático» de los armoriales; la ciudad de Sevilla representa a San Fernando entronizado.'],
 ['sicilia','Reino de Sicilia','Flanqueado en aspa: en jefe y en punta, de oro con cuatro palos de gules; en los flancos, de plata con un águila de sable.',''],
 ['toledo','Reino de Toledo','De azur, una corona imperial de oro.','Así está pintado, identificado por la cartela «TOLEDO». La ciudad usaba otro escudo, con un emperador en su trono.'],
 ['valencia','Reino de Valencia','En losange, de oro, cuatro palos de gules, timbrado de corona real.',''],
 ['cataluna','Principado de Cataluña','De oro, cuatro palos de gules.','Las mismas armas que Aragón.'],
 ['austria','Archiducado de Austria','De gules, una faja de plata.',''],
 ['borgona','Ducado de Borgoña','Bandado de oro y de azur, con bordura de gules (Borgoña antiguo).','En las armas reales aparecen tanto el Borgoña antiguo como el moderno (lises con bordura componada).'],
 ['brabante','Ducado de Brabante','De sable, un león rampante de oro.',''],
 ['milan','Ducado de Milán','Tal como está pintado: de plata, una sierpe ondulante de sinople, coronada, que engulle a un niño (el «biscione» de los Visconti).','En la bóveda solo aparece la sierpe. En las armas completas del ducado va cuartelada con el águila imperial.'],
 ['flandes','Condado de Flandes','De oro, un león rampante de sable.',''],
 ['vizcaya','Señorío de Vizcaya','De plata, un árbol de sinople (el roble de Guernica) y dos lobos de sable pasantes.','Versión simplificada; con el tiempo se añadieron cruces y una bordura.'],
 ['peru','Reino del Perú','De azur, tres coronas de oro bajo una estrella de oro; bordura de gules con la divisa «Hoc signum vere regum est».','Son las armas de Lima, la Ciudad de los Reyes (1537), con las que solía representarse el reino.']];

function hShield(g){g.beginPath();g.moveTo(-.5,-.55);g.lineTo(.5,-.55);g.lineTo(.5,.1);g.arc(0,.1,.5,0,Math.PI);g.closePath()}
function hLozenge(g){g.beginPath();g.moveTo(0,-.6);g.lineTo(.45,0);g.lineTo(0,.62);g.lineTo(-.45,0);g.closePath()}
function hLion(g,c,crown){g.save();g.fillStyle=c;g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';
  const L=(w,pts)=>{g.lineWidth=w;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.stroke()};
  // cola en S con borla
  g.lineWidth=.04;g.beginPath();g.moveTo(.12,.12);g.bezierCurveTo(.36,.05,.18,-.18,.3,-.3);g.stroke();g.beginPath();g.ellipse(.31,-.35,.04,.065,.3,0,7);g.fill();
  // patas traseras
  L(.085,[[.08,.18],[.13,.32],[.06,.46]]);L(.05,[[.06,.46],[-.06,.47]]);
  L(.075,[[-.02,.22],[-.12,.3],[-.2,.24]]);L(.04,[[-.2,.24],[-.27,.28]]);
  g.beginPath();g.ellipse(.07,.2,.1,.13,-.3,0,7);g.fill();
  // cuerpo
  g.save();g.translate(0,0);g.rotate(.42);g.beginPath();g.ellipse(0,0,.1,.27,0,0,7);g.fill();g.restore();
  // patas delanteras alzadas
  L(.07,[[-.1,-.12],[-.27,-.2],[-.38,-.3]]);L(.03,[[-.38,-.3],[-.44,-.32]]);L(.03,[[-.38,-.3],[-.43,-.25]]);
  L(.065,[[-.08,-.02],[-.25,.0],[-.35,-.07]]);L(.03,[[-.35,-.07],[-.42,-.07]]);L(.03,[[-.35,-.07],[-.39,-.01]]);
  // melena
  for(const[x,y,r]of[[-.13,-.22,.12],[-.06,-.3,.08],[-.2,-.3,.08],[-.04,-.17,.08],[-.17,-.13,.07]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  // cabeza
  g.beginPath();g.ellipse(-.24,-.36,.085,.07,-.2,0,7);g.fill();g.beginPath();g.ellipse(-.32,-.34,.055,.04,-.1,0,7);g.fill();
  g.beginPath();g.moveTo(-.2,-.42);g.lineTo(-.18,-.49);g.lineTo(-.15,-.41);g.fill();
  g.fillStyle='#b3282b';g.beginPath();g.moveTo(-.35,-.31);g.quadraticCurveTo(-.42,-.3,-.44,-.26);g.lineTo(-.37,-.29);g.fill();
  g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(-.26,-.38,.012,0,7);g.fill();
  if(crown){g.fillStyle='#dcb043';g.beginPath();g.moveTo(-.3,-.43);g.lineTo(-.3,-.52);g.lineTo(-.26,-.47);g.lineTo(-.22,-.55);g.lineTo(-.18,-.47);g.lineTo(-.14,-.52);g.lineTo(-.14,-.43);g.fill()}
  g.restore()}
function hCastle(g,c,win){g.fillStyle=c;g.fillRect(-.36,-.05,.72,.42);g.fillRect(-.36,-.24,.18,.2);g.fillRect(.18,-.24,.18,.2);g.fillRect(-.12,-.42,.24,.38);
  for(const x of[-.36,-.27,.18,.27])g.fillRect(x,-.31,.09,.08);for(const x of[-.12,-.04,.04])g.fillRect(x,-.5,.08,.09);
  g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.012;for(let y=0;y<.37;y+=.09){g.beginPath();g.moveTo(-.36,-.05+y);g.lineTo(.36,-.05+y);g.stroke()}
  g.fillStyle=win||HC.z;g.beginPath();g.moveTo(-.07,.37);g.lineTo(-.07,.2);g.arc(0,.2,.07,Math.PI,0);g.lineTo(.07,.37);g.fill();g.fillRect(-.03,-.3,.06,.1);g.fillRect(-.3,-.17,.05,.08);g.fillRect(.25,-.17,.05,.08)}
function hEagle(g,c,crown){g.fillStyle=c;g.beginPath();g.ellipse(0,.03,.09,.2,0,0,7);g.fill();g.beginPath();g.arc(-.03,-.25,.065,0,7);g.fill();g.beginPath();g.moveTo(-.08,-.27);g.lineTo(-.16,-.23);g.lineTo(-.08,-.21);g.fill();
  for(const s of[-1,1]){g.beginPath();const W=[[.06,-.12],[.18,-.3],[.44,-.38],[.41,-.28],[.47,-.22],[.39,-.16],[.44,-.08],[.33,-.04],[.35,.05],[.2,.0],[.08,.07]];g.moveTo(s*W[0][0],W[0][1]);for(const p of W.slice(1))g.lineTo(s*p[0],p[1]);g.closePath();g.fill()}
  g.beginPath();g.moveTo(-.07,.2);g.lineTo(.07,.2);g.lineTo(.13,.4);g.lineTo(0,.33);g.lineTo(-.13,.4);g.fill();
  g.strokeStyle=c;g.lineWidth=.04;for(const s of[-1,1]){g.beginPath();g.moveTo(s*.05,.16);g.lineTo(s*.17,.3);g.lineTo(s*.22,.28);g.stroke()}
  if(crown){g.fillStyle=HC.o;g.beginPath();g.moveTo(-.09,-.31);g.lineTo(-.09,-.38);g.lineTo(-.05,-.34);g.lineTo(-.02,-.41);g.lineTo(.02,-.34);g.lineTo(.04,-.38);g.lineTo(.04,-.31);g.fill()}}
function hCrown(g,c,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.moveTo(-.5,.2);g.lineTo(-.5,-.05);g.lineTo(-.32,.08);g.lineTo(-.18,-.3);g.lineTo(0,.02);g.lineTo(.18,-.3);g.lineTo(.32,.08);g.lineTo(.5,-.05);g.lineTo(.5,.2);g.closePath();g.fill();
  g.fillRect(-.52,.18,1.04,.14);for(const xx of[-.18,0,.18]){g.beginPath();g.arc(xx,xx?-.32:-.02,.06,0,7);g.fill()}g.fillStyle=HC.g;g.fillRect(-.06,.21,.12,.08);g.restore()}
function hLis(g,c,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.moveTo(0,-.5);g.quadraticCurveTo(.16,-.2,0,.05);g.quadraticCurveTo(-.16,-.2,0,-.5);g.fill();
  for(const k of[-1,1]){g.beginPath();g.moveTo(k*.05,0);g.quadraticCurveTo(k*.45,-.25,k*.35,.12);g.quadraticCurveTo(k*.28,-.02,k*.05,.08);g.fill()}g.fillRect(-.25,.06,.5,.09);g.beginPath();g.moveTo(-.08,.15);g.lineTo(.08,.15);g.lineTo(0,.4);g.fill();g.restore()}
function hCrossPotent(g,c,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.fillRect(-.07,-.5,.14,1);g.fillRect(-.5,-.07,1,.14);g.fillRect(-.22,-.55,.44,.1);g.fillRect(-.22,.45,.44,.1);g.fillRect(-.55,-.22,.1,.44);g.fillRect(.45,-.22,.1,.44);g.restore()}
function hMoor(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=HC.s;g.beginPath();g.moveTo(.18,-.38);g.quadraticCurveTo(.36,-.1,.24,.22);g.lineTo(.16,.42);g.lineTo(-.14,.42);g.lineTo(-.12,.24);g.quadraticCurveTo(-.2,.2,-.18,.12);g.lineTo(-.26,.06);g.lineTo(-.2,.0);g.lineTo(-.3,-.06);g.quadraticCurveTo(-.22,-.42,.18,-.38);g.fill();
  g.fillStyle=HC.a;g.beginPath();g.moveTo(-.27,-.16);g.lineTo(.3,-.22);g.lineTo(.31,-.11);g.lineTo(-.26,-.05);g.fill();g.beginPath();g.moveTo(.28,-.18);g.lineTo(.48,-.06);g.lineTo(.42,.02);g.lineTo(.28,-.1);g.fill();g.restore()}
function hChain(g){g.strokeStyle=HC.o;g.lineWidth=.06;const seg=(x0,y0,x1,y1)=>{const n=10;for(let i=0;i<n;i++){const t=(i+.5)/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;g.beginPath();g.ellipse(x,y,.045,.026,Math.atan2(y1-y0,x1-x0),0,7);g.stroke()}};
  g.lineWidth=.025;seg(0,-.5,0,.58);seg(-.46,.03,.46,.03);seg(-.42,-.45,.38,.45);seg(.42,-.45,-.38,.45);seg(-.44,-.5,.44,-.5);seg(-.44,-.5,-.44,.12);seg(.44,-.5,.44,.12);
  g.beginPath();g.arc(0,.1,.44,0,Math.PI);g.stroke();g.fillStyle='#1b9a54';g.beginPath();g.arc(0,.03,.07,0,7);g.fill()}
function hBordure(g,col,w){g.save();hShield(g);g.clip();g.lineWidth=w*2;g.strokeStyle=col;hShield(g);g.stroke();g.restore()}
function hBordureItems(g,n,fn){const pts=[];for(let i=0;i<n;i++){const t=i/n;let x,y;const per=[1.06,1.0,1.3];
    if(t<.22){x=-.43;y=-.48+t/.22*.62}else if(t<.78){const a=Math.PI-(t-.22)/.56*Math.PI;x=Math.cos(a)*.43;y=.1+Math.sin(a)*.43}else{x=.43;y=.14-(t-.78)/.22*.62}pts.push([x,y])}
  pts.push([-.2,-.48],[.2,-.48],[0,-.48]);pts.forEach((p,i)=>fn(p[0],p[1],i))}
function hTree(g){g.fillStyle='#5a3a1e';g.fillRect(-.04,-.1,.08,.32);g.fillStyle=HC.v;for(const[x,y,r]of[[0,-.3,.2],[-.16,-.2,.14],[.16,-.2,.14],[0,-.14,.16]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
function hWolf(g,x,y,s,dir){g.save();g.translate(x,y);g.scale(s*dir,s);g.fillStyle=HC.s;g.beginPath();g.ellipse(0,0,.3,.11,0,0,7);g.fill();g.beginPath();g.moveTo(-.26,-.05);g.lineTo(-.42,-.12);g.lineTo(-.5,-.05);g.lineTo(-.38,.02);g.fill();g.beginPath();g.moveTo(-.4,-.12);g.lineTo(-.38,-.2);g.lineTo(-.34,-.11);g.fill();
  g.strokeStyle=HC.s;g.lineWidth=.06;for(const lx of[-.2,-.1,.12,.22]){g.beginPath();g.moveTo(lx,.05);g.lineTo(lx+.03,.25);g.stroke()}g.beginPath();g.moveTo(.28,-.02);g.quadraticCurveTo(.45,.0,.48,.15);g.stroke();g.restore()}

function hArms(g,id){const f=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};const all=c=>f(c,-.6,-.7,1.2,1.4);
  const pales=(x0=-.5,w0=1)=>{f(HC.o,x0,-.7,w0,1.4);for(let i=0;i<4;i++)f(HC.g,x0+w0*(1+i*2)/9,-.7,w0/9,1.4)};
  const sub=(x,y,s,fn)=>{g.save();g.translate(x,y);g.scale(s,s);fn();g.restore()};
  switch(id){
  case'castilla':f(HC.g,-.5,-.55,.5,.58);f(HC.a,0,-.55,.5,.58);f(HC.a,-.5,.03,.5,.6);f(HC.g,0,.03,.5,.6);sub(-.25,-.26,.5,()=>hCastle(g,HC.o));sub(.25,.33,.5,()=>hCastle(g,HC.o));sub(.25,-.26,.5,()=>hLion(g,HC.p,1));sub(-.25,.33,.5,()=>hLion(g,HC.p,1));break;
  case'aragon':case'cataluna':pales();break;
  case'valencia':pales(-.45,.9);break;
  case'navarra':all(HC.g);hChain(g);break;
  case'granada':all(HC.a);g.strokeStyle='#4a2a14';g.lineWidth=.03;g.beginPath();g.moveTo(0,.32);g.lineTo(0,.5);g.stroke();g.fillStyle=HC.v;for(const s of[-1,1]){g.beginPath();g.ellipse(s*.12,.42,.12,.045,s*.5,0,7);g.fill()}
    g.fillStyle='#c0392b';g.beginPath();g.arc(0,.08,.26,0,7);g.fill();g.fillStyle='#e7a19a';g.beginPath();g.moveTo(-.1,-.12);g.lineTo(0,.12);g.lineTo(.1,-.12);g.fill();g.fillStyle='#7a0f12';for(let i=0;i<6;i++){g.beginPath();g.arc(-.05+(i%3)*.05,-.05+Math.floor(i/3)*.06,.018,0,7);g.fill()}
    g.fillStyle='#9c2b22';g.beginPath();g.moveTo(-.07,-.17);g.lineTo(-.04,-.26);g.lineTo(0,-.19);g.lineTo(.04,-.26);g.lineTo(.07,-.17);g.fill();break;
  case'portugal':all(HC.g);f(HC.a,-.38,-.43,.76,1.0);g.save();g.beginPath();g.moveTo(-.38,-.43);g.lineTo(.38,-.43);g.lineTo(.38,.1);g.arc(0,.1,.38,0,Math.PI);g.closePath();g.fillStyle=HC.a;g.fill();g.restore();
    for(const[x,y]of[[0,-.26],[-.17,-.02],[0,-.02],[.17,-.02],[0,.22]]){g.fillStyle=HC.z;g.beginPath();g.moveTo(x-.065,y-.1);g.lineTo(x+.065,y-.1);g.lineTo(x+.065,y+.03);g.arc(x,y+.03,.065,0,Math.PI);g.fill();g.fillStyle=HC.a;for(const[dx,dy]of[[-.03,-.06],[.03,-.06],[0,-.02],[-.03,.03],[.03,.03]]){g.beginPath();g.arc(x+dx,y+dy,.013,0,7);g.fill()}}
    hBordureItems(g,7,(x,y,i)=>{if(i<7)sub(x*.98,y,.13,()=>hCastle(g,HC.o,HC.g))});break;
  case'galicia':all(HC.g);g.fillStyle=HC.o;g.beginPath();g.moveTo(-.15,-.1);g.lineTo(.15,-.1);g.quadraticCurveTo(.13,.12,0,.15);g.quadraticCurveTo(-.13,.12,-.15,-.1);g.fill();g.fillRect(-.03,.14,.06,.18);g.beginPath();g.ellipse(0,.34,.13,.04,0,0,7);g.fill();
    g.fillStyle=HC.a;g.beginPath();g.arc(0,-.2,.09,0,7);g.fill();g.fillStyle=HC.o;g.fillRect(-.012,-.26,.024,.1);g.fillRect(-.04,-.23,.08,.022);
    for(const[x,y]of[[-.32,-.35],[-.32,0],[-.3,.32],[.32,-.35],[.32,0],[.3,.32]]){g.fillStyle=HC.a;g.fillRect(x-.025,y-.09,.05,.18);g.fillRect(x-.08,y-.025,.16,.05)}break;
  case'toledo':all(HC.z);g.fillStyle=HC.o;g.beginPath();g.moveTo(-.3,.2);g.lineTo(-.3,-.05);g.quadraticCurveTo(0,-.42,.3,-.05);g.lineTo(.3,.2);g.closePath();g.fill();g.fillRect(-.33,.18,.66,.12);g.fillStyle=HC.z;g.fillRect(-.012,-.25,.024,.42);g.beginPath();g.moveTo(-.28,.0);g.quadraticCurveTo(0,-.1,.28,0);g.lineWidth=.02;g.strokeStyle=HC.z;g.stroke();
    g.fillStyle=HC.o;g.beginPath();g.arc(0,-.32,.05,0,7);g.fill();g.fillRect(-.012,-.46,.024,.12);g.fillRect(-.05,-.42,.1,.024);g.fillStyle=HC.g;for(const x of[-.18,0,.18]){g.beginPath();g.arc(x,.24,.03,0,7);g.fill()}break;
  case'sevilla':all(HC.z);g.fillStyle=HC.o;g.fillRect(-.24,-.12,.48,.42);g.fillRect(-.28,.28,.56,.06);g.fillRect(-.26,-.3,.06,.3);g.fillRect(.2,-.3,.06,.3);
    g.fillStyle='#e8c46a';g.beginPath();g.arc(0,-.24,.07,0,7);g.fill();g.fillStyle=HC.o;g.fillRect(-.11,-.17,.22,.3);g.beginPath();g.moveTo(-.16,.12);g.lineTo(.16,.12);g.lineTo(.2,.3);g.lineTo(-.2,.3);g.fill();hCrown(g,'#f0cf6c',0,-.34,.13);
    g.strokeStyle='#f3efe5';g.lineWidth=.025;g.beginPath();g.moveTo(.13,-.05);g.lineTo(.2,-.34);g.stroke();g.fillStyle='#f3efe5';g.beginPath();g.arc(-.15,-.03,.045,0,7);g.fill();break;
  case'sicilia':all(HC.a);g.save();g.beginPath();g.moveTo(-.6,-.6);g.lineTo(.6,-.6);g.lineTo(0,.02);g.closePath();g.moveTo(-.6,.7);g.lineTo(.6,.7);g.lineTo(0,.02);g.closePath();g.clip();pales(-.5,1);g.restore();sub(-.3,.03,.42,()=>hEagle(g,HC.s,1));sub(.3,.03,.42,()=>hEagle(g,HC.s,1));break;
  case'cordoba':all(HC.a);sub(0,.04,.78,()=>hLion(g,HC.s));hBordure(g,HC.g,.11);break;
  case'jaen':f(HC.a,-.5,-.55,.5,.58);f(HC.g,0,-.55,.5,.58);f(HC.g,-.5,.03,.5,.6);f(HC.a,0,.03,.5,.6);hBordure(g,HC.g,.11);
    hBordureItems(g,11,(x,y,i)=>{if(i%2===0)sub(x*.98,y,.1,()=>hCastle(g,HC.o,HC.g));else{g.fillStyle=HC.a;g.beginPath();g.arc(x*.98,y,.055,0,7);g.fill();sub(x*.98,y,.09,()=>hLion(g,HC.p))}});break;
  case'mexico':all(HC.z);g.fillStyle='#7fb6d6';g.fillRect(-.5,.18,1,.2);g.strokeStyle='#d8ecf5';g.lineWidth=.015;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-.4,.22+i*.04);g.lineTo(.4,.22+i*.04);g.stroke()}
    sub(0,-.02,.55,()=>hCastle(g,HC.o,HC.z));g.fillStyle='#c9b38a';for(const x of[-.28,0,.28]){g.fillRect(x-.06,.2,.12,.05)}sub(-.33,.0,.32,()=>hLion(g,HC.o));sub(.33,.0,.32,()=>{g.scale(-1,1);hLion(g,HC.o)});
    hBordure(g,HC.o,.1);hBordureItems(g,10,(x,y)=>{g.fillStyle=HC.v;g.beginPath();g.ellipse(x*.98,y,.035,.055,0,0,7);g.fill()});break;
  case'murcia':all(HC.g);for(const[x,y]of[[-.2,-.36],[.2,-.36],[-.2,-.06],[.2,-.06],[-.2,.24],[.2,.24]])hCrown(g,HC.o,x,y,.26);break;
  case'napoles':all(HC.a);hCrossPotent(g,HC.o,0,-.02,.62);for(const[x,y]of[[-.26,-.28],[.26,-.28],[-.26,.24],[.26,.24]])hCrossPotent(g,HC.o,x,y,.18);break;
  case'navarra2':break;
  case'austria':all(HC.g);f(HC.a,-.5,-.13,1,.3);break;
  case'borgona':all(HC.o);g.save();hShield(g);g.clip();g.fillStyle=HC.z;for(let i=-8;i<8;i++){g.beginPath();g.moveTo(i*.2-.6,-.6);g.lineTo(i*.2-.5,-.6);g.lineTo(i*.2+.8,.7);g.lineTo(i*.2+.7,.7);g.fill()}g.restore();hBordure(g,HC.g,.08);break;
  case'brabante':all(HC.s);sub(0,.04,.85,()=>hLion(g,HC.o));break;
  case'flandes':all(HC.o);sub(0,.04,.85,()=>hLion(g,HC.s));break;
  case'milan':all(HC.a);g.strokeStyle=HC.v;g.lineWidth=.07;g.lineCap='round';g.beginPath();g.moveTo(0,.45);for(let k=0;k<6;k++)g.quadraticCurveTo(k%2?.22:-.22,.38-k*.13,0,.32-k*.13);g.stroke();
    g.fillStyle=HC.v;g.beginPath();g.ellipse(0,-.42,.08,.06,0,0,7);g.fill();hCrown(g,HC.o,0,-.5,.12);g.fillStyle=HC.n;g.beginPath();g.arc(-.1,-.38,.04,0,7);g.fill();g.fillRect(-.19,-.4,.09,.03);break;
  case'vizcaya':all(HC.a);sub(0,-.14,1.1,()=>hTree(g));hWolf(g,0,.2,.5,1);hWolf(g,0,.42,.5,1);break;
  case'peru':all(HC.z);for(const[x,y]of[[-.18,-.04],[.18,-.04],[0,.24]])hCrown(g,HC.o,x,y,.24);g.fillStyle=HC.o;g.save();g.translate(0,-.33);g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?.04:.1;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.restore();
    hBordure(g,HC.g,.1);g.fillStyle=HC.o;hBordureItems(g,14,(x,y)=>{g.beginPath();g.arc(x*.98,y,.012,0,7);g.fill()});break;
  case'cerdena':all(HC.a);f(HC.g,-.065,-.55,.13,1.2);f(HC.g,-.5,-.07,1,.13);for(const[x,y]of[[-.27,-.3],[.27,-.3],[-.27,.3],[.27,.3]])hMoor(g,x,y,.3);break;
  }}
function drawShield(id,size){const S=size||256,c=document.createElement('canvas');c.width=S;c.height=Math.round(S*1.32);const g=c.getContext('2d');g.save();g.translate(S/2,S*.74);g.scale(S*.78,S*.78);
  const loz=id==='valencia';const path=loz?hLozenge:hShield;
  g.save();path(g);g.clip();hArms(g,id);g.restore();g.lineWidth=.035;g.strokeStyle='#8a6a26';path(g);g.stroke();g.lineWidth=.015;g.strokeStyle='#f0d68a';path(g);g.stroke();
  hCrown(g,'#d8ae4a',0,loz?-.72:-.68,.42);g.restore();return c}

/* ---------- escudos FOTOGRAFIADOS en la bóveda ----------
   img/escudos/<id>.jpg: recorte rectificado (perspectiva corregida) de las fotos de Luis García (Zaqarbal),
   Wikimedia Commons, CC BY-SA 4.0. El número es la foto de origen: «Salón de Reinos (Madrid) NN.jpg».
   Los escudos que no aparecen aquí no se ven con claridad en ninguna foto: se muestran dibujados (reconstruidos). */
const ESC_FOTO={castilla:15,aragon:15,toledo:15,cordoba:15,granada:15,galicia:14,napoles:20,milan:20,austria:20,flandes:20,borgona:20,portugal:20};
const ESC_CRED='Luis García (Zaqarbal), Wikimedia Commons, CC BY-SA 4.0';
const escFotoURL=id=>'https://commons.wikimedia.org/wiki/File:Sal%C3%B3n_de_Reinos_(Madrid)_'+ESC_FOTO[id]+'.jpg';
/* mismo lienzo que drawShield (misma silueta, marco y corona), pero con la foto dentro */
function shieldFromPhoto(im,size){const S=size||256,c=document.createElement('canvas');c.width=S;c.height=Math.round(S*1.32);const g=c.getContext('2d');g.save();g.translate(S/2,S*.74);g.scale(S*.78,S*.78);
  g.save();hShield(g);g.clip();g.drawImage(im,-.5,-.56,1,1.17);g.restore();g.lineWidth=.035;g.strokeStyle='#8a6a26';hShield(g);g.stroke();g.lineWidth=.015;g.strokeStyle='#f0d68a';hShield(g);g.stroke();
  hCrown(g,'#d8ae4a',0,-.68,.42);g.restore();return c}
/* carga la foto (fetch + blob, para que el lienzo no quede «contaminado» y sirva de textura WebGL) */
function photoShield(id,size,cb){if(!ESC_FOTO[id])return;fetch('img/escudos/'+id+'.jpg').then(r=>r.ok?r.blob():null).then(b=>{if(!b||b.size<1000||!/^image\//.test(b.type))return;
  const u=URL.createObjectURL(b),im=new Image();im.onload=()=>{cb(shieldFromPhoto(im,size));URL.revokeObjectURL(u)};im.src=u}).catch(()=>{})}
