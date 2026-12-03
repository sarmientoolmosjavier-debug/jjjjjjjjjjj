/* ---------- HOLOGRAMA DE FELIPE IV ---------- */
const HOLO={x:L/2-7.3,z:0,op:0,target:0,t:0,glitch:0};
const HU={uTime:{value:0},uOp:{value:0},uGl:{value:0}};
const beamMat=new THREE.ShaderMaterial({
  uniforms:{uTime:{value:0},uOp:{value:0}},
  vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float uTime;uniform float uOp;varying vec2 vU;
    void main(){float a=pow(1.-vU.y,1.6)*.32*(.8+.2*sin(vU.x*60.+uTime*3.));gl_FragColor=vec4(vec3(.35,.8,1.)*a*uOp,a*uOp);}`,
  transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});

const holo=new THREE.Group(),king=new THREE.Group();holo.position.set(HOLO.x,0,HOLO.z);S.add(holo);king.position.y=.13;holo.add(king);
/* Felipe IV de pie, según el retrato de Velázquez (h. 1623-1628): traje negro, golilla, memorial en la mano y la otra en la espada */
function kingCanvas(){const W=420,H=1040,c=canv(W,H),g=c.getContext('2d');const X=W/2;
  const F=(col,fn)=>{g.fillStyle=col;g.beginPath();fn();g.fill()};
  const sh=(c1,c2,x0,x1)=>{const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,c1);q.addColorStop(1,c2);return q};
  /* capa */
  F(sh('#4a4a4a','#262626',X-110,X+110),()=>{g.moveTo(X-78,200);g.quadraticCurveTo(X-122,380,X-112,640);g.lineTo(X+112,640);g.quadraticCurveTo(X+122,380,X+78,200);g.closePath()});
  /* espada (detrás de la pierna) */
  g.strokeStyle='#9a9a9a';g.lineWidth=7;g.beginPath();g.moveTo(X+70,470);g.lineTo(X+128,860);g.stroke();
  /* piernas y zapatos */
  for(const sx of[-1,1]){F(sh('#5a5a5a','#2e2e2e',X+sx*36-18,X+sx*36+18),()=>{g.moveTo(X+sx*20,560);g.lineTo(X+sx*52,560);g.lineTo(X+sx*48,760);g.quadraticCurveTo(X+sx*46,820,X+sx*44,930);g.lineTo(X+sx*22,930);g.quadraticCurveTo(X+sx*20,820,X+sx*26,760);g.closePath()});
    F('#3c3c3c',()=>{g.ellipse(X+sx*34,948,30,15,0,0,7)});F('#8c8c8c',()=>{g.arc(X+sx*34,940,9,0,7)});
    F('#6e6e6e',()=>{g.ellipse(X+sx*36,724,20,8,0,0,7)})}
  /* gregüescos */
  F(sh('#606060','#2c2c2c',X-80,X+80),()=>{g.moveTo(X-72,430);g.quadraticCurveTo(X-96,500,X-62,570);g.lineTo(X+62,570);g.quadraticCurveTo(X+96,500,X+72,430);g.closePath()});
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(X+i*18,440);g.quadraticCurveTo(X+i*22,500,X+i*17,566);g.stroke()}
  /* jubón */
  F(sh('#6a6a6a','#303030',X-80,X+80),()=>{g.moveTo(X-80,205);g.quadraticCurveTo(X-90,320,X-60,440);g.lineTo(X,462);g.lineTo(X+60,440);g.quadraticCurveTo(X+90,320,X+80,205);g.closePath()});
  g.fillStyle='#b8b8b8';for(let y=222;y<440;y+=17){g.beginPath();g.arc(X,y,3.2,0,7);g.fill()}
  /* brazo derecho del rey (izquierda de la imagen), caído, con el memorial */
  F(sh('#7a7a7a','#3a3a3a',X-120,X-70),()=>{g.moveTo(X-80,208);g.quadraticCurveTo(X-122,260,X-118,360);g.quadraticCurveTo(X-118,420,X-110,470);g.lineTo(X-80,470);g.quadraticCurveTo(X-84,380,X-72,300);g.closePath()});
  F('#e8e8e8',()=>{g.ellipse(X-96,474,17,7,0,0,7)});
  F('#d9d9d9',()=>{g.ellipse(X-98,492,15,17,0,0,7)});
  g.save();g.translate(X-104,520);g.rotate(-.18);F('#f4f4f4',()=>{g.rect(-24,-34,44,70)});g.strokeStyle='#9a9a9a';g.lineWidth=1.5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-18,-24+i*10);g.lineTo(14,-24+i*10);g.stroke()}g.restore();
  /* brazo izquierdo, en jarra sobre la empuñadura */
  F(sh('#555','#2a2a2a',X+70,X+125),()=>{g.moveTo(X+80,208);g.quadraticCurveTo(X+125,270,X+118,360);g.quadraticCurveTo(X+112,420,X+82,450);g.lineTo(X+66,430);g.quadraticCurveTo(X+92,390,X+90,340);g.quadraticCurveTo(X+86,290,X+72,260);g.closePath()});
  F('#e0e0e0',()=>{g.ellipse(X+78,450,13,6,.4,0,7)});F('#cfcfcf',()=>{g.ellipse(X+72,462,14,12,0,0,7)});
  g.strokeStyle='#bdbdbd';g.lineWidth=4;g.beginPath();g.arc(X+74,462,22,Math.PI*.9,Math.PI*1.9);g.stroke();
  /* toisón de oro */
  g.strokeStyle='#e9e9e9';g.lineWidth=3;g.beginPath();g.moveTo(X-34,196);g.quadraticCurveTo(X,270,X+34,196);g.stroke();
  F('#fafafa',()=>{g.ellipse(X,282,13,8,0,0,7)});F('#fafafa',()=>{g.rect(X-3,262,6,12)});
  /* golilla */
  F('#f6f6f6',()=>{g.moveTo(X-72,178);g.quadraticCurveTo(X,166,X+72,178);g.lineTo(X+66,200);g.quadraticCurveTo(X,212,X-66,200);g.closePath()});
  g.strokeStyle='#a8a8a8';g.lineWidth=1.5;g.beginPath();g.moveTo(X-60,195);g.quadraticCurveTo(X,206,X+60,195);g.stroke();
  /* cuello y cabeza */
  F('#c8c8c8',()=>{g.rect(X-14,150,28,24)});
  F(sh('#3a3a3a','#1e1e1e',X-56,X+56),()=>{g.ellipse(X,98,52,62,0,0,7)});
  F(sh('#3a3a3a','#1e1e1e',X-56,X+56),()=>{g.moveTo(X-52,98);g.quadraticCurveTo(X-58,150,X-40,160);g.lineTo(X+40,160);g.quadraticCurveTo(X+58,150,X+52,98);g.closePath()});
  F(sh('#f0f0f0','#b4b4b4',X-34,X+36),()=>{g.moveTo(X-33,74);g.quadraticCurveTo(X-36,128,X-24,150);g.quadraticCurveTo(X-6,172,X+6,174);g.quadraticCurveTo(X+24,168,X+28,148);g.quadraticCurveTo(X+38,120,X+33,74);g.quadraticCurveTo(X,58,X-33,74);g.closePath()});
  F('#2a2a2a',()=>{g.moveTo(X-40,72);g.quadraticCurveTo(X,40,X+40,72);g.quadraticCurveTo(X+20,62,X,66);g.quadraticCurveTo(X-20,62,X-40,72);g.closePath()});
  F('#3a3a3a',()=>{g.ellipse(X-14,104,6,3,0,0,7);g.ellipse(X+14,104,6,3,0,0,7)});
  g.strokeStyle='#7a7a7a';g.lineWidth=2;g.beginPath();g.moveTo(X-22,96);g.lineTo(X-7,95);g.moveTo(X+7,95);g.lineTo(X+22,96);g.stroke();
  g.strokeStyle='#8a8a8a';g.lineWidth=2.2;g.beginPath();g.moveTo(X+2,104);g.quadraticCurveTo(X+6,124,X+1,130);g.stroke();
  /* bigote vuelto hacia arriba y labio de los Austrias */
  g.strokeStyle='#2a2a2a';g.lineCap='round';g.lineWidth=2.6;g.beginPath();g.moveTo(X-3,133);g.lineTo(X-17,134);g.quadraticCurveTo(X-24,134,X-27,124);g.moveTo(X+3,133);g.lineTo(X+17,134);g.quadraticCurveTo(X+24,134,X+27,124);g.stroke();g.strokeStyle='#6a6a6a';g.lineWidth=1.8;g.beginPath();g.moveTo(X-9,143);g.lineTo(X+11,143);g.stroke();
  F('#9a9a9a',()=>{g.ellipse(X+2,149,9,4.5,0,0,7)});
  F('#d8d8d8',()=>{g.ellipse(X+4,166,13,8,0,0,7)});
  /* resplandor del contorno */
  const o=canv(W,H),q=o.getContext('2d');q.shadowColor='#fff';q.shadowBlur=18;q.drawImage(c,0,0);q.globalCompositeOperation='source-over';q.shadowBlur=0;q.drawImage(c,0,0);return o}
const kingTex=new THREE.CanvasTexture(kingCanvas());kingTex.encoding=THREE.sRGBEncoding;kingTex.anisotropy=4;
const kingMat=new THREE.ShaderMaterial({
  uniforms:{uTime:HU.uTime,uOp:HU.uOp,uGl:HU.uGl,uMap:{value:kingTex}},
  vertexShader:`varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform sampler2D uMap;uniform float uTime;uniform float uOp;uniform float uGl;varying vec2 vU;varying vec3 vW;
    void main(){vec2 uv=vU;float band=step(.9,fract(uv.y*7.+uTime*1.3));uv.x+=band*uGl*.035*sin(uTime*70.);
      vec4 t=texture2D(uMap,uv);float l=dot(t.rgb,vec3(.3,.59,.11));
      float s=.72+.28*sin(vW.y*120.-uTime*6.);float b=smoothstep(.97,1.,fract(uv.y*1.1-uTime*.4));
      float fl=.93+.07*sin(uTime*29.)*sin(uTime*6.1);
      float a=t.a*(.42+.58*l)*s*fl+t.a*b*.35;
      vec3 c=mix(vec3(.16,.5,.82),vec3(.82,1.,1.),l)*(.75+l*.55+b*.6);
      gl_FragColor=vec4(c,clamp(a,0.,.97)*uOp);}`,
  transparent:true,depthWrite:false,side:THREE.DoubleSide});
{const k=new THREE.Mesh(new THREE.PlaneGeometry(.84,2.08),kingMat);k.position.y=.88;king.add(k)}
/* proyector */
const projector=new THREE.Mesh(new THREE.CylinderGeometry(.62,.7,.1,40),new THREE.MeshStandardMaterial({color:0x8a6a2c,metalness:.85,roughness:.32}));projector.position.y=.05;projector.userData.place='holo';holo.add(projector);
const lens=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.012,40),new THREE.MeshBasicMaterial({color:0x2c6f8a}));lens.position.y=.106;holo.add(lens);
const ring=new THREE.Mesh(new THREE.RingGeometry(.52,.6,48),new THREE.MeshBasicMaterial({color:0x7fdcff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.112;holo.add(ring);
const beam=new THREE.Mesh(new THREE.CylinderGeometry(.42,.56,2.2,40,1,true),beamMat);beam.position.y=1.2;beam.scale.y=1.1;holo.add(beam);
const hlight=new THREE.PointLight(0x6fd0ff,0,6,2);hlight.position.y=1.2;holo.add(hlight);
let sparks;{const n=160,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*.5;p[i*3]=Math.cos(a)*r;p[i*3+1]=Math.random()*2.1;p[i*3+2]=Math.sin(a)*r}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
  sparks=new THREE.Points(g,new THREE.PointsMaterial({color:0x8fe2ff,size:.012,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));sparks.position.y=.12;holo.add(sparks)}
/* zona táctil */
const holoHit=new THREE.Mesh(new THREE.CylinderGeometry(.6,.7,2.1,12),new THREE.MeshBasicMaterial({visible:false}));holoHit.position.y=1.05;holoHit.userData.place='holo';holo.add(holoHit);
function holoTick(now,dt){HOLO.t=now/1000;HOLO.op+=(HOLO.target-HOLO.op)*Math.min(1,dt*2.2);
  if(Math.random()<dt*.5)HOLO.glitch=1;HOLO.glitch*=Math.pow(.02,dt);
  const o=HOLO.op*(1-HOLO.glitch*.35*Math.random());
  HU.uTime.value=beamMat.uniforms.uTime.value=HOLO.t;HU.uOp.value=o;HU.uGl.value=HOLO.glitch;beamMat.uniforms.uOp.value=Math.max(o,.0);
  king.visible=beam.visible=o>.004;hlight.intensity=o*1.6;sparks.material.opacity=o*.8;ring.material.opacity=.18+.25*o+.08*Math.sin(HOLO.t*2);
  const ps=sparks.geometry.attributes.position;for(let i=0;i<ps.count;i++){let y=ps.getY(i)+dt*(.25+(i%7)*.06);if(y>2.1)y=0;ps.setY(i,y)}ps.needsUpdate=true;
  king.position.y=.13+Math.sin(HOLO.t*1.3)*.025;
  king.rotation.y=Math.atan2(cam.position.x-HOLO.x,cam.position.z-HOLO.z)}
