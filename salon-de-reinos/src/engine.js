/* ---------- MOTOR ---------- */
const cv=$('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(window.devicePixelRatio||1,innerWidth<700?1.75:2));
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.92;
const S=new THREE.Scene();S.background=new THREE.Color(0x15100b);
const cam=new THREE.PerspectiveCamera(62,1,0.05,220);cam.rotation.order='YXZ';
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?72:60;cam.updateProjectionMatrix()}
addEventListener('resize',()=>{resize();if(typeof frame==='function')frame()});resize();

const L=34.6,HW=5,H=7.4,EYE=1.7,VR=.12;
function rng(s){let a=0;for(const ch of String(s))a=(a*31+ch.charCodeAt(0))|0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function canv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function tex(c,rx,ry,lin){const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());if(!lin)t.encoding=THREE.sRGBEncoding;if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry)}return t}
const std=o=>new THREE.MeshStandardMaterial(o);

/* entorno para reflejos (oro, plata, mármol) */
{const c=canv(512,256),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
 gr.addColorStop(0,'#fff6e2');gr.addColorStop(.42,'#d9c299');gr.addColorStop(.5,'#8a6c45');gr.addColorStop(1,'#2a1d12');g.fillStyle=gr;g.fillRect(0,0,512,256);
 for(let i=0;i<14;i++){g.fillStyle='rgba(255,252,240,.95)';g.fillRect(i*37+6,78,16,52)}
 const et=new THREE.CanvasTexture(c);et.mapping=THREE.EquirectangularReflectionMapping;et.encoding=THREE.sRGBEncoding;
 const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromEquirectangular(et).texture;pm.dispose()}

/* ---------- TEXTURAS ---------- */
function noise(g,w,h,n,seed,dark,light){const r=rng(seed);for(let k=0;k<n;k++){g.fillStyle=r()<.5?`rgba(${dark},${r()*.07})`:`rgba(${light},${r()*.06})`;g.fillRect(r()*w,r()*h,2+r()*9,1+r()*4)}}
function floorTex(){const c=canv(512,512),g=c.getContext('2d'),r=rng('ochavos'),T=256,k=T*.29;
  g.fillStyle='#e9e4d6';g.fillRect(0,0,512,512);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=i*T,y=j*T,t=['#a9532f','#b45e36','#9d4b2b','#b8653c'][i*2+j];g.fillStyle=t;g.beginPath();g.moveTo(x+k,y+3);g.lineTo(x+T-k,y+3);g.lineTo(x+T-3,y+k);g.lineTo(x+T-3,y+T-k);g.lineTo(x+T-k,y+T-3);g.lineTo(x+k,y+T-3);g.lineTo(x+3,y+T-k);g.lineTo(x+3,y+k);g.closePath();g.fill();
    for(let n=0;n<140;n++){g.fillStyle=`rgba(${r()<.5?'70,25,10':'230,160,110'},${r()*.12})`;g.fillRect(x+k*.3+r()*(T-k*.6),y+k*.3+r()*(T-k*.6),3+r()*10,2+r()*5)}}
  // azulejos vidriados en los cruces
  for(let i=0;i<=2;i++)for(let j=0;j<=2;j++){const x=i*T,y=j*T;g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle='#f4f1e8';g.fillRect(-k*.66,-k*.66,k*1.32,k*1.32);g.fillStyle='#2a5aa0';g.fillRect(-k*.4,-k*.4,k*.8,k*.8);g.fillStyle='#f4f1e8';g.fillRect(-k*.18,-k*.18,k*.36,k*.36);g.restore()}
  return c}
function plasterTex(){const c=canv(512,512),g=c.getContext('2d');g.fillStyle='#f4f0e7';g.fillRect(0,0,512,512);
  // enlucido de cal: manchas suaves de tono (repetidas en los bordes para que la tesela empalme) y grano fino
  {const r=rng('cal');for(let k=0;k<26;k++){const x=r()*512,y=r()*512,rad=40+r()*120,dk=r()<.55,a=.025+r()*.045;
    for(const ox of[-512,0,512])for(const oy of[-512,0,512]){const gr=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,rad);gr.addColorStop(0,dk?`rgba(150,120,80,${a})`:`rgba(255,253,246,${a*1.6})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x+ox-rad,y+oy-rad,2*rad,2*rad)}}
   for(let k=0;k<14000;k++){g.fillStyle=r()<.5?`rgba(110,90,60,${r()*.05})`:`rgba(255,255,250,${r()*.06})`;g.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}}
  noise(g,512,512,900,'yeso','120,90,50','255,252,240');
  g.strokeStyle='rgba(196,154,66,.55)';g.fillStyle='rgba(196,154,66,.55)';g.lineWidth=2.2;
  for(const[cx,cy]of[[128,128],[384,384]]){for(const s of[-1,1]){g.beginPath();g.moveTo(cx,cy-60);g.bezierCurveTo(cx+s*50,cy-80,cx+s*80,cy-20,cx+s*45,cy);g.bezierCurveTo(cx+s*20,cy+15,cx+s*30,cy+45,cx+s*55,cy+50);g.stroke();
    g.beginPath();g.arc(cx+s*45,cy,4,0,7);g.fill();g.beginPath();g.ellipse(cx+s*62,cy+52,9,4,s*.5,0,7);g.stroke()}
    g.beginPath();g.moveTo(cx,cy-70);g.lineTo(cx,cy+70);g.stroke();g.beginPath();g.ellipse(cx,cy,6,10,0,0,7);g.fill()}
  return c}
function jasperTex(seed){const c=canv(256,128),g=c.getContext('2d'),r=rng(seed);g.fillStyle='#5a221b';g.fillRect(0,0,256,128);
  for(let i=0;i<60;i++){g.fillStyle=`rgba(${r()<.5?'150,70,50':'40,14,10'},${.12+r()*.2})`;g.beginPath();g.ellipse(r()*256,r()*128,6+r()*30,3+r()*10,r()*3,0,7);g.fill()}
  g.strokeStyle='rgba(225,195,170,.22)';for(let i=0;i<10;i++){g.lineWidth=.5+r()*1.5;g.beginPath();g.moveTo(r()*256,r()*128);g.bezierCurveTo(r()*256,r()*128,r()*256,r()*128,r()*256,r()*128);g.stroke()}return c}
function woodTex(){const c=canv(128,256),g=c.getContext('2d'),r=rng('madera');g.fillStyle='#4a2c18';g.fillRect(0,0,128,256);
  for(let i=0;i<60;i++){g.strokeStyle=`rgba(${r()<.5?'30,15,8':'110,70,40'},.35)`;g.beginPath();const x=r()*128;g.moveTo(x,0);g.bezierCurveTo(x+8,80,x-8,170,x+4,256);g.stroke()}
  g.strokeStyle='#2a170c';g.lineWidth=5;g.strokeRect(10,10,108,110);g.strokeRect(10,136,108,110);g.strokeStyle='rgba(214,176,100,.6)';g.lineWidth=2;g.strokeRect(18,18,92,94);g.strokeRect(18,144,92,94);return c}
function skyTex(){const c=canv(128,256),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#cfe1f2');gr.addColorStop(.7,'#f3ead2');gr.addColorStop(1,'#b7c39a');g.fillStyle=gr;g.fillRect(0,0,128,256);
  g.fillStyle='rgba(255,255,255,.12)';for(let x=0;x<128;x+=21)for(let y=0;y<256;y+=21){g.beginPath();g.arc(x+10,y+10,9,0,7);g.fill()}
  g.strokeStyle='#2e231a';g.lineWidth=4;g.strokeRect(2,2,124,252);g.beginPath();g.moveTo(64,0);g.lineTo(64,256);for(let y=42;y<256;y+=42){g.moveTo(0,y);g.lineTo(128,y)}g.stroke();return c}

/* ---------- ARQUITECTURA (medidas del Prado: 34,6 × 10 × 8 m) ---------- */
const plaster=std({map:tex(plasterTex(),1/2.2,1/2.2),roughness:.9,metalness:0});
const goldM=std({color:0xc8993f,metalness:.9,roughness:.32});
const goldDk=std({color:0x9c7431,metalness:.85,roughness:.4});
const ironM=std({color:0x26211c,metalness:.75,roughness:.42});
const jasperM=std({map:tex(jasperTex('j'),2,1),roughness:.22,metalness:.05});
const woodM=std({map:tex(woodTex()),roughness:.6});
const skyM=new THREE.MeshBasicMaterial({map:tex(skyTex())});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(L,2*HW).rotateX(-Math.PI/2),std({map:tex(floorTex(),L/.72,2*HW/.72),roughness:.55,metalness:0}));floor.userData.floor=1;S.add(floor);

const WALLS={
  N:{n:new THREE.Vector3(0,0,1),ry:0,sg:1,len:L,at:(u,y,o)=>new THREE.Vector3(u,y,-HW+o)},
  S:{n:new THREE.Vector3(0,0,-1),ry:Math.PI,sg:-1,len:L,at:(u,y,o)=>new THREE.Vector3(u,y,HW-o)},
  E:{n:new THREE.Vector3(-1,0,0),ry:-Math.PI/2,sg:1,len:2*HW,at:(u,y,o)=>new THREE.Vector3(L/2-o,y,u)},
  W:{n:new THREE.Vector3(1,0,0),ry:Math.PI/2,sg:-1,len:2*HW,at:(u,y,o)=>new THREE.Vector3(-L/2+o,y,u)}};
function put(mesh,wall,u,y,o){const W=WALLS[wall];mesh.position.copy(W.at(u,y,o));mesh.rotation.y=W.ry;S.add(mesh);return mesh}

const PW=3.82,WW=1.6,G=(L-6*PW-5*WW)/12,start=-L/2+G;
const xs=[];{let x=start;for(let i=0;i<11;i++){const w=i%2?WW:PW;xs.push(x+w/2);x+=w+G}}
const battleX=xs.filter((_,i)=>i%2===0),winX=xs.filter((_,i)=>i%2===1);
const DEPTH=.55,BY=5.92,DOORW=2.0,DOORH=3.3;
const openings={N:[],S:[],E:[],W:[]};
for(const k of['N','S'])for(const x of winX)openings[k].push({u:x,y:.78,w:WW,h:3.3,t:'win'},{u:x,y:6.08,w:1.3,h:1.0,t:'win'});
for(const k of['E','W'])openings[k].push({u:0,y:0,w:DOORW,h:DOORH,t:'main'});

for(const k of'NSEW'){const W=WALLS[k],len=W.len,sh=new THREE.Shape();sh.moveTo(-len/2,0);sh.lineTo(len/2,0);sh.lineTo(len/2,H);sh.lineTo(-len/2,H);sh.closePath();
  for(const o of openings[k]){const lu=o.u*W.sg,p=new THREE.Path();p.moveTo(lu-o.w/2,o.y);p.lineTo(lu+o.w/2,o.y);p.lineTo(lu+o.w/2,o.y+o.h);p.lineTo(lu-o.w/2,o.y+o.h);p.closePath();sh.holes.push(p)}
  put(new THREE.Mesh(new THREE.ShapeGeometry(sh),plaster),k,0,0,0);
  for(const o of openings[k]){const D=DEPTH,o2=-D/2;
    for(const s of[-1,1])put(new THREE.Mesh(new THREE.BoxGeometry(.06,o.h,D),plaster),k,o.u+s*(o.w/2+.03),o.y+o.h/2,o2);
    put(new THREE.Mesh(new THREE.BoxGeometry(o.w+.12,.06,D),plaster),k,o.u,o.y+o.h+.03,o2);
    if(o.y>0)put(new THREE.Mesh(new THREE.BoxGeometry(o.w+.12,.08,D+.12),std({color:0xd9ccb0,roughness:.5})),k,o.u,o.y-.04,o2+.06);
    for(const s of[-1,1])put(new THREE.Mesh(new THREE.BoxGeometry(.1,o.h+.2,.05),goldDk),k,o.u+s*(o.w/2+.05),o.y+o.h/2,.02);put(new THREE.Mesh(new THREE.BoxGeometry(o.w+.3,.1,.05),goldDk),k,o.u,o.y+o.h+.05,.02);
    if(o.t==='win'){put(new THREE.Mesh(new THREE.PlaneGeometry(o.w,o.h),skyM),k,o.u,o.y+o.h/2,-D+.01);
      put(new THREE.Mesh(new THREE.BoxGeometry(.07,o.h,.06),woodM),k,o.u,o.y+o.h/2,-D+.06);put(new THREE.Mesh(new THREE.BoxGeometry(o.w,.07,.06),woodM),k,o.u,o.y+o.h*.62,-D+.06)}
    else{put(new THREE.Mesh(new THREE.PlaneGeometry(o.w,o.h),new THREE.MeshBasicMaterial({color:0x120c08})),k,o.u,o.y+o.h/2,-D-.6);
      for(const s of[-1,1]){const pv=new THREE.Group();put(pv,k,o.u+s*o.w/2,0,-.08);const lf=new THREE.Mesh(new THREE.BoxGeometry(o.w/2,o.h,.07),woodM);lf.position.set(-s*o.w/4,o.h/2,0);pv.add(lf);pv.rotation.y+=s*1.1}}}
  const segs=k==='E'||k==='W'?[[-HW,-DOORW/2-.12],[DOORW/2+.12,HW]]:[[-L/2,L/2]];
  for(const[a,b]of segs){const m=(a+b)/2,l=b-a;put(new THREE.Mesh(new THREE.BoxGeometry(l,.72,.06),jasperM),k,m,.36,.03);put(new THREE.Mesh(new THREE.BoxGeometry(l,.07,.1),goldM),k,m,.74,.05)}
  put(new THREE.Mesh(new THREE.BoxGeometry(len,.3,.36),std({color:0xefe8da,roughness:.7})),k,0,H-.15,.18);
  put(new THREE.Mesh(new THREE.BoxGeometry(len,.06,.4),goldM),k,0,H-.32,.2);
  put(new THREE.Mesh(new THREE.BoxGeometry(len,.16,.1),std({color:0xebe3d2,roughness:.75})),k,0,H-.6,.05);put(new THREE.Mesh(new THREE.BoxGeometry(len,.035,.13),goldDk),k,0,H-.5,.065);
  put(new THREE.Mesh(new THREE.BoxGeometry(len,.05,.08),goldM),k,0,BY-.16,.04);
}
{const n=Math.floor(L/.6)*2+Math.floor(2*HW/.6)*2,im=new THREE.InstancedMesh(new THREE.BoxGeometry(.12,.14,.28),goldDk,n);let i=0;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),sc=new THREE.Vector3(1,1,1);
 for(const k of'NSEW'){const W=WALLS[k];for(let u=-W.len/2+.3;u<W.len/2-.2&&i<n;u+=.6){e.set(0,W.ry,0);q.setFromEuler(e);m.compose(W.at(u,H-.4,.14),q,sc);im.setMatrixAt(i++,m)}}im.count=i;S.add(im)}

/* balcón de hierro alrededor de la sala */
const balcony=[];
{const BD=.7,slabG=std({color:0xe4dccb,roughness:.6});const fronts=[];
 for(const k of'NSEW'){const W=WALLS[k],len=W.len-(k==='E'||k==='W'?2*BD:0);
   balcony.push(put(new THREE.Mesh(new THREE.BoxGeometry(len,.12,BD),slabG),k,0,BY,BD/2),put(new THREE.Mesh(new THREE.BoxGeometry(len,.09,.04),goldM),k,0,BY-.02,BD+.01),
     put(new THREE.Mesh(new THREE.BoxGeometry(len,.05,.06),ironM),k,0,BY+.95,BD-.04),put(new THREE.Mesh(new THREE.BoxGeometry(len,.03,.04),ironM),k,0,BY+.14,BD-.04));fronts.push([k,len])}
 let n=0;for(const[,len]of fronts)n+=Math.ceil(len/.12)+Math.ceil(len/1.0);
 const bal=new THREE.InstancedMesh(new THREE.CylinderGeometry(.013,.013,.88,6),ironM,n),cor=new THREE.InstancedMesh(new THREE.BoxGeometry(.12,.28,.45),goldDk,n);
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),sc=new THREE.Vector3(1,1,1);let a=0,b=0;
 for(const[k,len]of fronts){const W=WALLS[k];e.set(0,W.ry,0);q.setFromEuler(e);
   for(let u=-len/2+.06;u<len/2;u+=.12){m.compose(W.at(u,BY+.5,BD-.04),q,sc);bal.setMatrixAt(a++,m)}
   for(let u=-len/2+.4;u<len/2;u+=1.0){m.compose(W.at(u,BY-.2,.22),q,sc);cor.setMatrixAt(b++,m)}}
 bal.count=a;cor.count=b;S.add(bal,cor);balcony.push(bal,cor);balcony.forEach(o=>o.userData.place='balcon')}

/* bóveda rebajada con lunetos sobre las ventanas altas, pintada al fresco como la real:
   grutescos pardos y grises sobre blanco, panel central enmarcado y cartelas con corona para los escudos */
const VRISE=VR*HW,LUN_R=1.1,LUN_Y0=6.75; // flecha de la bóveda; radio y arranque de los lunetos
const vMain=z=>H+VRISE*Math.sqrt(Math.max(0,1-(z/HW)**2));
const lunH=x=>{let best=-1e9;for(const xi of winX){const d=x-xi;if(Math.abs(d)<LUN_R)best=Math.max(best,LUN_Y0+Math.sqrt(LUN_R*LUN_R-d*d))}return best};
const vH=(x,z)=>Math.max(vMain(z),lunH(x));
// longitud de arco a lo largo del perfil (para que la pintura no se estire junto a los muros)
const VS=(()=>{const n=400,t=[0];for(let i=1;i<=n;i++){const z0=-HW+(i-1)/n*2*HW,z1=-HW+i/n*2*HW;t.push(t[i-1]+Math.hypot(z1-z0,vMain(z1)-vMain(z0)))}return{t,n,S:t[n]}})();
const arcS=z=>{const f=(z+HW)/(2*HW)*VS.n,i=Math.max(0,Math.min(VS.n-1,Math.floor(f)));return VS.t[i]+(VS.t[i+1]-VS.t[i])*(f-i)};
const VPX=118,VTW=Math.round(VS.S*VPX),VTH=4096; // píxeles por metro y tamaño de la textura
const vU=z=>arcS(z)*VPX,vV=x=>(x+L/2)/L*VTH;
// borde del luneto en planta: para cada desplazamiento d respecto a la ventana, z donde se corta con la bóveda
const lunEdge=d=>{const hl=LUN_Y0+Math.sqrt(Math.max(0,LUN_R*LUN_R-d*d));if(hl<=H)return HW;return HW*Math.sqrt(Math.max(0,1-((hl-H)/VRISE)**2))};

/* ornamento: roleos de acanto, candeleros y jarrones, simétrico; tinta parda con luces grises */
function scrollTo(g,cx,cy,R,a0,dir,turns,w){const n=60,b=.28;let px=null,py=null;
  for(let i=0;i<=n;i++){const t=i/n*turns*2*Math.PI,r=R*Math.exp(-b*t),x=cx+Math.cos(a0+dir*t)*r,y=cy+Math.sin(a0+dir*t)*r;
    if(px!==null){g.lineWidth=Math.max(.8,w*(1-i/n*.75));g.beginPath();g.moveTo(px,py);g.lineTo(x,y);g.stroke()}px=x;py=y}}
function leaf(g,x,y,a,s){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(s*.55,-s*.45,s,0);g.quadraticCurveTo(s*.55,s*.32,0,0);g.fill();g.restore()}
function ornTile(seed,w,h,ink,lite){const c=canv(w,h),g=c.getContext('2d'),r=rng(seed),hw=w/2;
  g.lineCap='round';g.lineJoin='round';
  const pass=(col,dw)=>{g.strokeStyle=col;g.fillStyle=col;const r2=rng(seed);
    // tallo central con jarrones
    g.lineWidth=5+dw;g.beginPath();g.moveTo(hw,0);g.lineTo(hw,h);g.stroke();
    for(let y=h*.12;y<h;y+=h*.5){g.beginPath();g.ellipse(hw,y,w*.07+dw,h*.07+dw,0,0,7);g.fill();g.beginPath();g.ellipse(hw,y-h*.085,w*.04+dw,h*.02+dw,0,0,7);g.fill()}
    // roleos a cada lado
    for(let k=0;k<4;k++){const y=h*(.08+k*.25),R=w*(.15+r2()*.05),cx=hw-w*.22,dir=k%2?1:-1;
      g.lineWidth=6+dw;g.beginPath();g.moveTo(hw,y);g.bezierCurveTo(hw-w*.08,y-h*.06,cx+R*.9,y-R*1.1,cx+R*.3,y-R*.9);g.stroke();
      scrollTo(g,cx,y,R,-.6,dir,1.6,6+dw);
      for(let j=0;j<7;j++){const t=j/7*Math.PI*2.4,rr=R*Math.exp(-.28*t)*1.04,a=-.6+dir*t;leaf(g,cx+Math.cos(a)*rr,y+Math.sin(a)*rr,a+dir*1.2,R*(.55-j*.05)+dw)}
      // zarcillos y bayas
      g.lineWidth=2.5+dw;g.beginPath();g.moveTo(cx-R*.9,y+R*.2);g.quadraticCurveTo(cx-R*1.5,y+R*.9,cx-R*1.1,y+R*1.5);g.stroke();
      g.beginPath();g.arc(cx-R*1.1,y+R*1.55,4+dw,0,7);g.fill();
      leaf(g,cx-R*.4,y+R*1.2,1.9,R*.6+dw)}
    // pájaros o mascarones entre roleos, alternos
    for(let k=0;k<2;k++){const y=h*(.2+k*.5),x=hw-w*.42;g.beginPath();g.ellipse(x,y,w*.035+dw,h*.022+dw,.4,0,7);g.fill();g.lineWidth=3+dw;g.beginPath();g.moveTo(x+w*.03,y-h*.01);g.lineTo(x+w*.07,y-h*.04);g.stroke();
      g.beginPath();g.moveTo(x-w*.03,y);g.quadraticCurveTo(x-w*.09,y-h*.05,x-w*.05,y-h*.08);g.stroke()}};
  pass(ink,1.2);pass(lite,-1.6);
  // espejo
  g.save();g.translate(w,0);g.scale(-1,1);g.drawImage(c,0,0,hw,h,0,0,hw,h);g.restore();
  return c}
function cartouche(g,cx,cy,w,h,ink,lite,gold){g.save();g.translate(cx,cy);g.lineCap='round';
  // marco de cueros recortados (ferroneries) con volutas
  for(const [col,dw] of [[ink,0],[lite,-3]]){g.strokeStyle=col;g.lineWidth=Math.max(2,w*.05+dw);
    g.beginPath();g.ellipse(0,h*.02,w*.42,h*.42,0,0,7);g.stroke();
    for(const s of[-1,1]){g.beginPath();g.moveTo(s*w*.38,-h*.2);g.bezierCurveTo(s*w*.62,-h*.3,s*w*.62,h*.1,s*w*.45,h*.15);g.stroke();scrollTo(g,s*w*.52,h*.22,w*.09,s>0?0:Math.PI,s,1.3,Math.max(2,w*.04+dw));
      g.beginPath();g.moveTo(s*w*.2,h*.42);g.quadraticCurveTo(s*w*.35,h*.6,s*w*.12,h*.58);g.stroke();scrollTo(g,s*w*.1,h*.52,w*.06,Math.PI/2,-s,1.2,Math.max(2,w*.035+dw))}}
  g.restore()}

/* teselas sacadas de la foto real del panel central (img/boveda/panel.jpg, foto de Luis García, CC BY-SA 4.0), en espejo para que no se noten las juntas */
function mirrorTile(im,sx,sy,sw,sh,w,h){const c=canv(2*w,2*h),g=c.getContext('2d');for(const[fx,fy]of[[1,1],[-1,1],[1,-1],[-1,-1]]){g.save();g.translate(fx>0?0:2*w,fy>0?0:2*h);g.scale(fx,fy);g.drawImage(im,sx,sy,sw,sh,0,0,w,h);g.restore()}return c}
function vaultTex(ph){const W=VTW,Hh=VTH,c=canv(W,Hh),g=c.getContext('2d'),ink='#4a3d30',lite='rgba(150,138,118,.95)',gold='#b8924a',mold='#6d6253';
  g.fillStyle='#f2eee5';g.fillRect(0,0,W,Hh);noise(g,W,Hh,9000,'bv','110,95,70','255,252,240');
  const P=(x,z)=>[vU(z),vV(x)];
  const tile=ph?null:ornTile('grutesco',300,420,ink,lite),tileS=ph?mirrorTile(ph,20,760,660,520,170,134):ornTile('grutesco2',220,300,ink,lite);
  const stamp=(t,x0,y0,x1,y1,clip)=>{g.save();if(clip)clip();g.globalAlpha=.92;for(let y=y0;y<y1;y+=t.height)for(let x=x0;x<x1;x+=t.width)g.drawImage(t,x,y);g.restore()};
  // panel central enmarcado (a lo largo de la sala)
  const pz=1.9,px0=-L/2+1.0,px1=L/2-1.0,[a0,b0]=P(px0,-pz),[a1,b1]=P(px1,pz);
  if(ph){// panel central: la foto real rectificada, repetida a lo largo (alternando en espejo)
    const pw=a1-a0-32,phh=ph.height*pw/ph.width;g.save();g.beginPath();g.rect(a0+16,b0+16,pw,b1-b0-32);g.clip();
    for(let y=b0+16,k=0;y<b1;y+=phh,k++){g.save();g.translate(a0+16,k%2?y+phh:y);g.scale(1,k%2?-1:1);g.drawImage(ph,0,0,pw,phh);g.restore()}g.restore()}
  else stamp(tile,a0+20,b0+20,a1-20,b1-20,()=>{g.beginPath();g.rect(a0+16,b0+16,a1-a0-32,b1-b0-32);g.clip()});
  // medallones en el panel central, uno por tramo (solo sin foto)
  if(!ph)for(const x of battleX){const [u,v]=P(x,0);g.fillStyle='#f2eee5';g.strokeStyle=mold;g.lineWidth=10;g.beginPath();g.ellipse(u,v,a1-a0>0?(a1-a0)*.22:80,150,0,0,7);g.fill();g.stroke();
    g.lineWidth=3;g.strokeStyle=gold;g.beginPath();g.ellipse(u,v,(a1-a0)*.22-14,136,0,0,7);g.stroke();
    g.save();g.beginPath();g.ellipse(u,v,(a1-a0)*.22-20,130,0,0,7);g.clip();g.drawImage(tileS,u-tileS.width/2,v-tileS.height/2);g.restore()}
  g.strokeStyle=mold;g.lineWidth=22;g.strokeRect(a0,b0,a1-a0,b1-b0);g.strokeStyle=gold;g.lineWidth=4;g.strokeRect(a0+14,b0+14,a1-a0-28,b1-b0-28);g.strokeStyle='#3b3128';g.lineWidth=3;g.strokeRect(a0-12,b0-12,a1-a0+24,b1-b0+24);
  // franjas laterales: lunetos, enjutas y cartelas
  for(const side of[-1,1]){
    const zIn=side*(pz+.25),zW=side*HW;
    // fondo de grutesco en las enjutas (entre el panel y los muros)
    const [u0]=P(0,zIn),[u1]=P(0,zW);
    stamp(tileS,Math.min(u0,u1),0,Math.max(u0,u1),Hh,()=>{g.beginPath();g.rect(Math.min(u0,u1),P(-L/2+.2,0)[1],Math.abs(u1-u0),P(L/2-.2,0)[1]-P(-L/2+.2,0)[1]);g.clip()});
    // lunetos: superficie limpia con orla y un pequeño motivo, perfilados por la arista
    for(const xi of winX){g.save();g.beginPath();for(let k=0;k<=60;k++){const d=-LUN_R+k/60*2*LUN_R,z=side*lunEdge(d),[u,v]=P(xi+d,z);k?g.lineTo(u,v):g.moveTo(u,v)}
      const [uw]=P(0,zW);g.lineTo(uw,P(xi+LUN_R,0)[1]);g.lineTo(uw,P(xi-LUN_R,0)[1]);g.closePath();
      g.fillStyle='#f3efe6';g.fill();g.save();g.clip();g.globalAlpha=.55;const [cu,cv]=P(xi,side*(HW-.55));g.drawImage(tileS,cu-tileS.width/2,cv-tileS.height/2);g.restore();
      g.strokeStyle=mold;g.lineWidth=14;g.stroke();g.strokeStyle=gold;g.lineWidth=3;g.stroke();g.restore()}
    // filete junto al arranque
    const [ue]=P(0,side*(HW-.05));g.fillStyle=mold;g.fillRect(ue-6,0,12,Hh);
    // cartelas con corona para cada pareja de escudos
    for(const x of battleX)for(const dx of[-.95,.95]){const [u,v]=P(x+dx,side*SHZ);g.save();g.translate(u,v);g.rotate(side>0?-Math.PI/2:Math.PI/2);
      g.fillStyle='#f2eee5';g.beginPath();g.ellipse(0,0,SHW*VPX*.62,SHH*VPX*.55,0,0,7);g.fill();
      cartouche(g,0,0,SHW*VPX*1.35,SHH*VPX*1.12,ink,lite,gold);g.restore()}
  }
  // cabeceras: franjas transversales en los extremos
  for(const x of[-L/2,L/2]){const [,v]=P(x,0);g.fillStyle=mold;g.fillRect(0,v-(x<0?0:16),W,16)}
  return c}

/* geometría: rejilla en planta con la altura de la bóveda y los lunetos */
const SHZ=3.45,SHW=1.25,SHH=1.55; // posición (desde el eje) y tamaño de los escudos
function vaultGeo(){const NX=Math.round(L/.06),NZ=170,pos=[],uv=[],idx=[];
  const zs=[];for(let j=0;j<=NZ;j++){const t=j/NZ*2-1;zs.push(HW*Math.sign(t)*Math.pow(Math.abs(t),.7))} // más densa junto a los muros
  for(let i=0;i<=NX;i++){const x=-L/2+i/NX*L;for(const z of zs){pos.push(x,vH(x,z),z);uv.push(arcS(z)/VS.S,1-(x+L/2)/L)}}
  const R=NZ+1;for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const a=i*R+j,b=a+R;idx.push(a,a+1,b,b,a+1,b+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  // las normales deben mirar hacia abajo (hacia la sala)
  const n=g.attributes.normal;if(n.getY(Math.floor(n.count/2))>0){idx.reverse();g.setIndex(idx);g.computeVertexNormals()}
  return g}
const vtx=tex(vaultTex());
fetch('img/boveda/panel.jpg').then(r=>r.ok?r.blob():null).then(b=>{if(!b||b.size<1000)return;const u=URL.createObjectURL(b),im=new Image();
  im.onload=()=>{vtx.image=vaultTex(im);vtx.needsUpdate=true;URL.revokeObjectURL(u)};im.src=u}).catch(()=>{});vtx.anisotropy=Math.min(16,R.capabilities.getMaxAnisotropy());
const vault=new THREE.Mesh(vaultGeo(),std({map:vtx,roughness:.85,emissive:0xffffff,emissiveMap:vtx,emissiveIntensity:.42}));vault.userData.place='vault';S.add(vault);
for(const k of['E','W']){const cap=new THREE.Mesh(new THREE.CircleGeometry(HW,40,0,Math.PI),std({color:0xf1ece2,roughness:.85}));cap.scale.y=VR;put(cap,k,0,H,.001);cap.userData.place='vault'}
/* tímpanos: el muro cierra cada luneto por encima de la cornisa */
{const dxb=Math.sqrt(LUN_R*LUN_R-(H-LUN_Y0)**2),a0=Math.asin((H-LUN_Y0)/LUN_R);
 for(const k of['N','S'])for(const x of winX){const W=WALLS[k],lu=x*W.sg,sh=new THREE.Shape();sh.moveTo(lu-dxb,H);
   for(let i=0;i<=24;i++){const a=Math.PI-a0-(Math.PI-2*a0)*i/24;sh.lineTo(lu+Math.cos(a)*LUN_R,LUN_Y0+Math.sin(a)*LUN_R)}sh.lineTo(lu-dxb,H);
   const m=put(new THREE.Mesh(new THREE.ShapeGeometry(sh),plaster),k,0,0,0);m.userData.place='vault'}}
/* los 24 escudos, por parejas en las enjutas entre los lunetos, cada uno en su cartela pintada */
const shields=[];
/* orden real según las cartelas pintadas en las fotos (de oeste, cabecera del trono, a este).
   Seguros: Castilla, Toledo, Córdoba, Granada, Nápoles, Milán, Austria, Portugal / Aragón, Galicia, Sicilia, Flandes, Borgoña, Navarra.
   El resto ocupa los huecos cuyo escudo no se lee bien en las fotos: su sitio es aproximado. */
const SH_ORDER={1:['castilla','toledo','cordoba','granada','brabante','valencia','napoles','milan','austria','mexico','peru','portugal'],
 '-1':['aragon','sevilla','galicia','murcia','jaen','cataluna','sicilia','flandes','borgona','vizcaya','cerdena','navarra']};
{for(const side of[1,-1]){let n=0;for(const x of battleX)for(const dx of[-.95,.95]){const id=SH_ORDER[side][n++];if(!id)continue;
   const z=side*SHZ,y=vMain(z)-.03,fp=-VRISE*(z/(HW*HW))/Math.sqrt(Math.max(1e-4,1-(z/HW)**2)); // pendiente dy/dz
   const nz=new THREE.Vector3(0,-1,fp).normalize(),ty=new THREE.Vector3(0,fp,1).normalize().multiplyScalar(-side);if(ty.y<0)ty.negate();
   const tx=new THREE.Vector3().crossVectors(ty,nz).normalize();
   const m=new THREE.Mesh(new THREE.PlaneGeometry(SHW,SHW*1.32),std({map:tex(drawShield(id,256)),transparent:true,alphaTest:.3,roughness:.6,emissive:0xffffff,emissiveIntensity:.25}));m.material.emissiveMap=m.material.map;
   m.position.set(x+dx,y,z);m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(tx,ty,nz));
   m.userData.place='vault';m.userData.shield=id;S.add(m);shields.push(m);
   photoShield(id,256,c=>{const t=tex(c),o=m.material.map;m.material.map=m.material.emissiveMap=t;m.material.needsUpdate=true;o.dispose()})}}}

/* luz */
const hemi=new THREE.HemisphereLight(0xfff3dc,0x5a3a22,.45);S.add(hemi);
const sun=new THREE.DirectionalLight(0xffe2b0,.8);sun.position.set(-6,12,14);S.add(sun);
const fill=new THREE.DirectionalLight(0xcfdcff,.3);fill.position.set(8,6,-12);S.add(fill);

/* rayos de sol por las ventanas del sur y manchas de luz en el suelo */
const SUN=new THREE.Vector3(.32,-.62,-.72).normalize();
function beamTex(){const c=canv(64,256),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(255,236,190,1)');gr.addColorStop(1,'rgba(255,236,190,0)');g.fillStyle=gr;g.fillRect(0,0,64,256);
  const gx=g.createLinearGradient(0,0,64,0);gx.addColorStop(0,'rgba(0,0,0,1)');gx.addColorStop(.2,'rgba(0,0,0,0)');gx.addColorStop(.8,'rgba(0,0,0,0)');gx.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=gx;g.fillRect(0,0,64,256);return c}
function patchTex(){const c=canv(128,128),g=c.getContext('2d');const gr=g.createRadialGradient(64,64,10,64,64,64);gr.addColorStop(0,'rgba(255,238,200,1)');gr.addColorStop(.7,'rgba(255,238,200,.7)');gr.addColorStop(1,'rgba(255,238,200,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return c}
const beamM=new THREE.MeshBasicMaterial({map:tex(beamTex()),transparent:true,opacity:.08,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const patchM=new THREE.MeshBasicMaterial({map:tex(patchTex()),transparent:true,opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false});
const beams=new THREE.Group();S.add(beams);
for(const o of openings.S.filter(o=>o.t==='win')){
  const z=HW-.02,x0=o.u-o.w/2,x1=o.u+o.w/2,y0=o.y,y1=o.y+o.h;
  const corners=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([x,y])=>new THREE.Vector3(x,y,z));
  const hit=v=>{let t=v.y/-SUN.y;const p=v.clone().addScaledVector(SUN,t);if(p.z<-HW+.05){t=(v.z-(-HW+.05))/-SUN.z;p.copy(v).addScaledVector(SUN,t)}return p};
  const far=corners.map(hit);const pos=[],uv=[];const quad=(a,b,c2,d)=>{pos.push(...a.toArray(),...b.toArray(),...c2.toArray(),...a.toArray(),...c2.toArray(),...d.toArray());uv.push(0,0,1,0,1,1,0,0,1,1,0,1)};
  quad(corners[0],corners[1],far[1],far[0]);quad(corners[3],corners[2],far[2],far[3]);quad(corners[0],corners[3],far[3],far[0]);quad(corners[1],corners[2],far[2],far[1]);
  const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));bg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));beams.add(new THREE.Mesh(bg,beamM));
  if(far.every(p=>p.y<.05)){const pg=new THREE.BufferGeometry();const P=far.map(p=>[p.x,.012,p.z]);
    pg.setAttribute('position',new THREE.Float32BufferAttribute([...P[0],...P[1],...P[2],...P[0],...P[2],...P[3]],3));pg.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));beams.add(new THREE.Mesh(pg,patchM))}}
const dust=(()=>{const n=420,r=rng('polvo'),p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(r()-.5)*(L-3);p[i*3+1]=.4+r()*6.5;p[i*3+2]=(r()-.3)*2*HW*.8}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
  const c=canv(32,32),x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,245,220,1)');gr.addColorStop(1,'rgba(255,245,220,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);
  const pts=new THREE.Points(g,new THREE.PointsMaterial({size:.035,map:tex(c),transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending}));S.add(pts);return pts})();

/* doce consolas de jaspe y, junto a cada una, un león de plata rampante con las armas de Aragón */
const silverM=std({color:0xc4c7ce,metalness:1,roughness:.26});
const mesas=[];
{const spots=[];
 for(const k of['N','S'])for(let i=1;i<=4;i++)spots.push([k,battleX[i],(k==='N'?-1:1)*(i<=2?1:-1)]);
 for(const k of['E','W'])for(const s of[-1,1])spots.push([k,s*2.55,-s]);
 const q=new THREE.Quaternion(),e=new THREE.Euler(),one=new THREE.Vector3(1,1,1),m=new THREE.Matrix4();
 const tops=new THREE.InstancedMesh(new THREE.BoxGeometry(1.5,.08,.55),jasperM,12),aps=new THREE.InstancedMesh(new THREE.BoxGeometry(1.36,.16,.46),goldM,12),legs=new THREE.InstancedMesh(new THREE.BoxGeometry(.09,.8,.09),goldM,24);
 const lionBases=[];spots.forEach(([k,u,side],i)=>{const W=WALLS[k];e.set(0,W.ry,0);q.setFromEuler(e);
   m.compose(W.at(u,.88,.3),q,one);tops.setMatrixAt(i,m);m.compose(W.at(u,.78,.28),q,one);aps.setMatrixAt(i,m);
   for(const s of[-1,1]){m.compose(W.at(u+s*.55,.42,.4),q,one);legs.setMatrixAt(i*2+(s>0?1:0),m)}
   lionBases.push({p:W.at(u+side*1.12*W.sg*(k==='E'||k==='W'?-1:1)*0+side*1.12,0,.42),ry:W.ry})});
 S.add(tops,aps,legs);mesas.push(tops,aps,legs);
 // partes del león rampante (mirando hacia +x local), alto ~1,35 m sobre peana
 const parts=[];const P=(geo,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,mat)=>parts.push({geo,mat,m:new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz))});
 const sph=new THREE.SphereGeometry(1,16,12),cyl=new THREE.CylinderGeometry(1,1,1,12),box=new THREE.BoxGeometry(1,1,1);
 P(box,0,.12,0,.5,.24,.4,0,0,0,jasperM);                 // peana
 P(cyl,-.06,.46,.08,.075,.48,.075,0,0,.25);P(cyl,.02,.46,-.09,.075,.48,.075,0,0,-.1); // patas traseras
 P(sph,-.04,.68,0,.18,.16,.18);                           // cuartos
 P(sph,0,.92,0,.15,.3,.16,0,0,-.35);                     // cuerpo erguido
 P(sph,.06,1.14,0,.21,.21,.21);                           // melena
 P(sph,.19,1.19,0,.11,.095,.095);P(sph,.28,1.16,0,.06,.05,.055); // cabeza y hocico
 P(cyl,.2,1.04,.1,.055,.34,.055,0,0,-1.1);P(cyl,.2,.92,-.1,.055,.34,.055,0,0,-1.2); // garras alzadas
 P(cyl,-.17,.86,0,.025,.5,.025,0,0,.5);P(sph,-.29,1.08,0,.05,.07,.05);         // cola y borla
 const N=lionBases.length;for(const p of parts){const im=new THREE.InstancedMesh(p.geo,p.mat||silverM,N);lionBases.forEach((b,i)=>{const base=new THREE.Matrix4().compose(b.p,new THREE.Quaternion().setFromEuler(new THREE.Euler(0,b.ry-Math.PI/2,0)),one);im.setMatrixAt(i,new THREE.Matrix4().multiplyMatrices(base,p.m))});S.add(im);mesas.push(im)}
 // escudo de Aragón que sostiene cada león
 const at=tex(drawShield('aragon',128));lionBases.forEach(b=>{const sm=new THREE.Mesh(new THREE.PlaneGeometry(.3,.4),std({map:at,transparent:true,alphaTest:.3,metalness:.3,roughness:.4}));
   const base=new THREE.Matrix4().compose(b.p,new THREE.Quaternion().setFromEuler(new THREE.Euler(0,b.ry-Math.PI/2,0)),one);const pos=new THREE.Vector3(.3,.98,0).applyMatrix4(base);sm.position.copy(pos);sm.rotation.y=b.ry;S.add(sm);mesas.push(sm)});
 mesas.forEach(o=>o.userData.place='mesas')}

/* dedicatoria de los autores: cartela sobre la puerta del muro oeste (el hueco libre; en el muro este va Baltasar Carlos) */
function addDedication(){const Wd=1200,Hd=520,c=canv(Wd,Hd),g=c.getContext('2d');
  g.fillStyle='#6b4a22';g.fillRect(0,0,Wd,Hd);g.fillStyle='#c9a14e';g.fillRect(14,14,Wd-28,Hd-28);g.fillStyle='#4a3216';g.fillRect(30,30,Wd-60,Hd-60);
  const gr=g.createLinearGradient(0,0,0,Hd);gr.addColorStop(0,'#f6eedb');gr.addColorStop(1,'#eadcbc');g.fillStyle=gr;g.fillRect(40,40,Wd-80,Hd-80);
  noise(g,Wd,Hd,1400,'dedicatoria','120,90,50','255,252,240');
  g.strokeStyle='#b8924a';g.lineWidth=3;g.strokeRect(62,62,Wd-124,Hd-124);
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3a2a18';
  g.font='700 92px Cinzel, Georgia, serif';g.fillText('De Pedro y Javier',Wd/2,170);
  g.font='500 74px Cinzel, Georgia, serif';g.fillStyle='#8a2a22';g.fillText('para Víctor',Wd/2,280);
  g.font='italic 64px Georgia, serif';g.fillStyle='#4a3a28';g.fillText('Esperemos que te guste',Wd/2,385);
  g.fillStyle='#b8924a';for(const x of[Wd/2-300,Wd/2+300]){g.beginPath();g.arc(x,280,7,0,7);g.fill()}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.04),std({map:tex(c),roughness:.6,emissive:0xffffff,emissiveIntensity:.18}));m.material.emissiveMap=m.material.map;
  put(m,'W',0,4.55,.05);return m}
