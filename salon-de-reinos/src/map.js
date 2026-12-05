/* ---------- MAPA DE 1635 PROYECTADO EN EL SUELO ----------
   Al pulsar «Mapa» en la ficha de una batalla, en la bóveda o tras tocar un escudo, se proyecta en el
   centro del suelo un mapa con el lugar señalado. Costas: Natural Earth (dominio público, en mapdata.js).
   Cada reino se marca en su capital o ciudad principal: no se dibujan fronteras de 1635. */
const MADRID=[-3.70,40.42];
// [lon, lat, nombre, dónde]
const MAP_BAT={
 sanmartin:[-63.05,18.05,'Isla de San Martín','Caribe (hoy Sint Maarten y Saint-Martin)'],
 rheinfelden:[7.79,47.55,'Rheinfelden','Alto Rin (hoy Suiza)'],
 brisach:[7.58,48.03,'Brisach','Alto Rin (hoy Breisach, Alemania)'],
 constanza:[9.18,47.66,'Constanza','Lago de Constanza (hoy Alemania)'],
 puertorico:[-66.11,18.47,'San Juan de Puerto Rico','Caribe'],
 sancristobal:[-62.72,17.30,'Isla de San Cristóbal','Caribe (hoy San Cristóbal y Nieves)'],
 bahia:[-38.50,-12.97,'Bahía de Todos los Santos','Brasil (hoy Salvador de Bahía)'],
 genova:[8.93,44.41,'Génova','República de Génova (hoy Italia)'],
 fleurus:[4.55,50.48,'Fleurus','Países Bajos españoles (hoy Bélgica)'],
 juliers:[6.36,50.92,'Juliers','Ducado de Jülich (hoy Alemania)'],
 breda:[4.78,51.59,'Breda','Ducado de Brabante (hoy Países Bajos)'],
 cadiz:[-6.29,36.53,'Cádiz','Reino de Sevilla (hoy Andalucía)']};
// [lon, lat, ciudad donde se señala]
const MAP_REI={
 castilla:[-3.70,42.34,'Burgos, cabeza de Castilla'],aragon:[-0.88,41.65,'Zaragoza'],cerdena:[9.11,39.22,'Cagliari'],
 cordoba:[-4.78,37.88,'Córdoba'],galicia:[-8.54,42.88,'Santiago de Compostela'],granada:[-3.60,37.18,'Granada'],
 jaen:[-3.79,37.77,'Jaén'],mexico:[-99.13,19.43,'Ciudad de México'],murcia:[-1.13,37.98,'Murcia'],
 napoles:[14.27,40.85,'Nápoles'],navarra:[-1.64,42.82,'Pamplona'],portugal:[-9.14,38.72,'Lisboa'],
 sevilla:[-5.98,37.39,'Sevilla'],sicilia:[13.36,38.12,'Palermo'],toledo:[-4.02,39.86,'Toledo'],
 valencia:[-0.38,39.47,'Valencia'],cataluna:[2.17,41.39,'Barcelona'],austria:[16.37,48.21,'Viena'],
 borgona:[5.49,47.09,'Dole, capital del Franco Condado'],brabante:[4.35,50.85,'Bruselas'],milan:[9.19,45.46,'Milán'],
 flandes:[3.72,51.05,'Gante'],vizcaya:[-2.93,43.26,'Bilbao'],peru:[-77.04,-12.05,'Lima']};
const reiName=id=>(ESCUDOS.find(e=>e[0]===id)||[,id])[1];

/* costas decodificadas una vez */
const LANDR=LAND.split(';').map(s=>{const v=s.split(',').map(Number),r=[];let x=0,y=0;for(let i=0;i<v.length;i+=2){x+=v[i];y+=v[i+1];r.push([x/10,y/10])}return r});

/* encuadres: centro (lon, lat) y anchura en grados de longitud; la altura sale de la proporción del plano */
const MAP_FR={eu:{L:[6,45,46],P:[3,45,36]},am:{L:[-40,15,150],P:[-65,12,100]}};
const MAP_SZ={L:[13.4,8.4],P:[6,7.2]};

function mapProj(fr,W,Hh){const [c0,c1,lw]=fr,k=Math.cos(c1*Math.PI/180),sx=W/lw,sy=sx/k;
  return ([lo,la])=>[W/2+(lo-c0)*sx,Hh/2-(la-c1)*sy]}

function drawMap(o){ // o: {mode:'bat'|'rei'|'all', id, orient:'L'|'P', frame:'eu'|'am'}
  const [mw,mh]=MAP_SZ[o.orient],W=2048,Hh=Math.round(W*mh/mw),c=canv(W,Hh),g=c.getContext('2d');
  const P=mapProj(MAP_FR[o.frame][o.orient],W,Hh),px=W/mw; // píxeles por metro
  const fs=n=>Math.round(n*(o.orient==='P'?2.4:1.35)); // tamaño de letra según cómo se ve en pantalla
  // pergamino
  const bg=g.createRadialGradient(W/2,Hh/2,W*.1,W/2,Hh/2,W*.75);bg.addColorStop(0,'#efe2c0');bg.addColorStop(1,'#d9c59a');g.fillStyle=bg;g.fillRect(0,0,W,Hh);
  const rnd=rng('mapa');g.globalAlpha=.06;for(let i=0;i<5000;i++){g.fillStyle=rnd()<.5?'#6b4a2a':'#fff';g.fillRect(rnd()*W,rnd()*Hh,2,2)}g.globalAlpha=1;
  // mar: líneas de agua
  g.strokeStyle='rgba(70,95,110,.16)';g.lineWidth=1.5;for(let y=8;y<Hh;y+=fs(14)){g.beginPath();for(let x=0;x<=W;x+=24)g.lineTo(x,y+Math.sin(x*.02+y)*2);g.stroke()}
  // retícula
  g.strokeStyle='rgba(110,80,40,.22)';g.lineWidth=1.2;g.setLineDash([6,8]);
  for(let lo=-180;lo<=180;lo+=10){const a=P([lo,-80]),b=P([lo,80]);if(a[0]<-5||a[0]>W+5)continue;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
  for(let la=-80;la<=80;la+=10){const a=P([-180,la]),b=P([180,la]);if(a[1]<-5||a[1]>Hh+5)continue;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
  g.setLineDash([]);
  // ecuador y trópicos más marcados
  for(const [la,t] of [[0,'Línea equinoccial'],[23.44,'Trópico de Cáncer'],[-23.44,'Trópico de Capricornio']]){const a=P([-180,la]);if(a[1]<0||a[1]>Hh)continue;
    g.strokeStyle='rgba(150,60,40,.35)';g.lineWidth=2;g.beginPath();g.moveTo(0,a[1]);g.lineTo(W,a[1]);g.stroke();
    g.fillStyle='rgba(120,50,30,.6)';g.font=`italic ${fs(26)}px Georgia,serif`;g.fillText(t,fs(30),a[1]-fs(8))}
  // tierras
  const path=()=>{g.beginPath();for(const r of LANDR){r.forEach((p,i)=>{const q=P(p);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath()}};
  path();g.save();g.shadowColor='rgba(60,40,20,.35)';g.shadowBlur=fs(18);g.fillStyle='#dcc38e';g.fill('evenodd');g.restore();
  path();g.fillStyle='#d6bb82';g.fill('evenodd');g.strokeStyle='#5b4126';g.lineWidth=Math.max(2,fs(3));g.lineJoin='round';g.stroke();
  // marcas
  const inside=q=>q[0]>fs(40)&&q[0]<W-fs(40)&&q[1]>fs(40)&&q[1]<Hh-fs(40);
  const labels=[];const free=(x,y,w,h)=>!labels.some(b=>x<b[0]+b[2]&&x+w>b[0]&&y<b[1]+b[3]&&y+h>b[1]);
  const label=(q,t,size,col,force)=>{g.font=`600 ${size}px "Source Sans 3",sans-serif`;const w=g.measureText(t).width+12,h=size+8;
    const fit=(x,y)=>x>=fs(26)&&y>=fs(26)&&x+w<=W-fs(26)&&y+h<=Hh-fs(26);
    for(const pass of[0,1])for(const [dx,dy] of [[14,-h/2],[-w-14,-h/2],[-w/2,-h-12],[-w/2,12]]){let x=q[0]+dx,y=q[1]+dy;if(pass){x=Math.max(fs(26),Math.min(W-fs(26)-w,x));y=Math.max(fs(26),Math.min(Hh-fs(26)-h,y))}else if(!fit(x,y))continue;if(pass&&!force)return false;if(force||free(x,y,w,h)){labels.push([x,y,w,h]);
      g.fillStyle='rgba(239,226,192,.82)';g.fillRect(x,y,w,h);g.fillStyle=col;g.textBaseline='middle';g.fillText(t,x+6,y+h/2+1);return true}}return false};
  const dot=(q,r,fill)=>{g.beginPath();g.arc(q[0],q[1],r,0,7);g.fillStyle=fill;g.fill();g.lineWidth=Math.max(2,r*.35);g.strokeStyle='#f6ecd2';g.stroke()};
  const swords=(q,s,col)=>{g.save();g.translate(q[0],q[1]);g.strokeStyle=col;g.lineWidth=Math.max(3,s*.18);g.lineCap='round';
    for(const a of[1,-1]){g.beginPath();g.moveTo(-s*a,-s);g.lineTo(s*a,s);g.stroke();g.beginPath();g.moveTo(-s*a*.35+s*a*.25,s*.35+s*.25);g.lineTo(s*a*.35+s*a*.25,s*.35-s*.25);g.stroke()}g.restore()};
  // flecha en el borde para lo que queda fuera del encuadre
  const edge=(ll,t,col)=>{const q=P(ll),cx=W/2,cy=Hh/2,dx=q[0]-cx,dy=q[1]-cy,m=fs(70),s=Math.min((W/2-m)/Math.abs(dx||1e-6),(Hh/2-m)/Math.abs(dy||1e-6));
    const e=[cx+dx*s,cy+dy*s],a=Math.atan2(dy,dx);g.save();g.translate(e[0],e[1]);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(fs(26),0);g.lineTo(-fs(10),-fs(16));g.lineTo(-fs(10),fs(16));g.closePath();g.fill();g.restore();
    label([e[0]-Math.cos(a)*fs(30),e[1]-Math.sin(a)*fs(30)],t,fs(26),col,true);return e};
  const all=o.mode==='all';
  // todos los reinos, discretos (o protagonistas en el mapa general)
  for(const [id,v] of Object.entries(MAP_REI)){const q=P(v);if(!inside(q)){if(all)edge(v,reiName(id).replace(/^(Reinos?|Ducado|Condado|Principado|Archiducado|Señorío) (de |del )?(los )?/,''),'#8e2a20');continue}
    dot(q,all?fs(11):fs(7),o.mode==='rei'&&o.id===id?'#d6a640':'#9e2a22')}
  if(o.mode==='bat')for(const [id,v] of Object.entries(MAP_BAT)){const q=P(v);if(inside(q)&&id!==o.id)swords(q,fs(9),'rgba(60,40,25,.55)')}
  // Madrid, la corte
  let qm=P(MADRID),mIn=inside(qm);
  // destino
  let fq=null,ftxt='';
  if(o.mode==='bat'){const v=MAP_BAT[o.id];fq=P(v);ftxt=v[2]}
  if(o.mode==='rei'){const v=MAP_REI[o.id];fq=P(v);ftxt=reiName(o.id)}
  if(fq){if(!mIn)qm=edge(MADRID,'Madrid','#5b4126');
    // ruta desde Madrid
    const mx=(qm[0]+fq[0])/2,my=(qm[1]+fq[1])/2,d=Math.hypot(fq[0]-qm[0],fq[1]-qm[1]),cx=mx-(fq[1]-qm[1])*.18,cy=my+(fq[0]-qm[0])*.18;
    if(d>fs(30)){g.strokeStyle='rgba(158,42,34,.85)';g.lineWidth=fs(6);g.setLineDash([fs(18),fs(12)]);g.beginPath();g.moveTo(qm[0],qm[1]);g.quadraticCurveTo(cx,cy,fq[0],fq[1]);g.stroke();g.setLineDash([])}
    // anillos dorados
    for(const [r,a] of [[fs(46),.35],[fs(30),.6]]){g.beginPath();g.arc(fq[0],fq[1],r,0,7);g.strokeStyle=`rgba(190,140,40,${a})`;g.lineWidth=fs(7);g.stroke()}
    if(o.mode==='bat')swords(fq,fs(20),'#7a1c14');else dot(fq,fs(16),'#d6a640')}
  if(mIn){g.save();g.translate(qm[0],qm[1]);g.fillStyle='#5b4126';g.beginPath();for(let i=0;i<10;i++){const r=i%2?fs(8):fs(19),a=i*Math.PI/5-Math.PI/2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.restore();
    labels.push([qm[0]-fs(20),qm[1]-fs(20),fs(40),fs(40)]);label(qm,'Madrid · la corte',fs(30),'#3d2a16',true)}
  if(fq)label(fq,ftxt,fs(42),'#5e160f',true);
  if(all)for(const [id,v] of Object.entries(MAP_REI)){const q=P(v);if(inside(q))label(q,reiName(id).replace(/^(Reinos?|Ducado|Condado|Principado|Archiducado|Señorío) (de |del )?(los )?/,''),fs(24),'#4a2a18')}
  // cartela del título
  const tt='Los reinos de Felipe IV · 1635';let ts=fs(44);g.font=`700 ${ts}px Cinzel,Georgia,serif`;let tw=g.measureText(tt).width;
  if(tw>W-fs(140)){ts=Math.floor(ts*(W-fs(140))/tw);g.font=`700 ${ts}px Cinzel,Georgia,serif`;tw=g.measureText(tt).width}
  g.fillStyle='rgba(43,29,17,.86)';g.fillRect(fs(36),fs(36),tw+fs(48),ts+fs(36));g.strokeStyle='#d6b064';g.lineWidth=fs(3);g.strokeRect(fs(44),fs(44),tw+fs(32),ts+fs(20));
  g.fillStyle='#f0d89a';g.textBaseline='middle';g.fillText(tt,fs(60),fs(36)+(ts+fs(36))/2);
  // nota de fuentes
  g.font=`italic ${fs(22)}px Georgia,serif`;g.fillStyle='rgba(60,40,20,.75)';g.textBaseline='alphabetic';
  const nt=all?'Cada reino, en su capital. Costas actuales (Natural Earth); sin fronteras de la época.':'Costas actuales (Natural Earth). No se dibujan las fronteras de 1635.';
  g.fillText(nt,fs(40),Hh-fs(34));
  // rosa de los vientos
  {const r=fs(62),x=W-r-fs(50),y=Hh-r-fs(60);g.save();g.translate(x,y);g.strokeStyle='#5b4126';g.lineWidth=2;g.beginPath();g.arc(0,0,r*.72,0,7);g.stroke();
   for(let i=0;i<8;i++){const a=i*Math.PI/4,l=i%2?r*.55:r;g.fillStyle=i%2?'#a8874f':'#5b4126';g.beginPath();g.moveTo(Math.sin(a)*l,-Math.cos(a)*l);g.lineTo(Math.sin(a+.35)*r*.16,-Math.cos(a+.35)*r*.16);g.lineTo(Math.sin(a-.35)*r*.16,-Math.cos(a-.35)*r*.16);g.closePath();g.fill()}
   g.fillStyle='#3d2a16';g.font=`700 ${fs(28)}px Cinzel,Georgia,serif`;g.textAlign='center';g.fillText('N',0,-r-fs(10));g.restore()}
  // marco
  g.strokeStyle='#5b4126';g.lineWidth=fs(6);g.strokeRect(fs(12),fs(12),W-fs(24),Hh-fs(24));g.strokeStyle='#b8924a';g.lineWidth=fs(2);g.strokeRect(fs(22),fs(22),W-fs(44),Hh-fs(44));
  return {c,fq:fq&&[fq[0]/W,fq[1]/Hh],mw,mh}}

/* ---------- en la escena ---------- */
const MAP={on:false,t:0,mesh:null,beam:null,ring:null,back:0,sel:null};
let SHSEL=null; // escudo tocado
{const bc=canv(8,256),g=bc.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(255,236,190,.0)');gr.addColorStop(.25,'rgba(255,236,190,.55)');gr.addColorStop(1,'rgba(255,236,190,.9)');g.fillStyle=gr;g.fillRect(0,0,8,256);
 const bm=new THREE.Mesh(new THREE.CylinderGeometry(.12,1,1,48,1,true),new THREE.MeshBasicMaterial({map:tex(bc),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 bm.visible=false;S.add(bm);MAP.beam=bm;
 const rg=new THREE.Mesh(new THREE.RingGeometry(.3,.42,48).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
 rg.visible=false;S.add(rg);MAP.ring=rg}

function mapKey(s){if(!s)return null;if(s.type==='vault')return SHSEL?{mode:'rei',id:SHSEL}:{mode:'all'};
  if(s.type==='work'&&MAP_BAT[works[s.i].id])return{mode:'bat',id:works[s.i].id};return null}
function mapBtnFor(s){const b=$('bMapa');if(!b)return;const k=mapKey(s);b.hidden=!k;if(!k)return;
  b.textContent=k.mode==='rei'?'Mapa · '+reiName(k.id).replace(/^(Reinos?|Ducado|Condado|Principado|Archiducado|Señorío) (de |del )?(los )?/,''):k.mode==='all'?'Mapa de los reinos':'Ver en el mapa'}

function openMap(){const s=stops[cur],k=mapKey(s);if(!k)return;
  const orient=innerWidth<innerHeight?'P':'L';
  const far=k.mode==='all'?orient==='L':k.mode==='bat'?MAP_BAT[k.id][0]<-20:MAP_REI[k.id][0]<-20;
  k.orient=orient;k.frame=far?'am':'eu';
  const m=drawMap(k);
  if(MAP.mesh){S.remove(MAP.mesh);MAP.mesh.geometry.dispose();MAP.mesh.material.map.dispose();MAP.mesh.material.dispose()}
  const me=new THREE.Mesh(new THREE.PlaneGeometry(m.mw,m.mh).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:tex(m.c),transparent:true,opacity:0,depthWrite:false,toneMapped:false,color:0xf2ece0}));
  me.renderOrder=2;me.position.set(0,.025,0);if(orient==='P')me.rotation.y=Math.PI/2;S.add(me);MAP.mesh=me;
  // haz de luz desde la bóveda
  const bh=H+.4;MAP.beam.scale.set(Math.max(m.mw,m.mh)*.62,bh,Math.max(m.mw,m.mh)*.62);MAP.beam.position.set(0,bh/2,0);MAP.beam.visible=true;
  // anillo que late sobre el destino
  if(m.fq){const lx=(m.fq[0]-.5)*m.mw,lz=(m.fq[1]-.5)*m.mh;if(orient==='P')MAP.ring.position.set(lz,.04,-lx);else MAP.ring.position.set(lx,.04,lz);MAP.ring.visible=true}else MAP.ring.visible=false;
  // panel
  const back=MAP.on?MAP.back:cur;MAP.on=false;closeAll();hideCard();$('hint').style.opacity=0;MAP.back=back;MAP.on=true;MAP.t=performance.now();MAP.sel=k;st.mode='map';setBtns();
  fillMapPanel(k);$('mapp').hidden=false;frame();
  // cámara: desde lo alto, mirando al suelo, con el norte arriba
  const P=orient==='P';fly(new THREE.Vector3(0,7.25,0),{yaw:P?Math.PI/2:0,pitch:-Math.PI/2+1e-4},1900)}

function fillMapPanel(k){let t,sub,where;
  if(k.mode==='bat'){const v=MAP_BAT[k.id],w=works.find(x=>x.id===k.id);t=v[2];sub=w.kk;where=v[3];
    $('mpd').innerHTML='<p><b>'+esc(w.t)+'</b></p><p>Dónde: '+esc(where)+'.</p><p class="tip">La línea roja une Madrid, donde estaba la corte y se pintó el cuadro, con el lugar de la batalla.</p>'}
  else if(k.mode==='rei'){const v=MAP_REI[k.id];t=reiName(k.id);sub='Escudo de la bóveda';
    const e=ESCUDOS.find(x=>x[0]===k.id);$('mpd').innerHTML='<p>Señalado en '+esc(v[2])+'.</p>'+(e&&e[2]?'<p><b>Blasón:</b> '+esc(e[2])+'</p>':'')+'<p class="tip">Toca otro escudo de la bóveda para verlo en el mapa.</p>'}
  else{t='Los 24 escudos de la bóveda';sub='Mapa de los reinos';
    $('mpd').innerHTML='<p>Los territorios de Felipe IV cuyos escudos se pintaron en la bóveda, cada uno señalado en su capital.</p><p class="tip">Toca un escudo de la bóveda para ver solo ese reino.</p>'}
  $('mpk').textContent=sub;$('mpt').textContent=t}

function mapOff(){if(!MAP.on)return;MAP.on=false;MAP.t=performance.now();$('mapp').hidden=true;if(st.mode==='map')st.mode='walk'}
function closeMap(){const b=MAP.back;mapOff();toStop(b)}

/* vista cenital: campo de visión y desplazamiento para que el mapa entero quepa en la zona libre de la pantalla */
const MV={act:false,fov:0,ox:0,oy:0};
function mapTarget(){const Ws=innerWidth,Hs=innerHeight,dft=Ws<Hs?72:60;
  if(!MAP.on||!MAP.sel)return{fov:dft,ox:0,oy:0};
  const [mw,mh]=MAP_SZ[MAP.sel.orient],pr=$('mapp').getBoundingClientRect(),bar=document.querySelector('.bar').getBoundingClientRect().top;
  let x0=10,x1=Ws-10,y0=66,y1=bar-10;
  if(Ws>=900&&pr.width)x0=pr.right+14;else if(pr.height)y1=Math.min(y1,pr.top-10);
  const aw=Math.max(80,x1-x0),ah=Math.max(80,y1-y0),D=7.25-.025;
  const ppm=Math.min(aw/(mw*1.03),ah/(mh*1.03)),fov=2*Math.atan(Hs/(2*D*ppm))*180/Math.PI;
  return{fov:Math.min(110,fov),ox:Ws/2-(x0+x1)/2,oy:Hs/2-(y0+y1)/2}}
let MVt=0;
function mapView(now){const t=mapTarget(),k=1-Math.exp(-Math.min(.1,(now-(MVt||now))/1000)*5);MVt=now;
  if(!MAP.on&&!MV.act)return;
  if(!MV.act){MV.act=true;MV.fov=cam.fov;MV.ox=0;MV.oy=offC||0}
  MV.fov+=(t.fov-MV.fov)*k;MV.ox+=(t.ox-MV.ox)*k;MV.oy+=(t.oy-MV.oy)*k;
  cam.fov=MV.fov;cam.updateProjectionMatrix();cam.setViewOffset(innerWidth,innerHeight,Math.round(MV.ox),Math.round(MV.oy),innerWidth,innerHeight);
  if(!MAP.on&&Math.abs(MV.fov-t.fov)<.3&&Math.abs(MV.ox)<1&&Math.abs(MV.oy)<1){MV.act=false;cam.fov=t.fov;cam.updateProjectionMatrix();offC=-1}}
function mapTick(now){mapView(now);if(MAP.on)$('hint').style.opacity=0;const m=MAP.mesh;if(!m)return;const a=Math.min(1,(now-MAP.t)/900),o=MAP.on?a:1-a;
  m.material.opacity=o;m.visible=o>.002;MAP.beam.material.opacity=o*.16;MAP.beam.visible=o>.002;
  const r=MAP.ring;if(r.visible||o>.002){const p=(now%1600)/1600;r.scale.setScalar(.6+p*1.6);r.material.opacity=o*(1-p)*.9;r.visible=o>.002&&!!(MAP.sel&&MAP.sel.mode!=='all')}}
