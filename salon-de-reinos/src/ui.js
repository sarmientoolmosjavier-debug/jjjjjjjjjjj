/* ---------- RECORRIDO ---------- */
const along=w=>w.wall==='N'?-w.u:w.wall==='S'?w.u:0;
const grp={E:'Muro de entrada',N:'Batallas · primera pared larga',W:'Muro del fondo',S:'Batallas · segunda pared larga'};
const stops=[{type:'intro',g:'Inicio'}];
for(const k of['E','N','W','S']){const ws=works.map((w,i)=>({w,i})).filter(o=>o.w.wall===k);
  if(k==='N'||k==='S')ws.sort((a,b)=>along(a.w)-along(b.w));
  ws.forEach(o=>stops.push({type:'work',i:o.i,g:grp[k]}))}
stops.push({type:'mesas',g:'La sala'},{type:'balcon',g:'La sala'},{type:'vault',g:'La sala'},{type:'outro',g:'Epílogo'});
const info=s=>s.type==='work'?works[s.i]:({intro:INTRO,vault:VAULT,outro:OUTRO,mesas:MESAS,balcon:BALCON})[s.type];
const WEB='https://claude.ai/artifact/7Y33Jn3wqoX5G7PFYPUZit';
const hid=s=>s.type==='work'?works[s.i].id:({intro:'intro',mesas:'mesas',balcon:'balcon',vault:'boveda',outro:'epilogo'})[s.type];
const webHash=s=>s.type==='vault'?'escudos':hid(s);
const meta=w=>[w.a,w.f,w.d?`${w.d[0]} × ${w.d[1]} cm`:'',w.hoy||PRADO].filter(Boolean).join(' · ');

/* ---------- CÁMARA ---------- */
const st={yaw:Math.PI/2,pitch:.05,mode:'walk',az:.6,el:.95,dist:34};
cam.position.set(L/2-1.2,H+1.6,0);st.pitch=-.35;
const clampIn=p=>{p.x=Math.max(-L/2+.8,Math.min(L/2-.8,p.x));p.z=Math.max(-HW+.8,Math.min(HW-.8,p.z));return p};
const angTo=(from,to)=>{const d=new THREE.Vector3().subVectors(to,from).normalize();return{yaw:Math.atan2(-d.x,-d.z),pitch:Math.asin(Math.max(-1,Math.min(1,d.y)))}};
const wrap=a=>((a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let A=null,inert={x:0,y:0};
function fly(pos,ang,dur){const dist=cam.position.distanceTo(pos);dur=dur||Math.min(2200,700+dist*90);inert={x:0,y:0};
  A={arc:Math.min(1.2,dist*.06),p0:cam.position.clone(),p1:pos,y0:st.yaw,y1:st.yaw+wrap(ang.yaw-st.yaw),q0:st.pitch,q1:ang.pitch,t0:performance.now(),d:reduce?1:dur}}
const orbitPos=()=>new THREE.Vector3(Math.cos(st.el)*Math.sin(st.az)*st.dist,3+Math.sin(st.el)*st.dist,Math.cos(st.el)*Math.cos(st.az)*st.dist);
const CEN=new THREE.Vector3(0,2,0);
function toAir(){st.mode='air';const port=innerWidth<innerHeight;st.az=port?1.25:.6;st.el=port?1.05:.95;st.dist=port?44:34;const p=orbitPos();fly(p,angTo(p,CEN),1700);setBtns()}
function toWork(i){const w=works[i];st.mode='walk';const d=Math.min(8.4,Math.max(3.6,Math.max(w.w,w.h)*1.6+1.6));
  const p=clampIn(w.center.clone().addScaledVector(w.n,d));p.y=EYE;fly(p,angTo(p,w.center));setBtns()}
let cur=0,introDur=4200;
function toStop(k,card=true){if(ERA!==0)setEra(0,true);mapOff();cur=(k+stops.length)%stops.length;const s=stops[cur];if(s.type!=='vault')SHSEL=null;
  if(s.type==='work')toWork(s.i);
  else if(s.type==='intro'){st.mode='walk';fly(new THREE.Vector3(L/2-2.4,EYE,0),{yaw:Math.PI/2,pitch:card?.08:-.04},introDur||undefined);introDur=0;setBtns()}
  else if(s.type==='mesas'){st.mode='walk';const x=battleX[2],p=new THREE.Vector3(x+2.2,1.45,-HW+3.1);fly(p,angTo(p,new THREE.Vector3(x,.75,-HW+.5)));setBtns()}
  else if(s.type==='balcon'){st.mode='walk';const p=new THREE.Vector3(2,EYE,1.2);fly(p,angTo(p,new THREE.Vector3(-5,6.2,-HW+.4)));setBtns()}
  else if(s.type==='vault'){st.mode='walk';fly(new THREE.Vector3(0,EYE,0),{yaw:Math.PI/2,pitch:1.2});setBtns()}
  else toAir();
  if(card){show();if(!$('sheet').hidden)fillSheet()}else hideCard()}

/* ---------- FICHA BREVE ---------- */
function show(){const s=stops[cur],d=info(s),c=$('card');c.hidden=false;$('hint').style.opacity=0;
  $('kk').textContent=d.kk;$('ct').textContent=d.t;$('cm').textContent=s.type==='work'?meta(d):d.m;$('cl').textContent=d.lead;
  $('big').style.display=s.type==='work'?'':'none';{const dd=s.type==='work'&&DETAILS[works[s.i].id];$('big').textContent=dd?'Lupa · '+dd.length+' detalles':'Ver en grande';$('big').classList.toggle('lupa',!!dd)}$('web').href=WEB+'#'+webHash(s);try{history.replaceState(null,'','#'+hid(s))}catch(e){}
  mapBtnFor(s);$('pos').textContent=(cur+1)+' / '+stops.length;frame()}
function hideCard(){$('card').hidden=true;frame()}
let offT=0,offC=0;
function frame(){const c=$('card'),sb=$('subs'),mp=$('mapp'),h=c.hidden?0:c.getBoundingClientRect().height,hs=sb.hidden?0:sb.getBoundingClientRect().height,hm=mp.hidden||innerWidth>=900?0:mp.getBoundingClientRect().height;offT=!c.hidden?(h+74)*.45:hm?(hm+76)*.5:hs?(hs+84)*.4:0;
  const j=$('joy');j.hidden=!(st.mode==='walk'&&c.hidden&&$('subs').hidden);j.style.bottom=`calc(${Math.round((c.hidden?0:h+12)+74)}px + env(safe-area-inset-bottom) + var(--nlb,0px))`}
function setBtns(){$('bAir').classList.toggle('on',st.mode==='air');$('bTour').classList.toggle('on',st.mode!=='air');frame()}
$('next').onclick=()=>toStop(cur+1);$('prev').onclick=()=>toStop(cur-1);
$('x').onclick=hideCard;
$('bTour').onclick=()=>{closeAll();toStop(cur===stops.length-1?0:cur)};
$('bAir').onclick=()=>{closeAll();hideCard();toAir()};
$('bList').onclick=()=>{const l=$('list');const o=l.hidden;closeAll();l.hidden=!o};
$('lclose').onclick=()=>{$('list').hidden=true};
$('bMapa').onclick=openMap;$('mpx').onclick=closeMap;
addEventListener('resize',()=>{if(MAP.on&&MAP.sel&&(innerWidth<innerHeight?'P':'L')!==MAP.sel.orient)openMap()});
function closeAll(){if(MAP.on){mapOff();toStop(MAP.back,false)}$('epo').hidden=true;$('list').hidden=true;$('sheet').hidden=true;$('viewer').hidden=true}
{let sx=0,sy=0,on=false;const c=$('card');
 c.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;on=true;sx=e.clientX;sy=e.clientY});
 c.addEventListener('pointerup',e=>{if(!on)return;on=false;const dx=e.clientX-sx,dy=e.clientY-sy;
   if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)toStop(cur+(dx<0?1:-1));
   else if(dy>45&&Math.abs(dy)>Math.abs(dx))hideCard()})}

/* ---------- FICHA COMPLETA ---------- */
function esc(t){return String(t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m])}
function fillSheet(){const s=stops[cur],d=info(s),w=s.type==='work'?d:null;
  $('sk').textContent=d.kk;$('st').textContent=d.t;$('sm').textContent=w?meta(w):d.m;$('sl').textContent=d.lead;
  $('sweb').href=WEB+'#'+webHash(s);
  $('ss').innerHTML=d.s.map(([h,p])=>`<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('');
  $('sn').textContent=w?'':(d.n||'');
  const im=$('sthumb');if(w&&w.full){im.src=w.full;im.alt=w.t;im.style.display=''}else if(w&&w.mesh.material.map.image){try{im.src=w.mesh.material.map.image.toDataURL('image/jpeg',.85);im.alt=w.t;im.style.display=''}catch(e){im.style.display='none'}}else im.style.display='none';
  const L1=w&&DL[w.id];$('sdl').innerHTML=w&&w.k!=='perdido'?`<b>Imagen real del cuadro</b><p>${w.real?'La imagen del lienzo es una reproducción de dominio público de Wikimedia Commons. Si prefieres otra versión, descárgala y pulsa «Poner imagen real».':'1) Abre el enlace y descarga o guarda la imagen. 2) Vuelve aquí y pulsa «Poner imagen real».'}</p>${w.real&&IMG[w.id]?`<a class="pri" href="${esc(encodeURI(CM+IMG[w.id]))}" target="_blank" rel="noopener">Ver la imagen en Wikimedia Commons</a>`:''}${L1&&!(w.real&&IMG[w.id]&&L1===CM+IMG[w.id])?`<a class="${w.real?'sec':'pri'}" href="${esc(encodeURI(L1))}" target="_blank" rel="noopener">Descargar desde ${srcName(L1)}</a>`:''}<a class="sec" href="${esc('https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(w.t.replace(/ \(.*\)| «.*»/,'')+' '+w.a.split(' y ')[0]))}" target="_blank" rel="noopener">Buscar otras versiones</a>`:'';
  $('sph').style.display=w&&w.k!=='perdido'?'flex':'none';$('unphoto').style.display=w&&w.custom?'':'none';
  $('spos').textContent=(cur+1)+' / '+stops.length;$('sheet').scrollTop=0}
$('more').onclick=()=>{fillSheet();$('sheet').hidden=false;$('sclose').focus()};
$('sclose').onclick=$('sgo').onclick=()=>{$('sheet').hidden=true};
$('snext').onclick=()=>toStop(cur+1);$('sprev').onclick=()=>toStop(cur-1);
$('sthumb').onclick=()=>openViewer();

/* ---------- VISOR ---------- */
let VD=null,VI=-1;
function fitV(){if($('viewer').hidden)return;const im=$('vimg'),st2=$('vstage').getBoundingClientRect(),r=(im.naturalWidth||4)/(im.naturalHeight||3);
  let w=st2.width-24,h=w/r;if(h>st2.height-24){h=st2.height-24;w=h*r}const b=$('vbox');b.style.width=w+'px';b.style.height=h+'px';b.style.left=(st2.width-w)/2+'px';b.style.top=(st2.height-h)/2+'px';focusV(VI,true)}
function focusV(k,inst){VI=k;const b=$('vbox');document.querySelectorAll('#vchips button,#vhs button').forEach(x=>x.classList.toggle('on',+x.dataset.k===k));
  if(k<0||!VD){b.style.transform='';$('vtxt').innerHTML=VD?'Toca un punto o un detalle para acercarte a él.':'';return}
  const [x,y,t,d]=VD[k],z=2.6,w=b.offsetWidth,h=b.offsetHeight,st2=$('vstage').getBoundingClientRect(),bl=b.offsetLeft,bt=b.offsetTop;
  const cl=(v,lo,hi)=>lo>hi?(lo+hi)/2:Math.min(hi,Math.max(lo,v));const tx=cl(st2.width/2-bl-x*w*z,st2.width-bl-w*z,-bl),ty=cl(st2.height/2-bt-y*h*z,st2.height-bt-h*z,-bt);b.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;
  document.querySelectorAll('#vhs button').forEach(x2=>x2.style.transform=`scale(${1/z})`);
  $('vtxt').innerHTML='<b>'+esc(t)+'</b><br>'+esc(d);const c=document.querySelector('#vchips button.on');if(c)c.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}
function openViewer(){const s=stops[cur];if(s.type!=='work')return;const w=works[s.i];
  if(w.full)$('vimg').src=w.full;else try{$('vimg').src=w.mesh.material.map.image.toDataURL('image/jpeg',.92)}catch(e){return}
  VD=DETAILS[w.id]||null;VI=-1;$('viewer').classList.toggle('det',!!VD);$('vdet').hidden=!VD;
  $('vcap').innerHTML=`<b>${esc(w.t)}</b>${esc(meta(w))}`;
  $('vhs').innerHTML=VD?VD.map((p,k)=>`<button data-k="${k}" style="left:${p[0]*100}%;top:${p[1]*100}%" aria-label="${esc(p[2])}">${k+1}</button>`).join(''):'';
  $('vchips').innerHTML=VD?VD.map((p,k)=>`<button data-k="${k}">${k+1}. ${esc(p[2])}</button>`).join(''):'';
  document.querySelectorAll('#vhs button,#vchips button').forEach(b=>b.onclick=ev=>{ev.stopPropagation();focusV(+b.dataset.k===VI?-1:+b.dataset.k)});
  $('vbox').style.transform='';$('viewer').hidden=false;const im=$('vimg');if(im.complete)fitV();else im.onload=fitV;if(VD)setTimeout(()=>{if(VI<0&&!$('viewer').hidden)focusV(0)},900)}
addEventListener('resize',fitV);
$('vall').onclick=()=>focusV(-1);
$('big').onclick=openViewer;
$('vimg').onclick=()=>{if(VD)return focusV(-1);const b=$('vbox');b.style.transform=b.style.transform?'':'scale(2)';b.style.transformOrigin='50% 50%'};
$('vclose').onclick=()=>{$('viewer').hidden=true};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('viewer').hidden)$('viewer').hidden=true;else closeAll()}
  if(!$('viewer').hidden)return;if(e.key==='ArrowRight')toStop(cur+1);if(e.key==='ArrowLeft')toStop(cur-1)});

/* ---------- LISTA ---------- */
{let h='',last='';stops.forEach((s,k)=>{if(s.g!==last){h+=`<h3>${esc(s.g)}</h3>`;last=s.g}const d=info(s);
  h+=`<button class="it" data-k="${k}">${esc(d.t)}${s.type==='work'?`<span>${esc(d.a)}</span>`:''}</button>`});
 $('li').innerHTML=h;$('li').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('list').hidden=true;toStop(+b.dataset.k)}}

/* ---------- IMÁGENES REALES ---------- */
let db=null;
try{const rq=indexedDB.open('salon-reinos',1);rq.onupgradeneeded=()=>rq.result.createObjectStore('img');rq.onsuccess=()=>{db=rq.result;loadSaved()};rq.onerror=()=>{}}catch(e){}
function loadSaved(){try{const tx=db.transaction('img').objectStore('img').openCursor();tx.onsuccess=()=>{const cu=tx.result;if(!cu)return;const i=works.findIndex(w=>w.id===cu.key);if(i>=0)applyImg(i,cu.value);cu.continue()}}catch(e){}}
function saveImg(id,b){try{db&&db.transaction('img','readwrite').objectStore('img').put(b,id)}catch(e){}}
function delImg(id){try{db&&db.transaction('img','readwrite').objectStore('img').delete(id)}catch(e){}}
/* bundled=true: imagen incluida en img/<id>.jpg (no cuenta como subida por el usuario).
   w.full guarda la imagen original completa para el visor, la lupa y «entrar en el cuadro». */
function applyImg(i,b,bundled){const w=works[i],u=URL.createObjectURL(b),im=new Image();im.onload=()=>{
  const W=1024,Hh=Math.round(W*w.h/w.w),c=canv(W,Hh),g=c.getContext('2d'),s=Math.max(W/im.width,Hh/im.height);
  g.drawImage(im,(W-im.width*s)/2,(Hh-im.height*s)/2,im.width*s,im.height*s);const t=tex(c);
  if(bundled){w.real=u;w.realTex=t;if(w.custom)return}else{if(w.full&&w.full!==w.real)URL.revokeObjectURL(w.full);w.custom=1}
  w.full=u;w.mesh.material.map=t;w.mesh.material.needsUpdate=true;if(stops[cur].i===i&&!$('sheet').hidden)fillSheet()};im.src=u}
$('photo').onclick=()=>$('file').click();
$('file').onchange=e=>{const f=e.target.files[0],s=stops[cur];if(!f||s.type!=='work')return;applyImg(s.i,f);saveImg(works[s.i].id,f);e.target.value=''};
$('unphoto').onclick=()=>{const s=stops[cur];if(s.type!=='work')return;const w=works[s.i];if(w.full&&w.full!==w.real)URL.revokeObjectURL(w.full);w.full=w.real||null;w.mesh.material.map=w.realTex||w.gen;w.mesh.material.needsUpdate=true;w.custom=0;delImg(w.id);fillSheet()};

/* ---------- GESTOS ---------- */
const ptr=new Map();let down=null,pinch=0,lastMove=0;const ray=new THREE.Raycaster(),v2=new THREE.Vector2();
const sens=()=>.0042*cam.fov/62;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});inert={x:0,y:0};
  if(ptr.size===1)down={x:e.clientX,y:e.clientY,t:performance.now(),moved:0};else down=null;$('hint').style.opacity=0});
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(ptr.size===2){const [a,b]=[...ptr.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);
    if(pinch){const f=pinch/d;if(st.mode==='air')st.dist=Math.max(14,Math.min(55,st.dist*f));else{cam.fov=Math.max(30,Math.min(80,cam.fov*f));cam.updateProjectionMatrix()}}pinch=d;return}
  if(down)down.moved+=Math.abs(dx)+Math.abs(dy);
  if(down&&down.moved<6)return;A=null;if(!$('card').hidden)hideCard();
  look(dx,dy);inert={x:dx,y:dy};lastMove=performance.now()});
function look(dx,dy){if(st.mode==='air'){st.az-=dx*.006;st.el=Math.max(.3,Math.min(1.45,st.el+dy*.004))}
  else{st.yaw+=dx*sens();st.pitch=Math.max(-1.1,Math.min(1.3,st.pitch+dy*sens()))}}
const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch=0;if(performance.now()-lastMove>70)inert={x:0,y:0};
  if(down&&down.moved<8&&performance.now()-down.t<500)tap(e.clientX,e.clientY);down=null};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);down=null;pinch=0});
cv.addEventListener('wheel',e=>{e.preventDefault();if(st.mode==='air')st.dist=Math.max(14,Math.min(55,st.dist*(1+e.deltaY*.001)));else{const f=new THREE.Vector3(-Math.sin(st.yaw),0,-Math.cos(st.yaw));clampIn(cam.position.addScaledVector(f,-e.deltaY*.01))}},{passive:false});
function tap(x,y){if(MAP.on)return;v2.set(x/innerWidth*2-1,-(y/innerHeight)*2+1);ray.setFromCamera(v2,cam);
  const vis=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};const hit=ray.intersectObjects([...(ERA?EPINS.filter(p=>p.visible):[]),...targets,HOLO.op>.3?holoHit:projector,floor],false).find(h=>vis(h.object)||h.object===holoHit);
  if(hit&&hit.object.userData.ei){showEraInfo(hit.object.userData.ei);return}if(!hit)return;
  if(hit.object.userData.shield){SHSEL=hit.object.userData.shield;toStop(stops.findIndex(s=>s.type==='vault'));SHSEL=hit.object.userData.shield;mapBtnFor(stops[cur]);return}
  if(hit.object.userData.place==='holo'){hideCard();playIntro();return}
  if(hit.object.userData.place){const k=stops.findIndex(s=>s.type===hit.object.userData.place);if(k>=0)toStop(k);return}
  if(hit.object.userData.i!==undefined){const k=stops.findIndex(s=>s.i===hit.object.userData.i);
    if(k===cur&&!A&&st.mode==='walk'&&cam.position.distanceTo(works[stops[k].i].center)<9.5)openViewer();else toStop(k)}
  else if(hit.object.userData.floor){const p=clampIn(hit.point.clone());p.y=EYE;
    hideCard();if(st.mode==='air'){st.mode='walk';fly(p,{yaw:angTo(p,new THREE.Vector3(0,EYE,0)).yaw,pitch:.05},1600);setBtns()}
    else{const d=new THREE.Vector3().subVectors(p,cam.position);d.y=0;const yaw=d.length()>.5?Math.atan2(-d.x,-d.z):st.yaw;fly(p,{yaw,pitch:Math.min(st.pitch,.2)})}}}

/* mando de paseo */
const mv={x:0,y:0};{const j=$('joy'),k=j.querySelector('i');let id=null;
 const set=e=>{const r=j.getBoundingClientRect();let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;const m=Math.hypot(x,y),R=40;if(m>R){x*=R/m;y*=R/m}
   k.style.transform=`translate(${x}px,${y}px)`;mv.x=x/R;mv.y=y/R};
 j.addEventListener('pointerdown',e=>{id=e.pointerId;j.setPointerCapture(id);A=null;set(e);hideCard();$('hint').style.opacity=0});
 j.addEventListener('pointermove',e=>{if(e.pointerId===id)set(e)});
 const end=e=>{if(e.pointerId!==id)return;id=null;mv.x=mv.y=0;k.style.transform=''};
 j.addEventListener('pointerup',end);j.addEventListener('pointercancel',end)}
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});

/* ---------- BUCLE ---------- */
let tPrev=performance.now();
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-tPrev)/1000);tPrev=now;
  if(A){let t=Math.min(1,(now-A.t0)/A.d);const e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    cam.position.lerpVectors(A.p0,A.p1,e);if(A.arc)cam.position.y+=Math.sin(Math.PI*e)*A.arc;st.yaw=A.y0+(A.y1-A.y0)*e;st.pitch=A.q0+(A.q1-A.q0)*e;if(t>=1)A=null}
  else{
    if(!ptr.size&&(Math.abs(inert.x)>.05||Math.abs(inert.y)>.05)){look(inert.x,inert.y);inert.x*=.9;inert.y*=.9}
    if(st.mode==='air'){cam.position.copy(orbitPos());const a=angTo(cam.position,CEN);st.yaw=a.yaw;st.pitch=a.pitch}
    else if(st.mode==='walk'){let fx=-mv.y+(keys.w?1:0)-(keys.s?1:0),sx=(keys.d?1:0)-(keys.a?1:0);
      if(Math.abs(fx)>.08||Math.abs(sx)>.08){const sp=3.2*dt;const f=new THREE.Vector3(-Math.sin(st.yaw),0,-Math.cos(st.yaw)),r=new THREE.Vector3(Math.cos(st.yaw),0,-Math.sin(st.yaw));
        cam.position.addScaledVector(f,fx*sp).addScaledVector(r,sx*sp);clampIn(cam.position);cam.position.y=EYE}
      if(Math.abs(mv.x)>.08)st.yaw-=mv.x*dt*1.7}}
  if(!MV.act&&Math.abs(offT-offC)>.5){offC+=(offT-offC)*.15;cam.setViewOffset(innerWidth,innerHeight,0,Math.round(offC),innerWidth,innerHeight)}
  holoTick(now,dt);mapTick(now);if(epBuilt){epochTick(now);cerTick(now)}dust.position.y=Math.sin(now*.0003)*.15;dust.position.x=Math.sin(now*.0002)*.3;
  cam.rotation.set(st.pitch,st.yaw,0);R.render(S,cam)}

addEventListener('resize',()=>{frame();offC=-1});

/* ---------- ÉPOCAS ---------- */
function fillEra(n){const e=EPOCHS[n];$('ed').hidden=true;$('ek').textContent=e.kk;$('et').textContent=e.t;$('ep').innerHTML=(n?'<p class="tip">Toca los números dorados de la sala para ver los detalles de esta época.</p>':'')+e.p.map(t=>'<p>'+t+'</p>').join('');
  document.querySelectorAll('#epo .tl button').forEach(b=>b.classList.toggle('on',+b.dataset.e===n))}
function setEra(n,quiet){if(quiet){applyEra(n);fillEra(n);return}if(n===ERA){fillEra(n);return}
  const f=$('flash');$('fy').textContent=EPOCHS[n].y;f.classList.add('on');
  setTimeout(()=>{applyEra(n);fillEra(n);if(narr)endIntro();
    st.mode='walk';A=null;cam.position.set(L/2-1.3,3.4,0);st.yaw=Math.PI/2;st.pitch=-.2;
    setTimeout(()=>{f.classList.remove('on');fly(new THREE.Vector3([-L/2+9,7,-L/2+9,1.2,-L/2+10][n],EYE+.2,0),{yaw:n===2?-Math.PI/2:Math.PI/2,pitch:[-.02,-.14,-.02,-.12,.02][n]},4200)},650)},380)}
function showEraInfo(ei){const [t,d]=EINFO[ei.n][ei.k];const p=$('epo');closeAll();hideCard();p.hidden=false;fillEra(ERA);$('ed').innerHTML='<b>'+(ei.k+1)+'. '+esc(t)+'</b><p>'+esc(d)+'</p>';$('ed').hidden=false;p.querySelector('.eb').scrollTop=0}
$('bEpo').onclick=()=>{const p=$('epo');if(!p.hidden){p.hidden=true;return}closeAll();hideCard();p.hidden=false;fillEra(ERA)};
$('epx').onclick=()=>{$('epo').hidden=true};
document.querySelectorAll('#epo .tl button').forEach(b=>b.onclick=()=>setEra(+b.dataset.e));

/* ---------- ENTRAR EN EL CUADRO ---------- */
let IN=null;
function enterPainting(){const s=stops[cur];if(s.type!=='work')return;const w=works[s.i];let url=w.full;if(!url)try{url=w.mesh.material.map.image.toDataURL('image/jpeg',.9)}catch(e){return}
  const L3=$('layers');L3.innerHTML='';
  const M=[null,'linear-gradient(to bottom,transparent 34%,#000 50%)','linear-gradient(to bottom,transparent 62%,#000 76%)'];
  const els=M.map((m,k)=>{const d=document.createElement('div');d.style.backgroundImage=`url(${url})`;if(m){d.style.webkitMaskImage=m;d.style.maskImage=m}L3.appendChild(d);return d});
  const D=DETAILS[w.id]||[];const steps=[{x:.5,y:.5,z:1,t:w.t,d:w.lead}].concat(D.map(p=>({x:p[0],y:p[1],z:1.9,t:p[2],d:p[3]})));
  IN={els,steps,k:0,t0:performance.now(),px:0,py:0,cx:.5,cy:.5,cz:1,auto:true,w};$('inK').textContent=w.a+' · '+w.f;
  $('inside').hidden=false;$('viewer').hidden=true;inStep(0);requestAnimationFrame(inLoop)}
function inStep(k){if(!IN)return;IN.k=(k+IN.steps.length)%IN.steps.length;const s=IN.steps[IN.k];$('inT').textContent=s.t;const p=$('inD');p.classList.remove('on');setTimeout(()=>{p.textContent=s.d;p.classList.add('on')},250);
  $('inPos').textContent=(IN.k+1)+' / '+IN.steps.length+(IN.steps.length>1?' · avanza solo':'');IN.t0=performance.now()}
function inLoop(now){if(!IN||$('inside').hidden){IN=null;return}requestAnimationFrame(inLoop);
  const s=IN.steps[IN.k],e=.035;IN.cx+=(s.x-IN.cx)*e;IN.cy+=(s.y-IN.cy)*e;IN.cz+=(s.z-IN.cz)*e;
  const t=now/1000,dr=Math.sin(t*.25)*.5,dz=1+.04*Math.sin(t*.18);
  if(IN.auto&&IN.steps.length>1&&now-IN.t0>11000)inStep(IN.k+1);
  const W=innerWidth,H=innerHeight;IN.els.forEach((el,i)=>{const depth=[0,1,2][i],z=IN.cz*dz*(1+depth*.05);
    const ox=(.5-IN.cx)*W*z*.9+(IN.px+dr*.4)*(8+depth*22),oy=(.5-IN.cy)*H*z*.9+(IN.py)*(6+depth*16);
    el.style.transform=`translate(${ox}px,${oy}px) scale(${z})`})}
$('vin').onclick=enterPainting;
$('inx').onclick=()=>{$('inside').hidden=true;IN=null};
$('inNext').onclick=()=>{if(IN){IN.auto=false;inStep(IN.k+1)}};$('inPrev').onclick=()=>{if(IN){IN.auto=false;inStep(IN.k-1)}};
$('inside').addEventListener('pointermove',e=>{if(IN){IN.px=(e.clientX/innerWidth-.5)*-2;IN.py=(e.clientY/innerHeight-.5)*-2}});
addEventListener('deviceorientation',e=>{if(IN&&e.gamma!=null){IN.px=Math.max(-1,Math.min(1,-e.gamma/25));IN.py=Math.max(-1,Math.min(1,-(e.beta-45)/25))}});
/* imágenes reales incluidas en la página (img/<id>.jpg) */
function loadBundled(){works.forEach((w,i)=>{if(w.k==='perdido')return;fetch('img/'+w.id+'.jpg').then(r=>r.ok?r.blob():null).then(b=>{if(b&&b.size>1000&&/^image\//.test(b.type))applyImg(i,b,true)}).catch(()=>{})})}
const fontsReady=Promise.race([document.fonts?document.fonts.load('700 30px Cinzel').then(()=>document.fonts.ready):Promise.resolve(),new Promise(r=>setTimeout(r,2500))]);

/* ---------- INTRODUCCIÓN DEL REY ---------- */
const LINES=[
 'Bienvenido a mi palacio del Buen Retiro. Soy Felipe IV, rey de las Españas desde 1621.',
 'Mi valido, el conde-duque de Olivares, levantó este palacio a las afueras de Madrid. Y esta es su sala más importante: el Salón de Reinos.',
 'Aquí recibo a los embajadores y celebro las grandes ceremonias. Pero también es teatro: desde ese balcón de hierro, la corte contempla las comedias.',
 'En las paredes largas cuelgan doce victorias de mi reinado, de Breda a Bahía, de Cádiz al Rin, pintadas a la vez por los mejores pintores de mi corte.',
 'Sobre las ventanas, los trabajos de Hércules, de Francisco de Zurbarán. Hércules es el héroe del que mi linaje dice descender.',
 'En los extremos, mi familia a caballo: mis padres, la reina, mi hijo Baltasar Carlos y yo mismo, casi todos de mano de mi pintor, Diego Velázquez.',
 'Y arriba, en la bóveda, los escudos de los veinticuatro reinos que gobierno, de Castilla y Aragón a México y el Perú.',
 'Todo aquí cuenta lo mismo: una monarquía invencible. Toca cualquier obra y descubrirás su historia.'];
const synth=window.speechSynthesis||null;let voz=true,voice=null,narr=null;const au=new Audio();au.preload='auto';
function pickVoice(){if(!synth)return;const vs=synth.getVoices().filter(v=>/^es/i.test(v.lang));
  voice=vs.find(v=>/es-ES/i.test(v.lang)&&/jorge|pablo|alvaro|álvaro|diego|enrique|carlos|male|hombre/i.test(v.name))||vs.find(v=>/es-ES/i.test(v.lang))||vs[0]||null}
if(synth){pickVoice();synth.onvoiceschanged=pickVoice}
function setVoz(on){voz=on;$('voz').textContent=on?'Voz: sí':'Voz: no';if(!on){if(synth)synth.cancel();au.pause()}}
function playIntro(){endIntro(true);const run={i:-1,timer:0};narr=run;closeAll();$('subs').hidden=false;$('hint').style.opacity=0;HOLO.target=1;HOLO.glitch=1;frame();
  const next=()=>{if(narr!==run)return;clearTimeout(run.timer);run.i++;if(run.i>=LINES.length){endIntro();return}
    const t=LINES[run.i];$('subt').textContent=t;frame();const words=t.split(' ').length,base=Math.max(3600,words*400);
    if(voz&&VOICE[run.i]){let done=false;const go=()=>{if(done)return;done=true;run.timer=setTimeout(next,380)};
      const fb=()=>{if(done)return;done=true;VOICE.length=0;run.i--;next()};
      try{au.onended=go;au.onerror=fb;au.src=VOICE[run.i];au.currentTime=0;const p=au.play();if(p&&p.catch)p.catch(fb);run.timer=setTimeout(go,20000)}catch(e){fb()}}
    else if(voz&&synth){try{synth.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';if(voice)u.voice=voice;u.rate=.95;u.pitch=.82;
        let done=false;const t0=performance.now(),go=()=>{if(done)return;done=true;run.timer=setTimeout(next,Math.max(450,words*300-(performance.now()-t0)))};u.onend=go;u.onerror=go;synth.speak(u);run.timer=setTimeout(go,words*650+4000)}catch(e){run.timer=setTimeout(next,base)}}
    else run.timer=setTimeout(next,base)};
  run.timer=setTimeout(next,900)}
function endIntro(silent){const run=narr;narr=null;if(run)clearTimeout(run.timer);if(synth)synth.cancel();au.pause();au.onended=au.onerror=null;if(silent)return;
  HOLO.target=0;$('subs').hidden=true;frame();$('hint').textContent='Toca una obra para ver su historia';$('hint').style.opacity=1;setTimeout(()=>{$('hint').style.opacity=0},8000)}
$('skip').onclick=()=>endIntro();$('voz').onclick=()=>setVoz(!voz);
$('vozOn').onchange=e=>setVoz(e.target.checked);

fontsReady.then(()=>{build();requestAnimationFrame(loop);setTimeout(loadBundled,400);
  const hk=stops.findIndex(s=>hid(s)===location.hash.slice(1));
  addEventListener('hashchange',()=>{const k=stops.findIndex(s=>hid(s)===location.hash.slice(1));if(k>=0&&k!==cur)toStop(k)});
  if(hk>0){$('load').remove();introDur=0;cam.position.set(L/2-2.4,EYE,0);st.pitch=.05;toStop(hk);return}
  $('hint').style.opacity=0;$('load').classList.add('ready');$('lt').textContent='Salón de Reinos';$('ls').textContent='Palacio del Buen Retiro, Madrid · 1635';$('entry').hidden=false;$('enter').focus();
  $('enter').onclick=()=>{setVoz($('vozOn').checked);if(voz&&VOICE[0]){try{au.src=VOICE[0];au.muted=true;const p=au.play();const un=()=>{au.pause();au.muted=false;au.currentTime=0};if(p&&p.then)p.then(un,()=>{au.muted=false});else un()}catch(e){}}if(synth&&voz){try{const w=new SpeechSynthesisUtterance(' ');w.volume=0;synth.speak(w)}catch(e){}}
    $('load').remove();toStop(0,false);setTimeout(playIntro,1800)}});
}
// Netlify (plan gratuito) inserta una insignia fija abajo a la derecha: se deja sitio para que no tape la barra.
{const r=document.documentElement,fit=()=>{const f=document.getElementById('nl-badge-frame'),q=f&&getComputedStyle(f).display!=='none'?f.getBoundingClientRect():null;
  r.style.setProperty('--nlb',q&&q.height?Math.round(Math.min(90,innerHeight-q.top))+'px':'0px')};
 new MutationObserver(fit).observe(document.body,{childList:true,subtree:false,attributes:false});addEventListener('resize',fit);setInterval(fit,3000)}
</script>
</body>
</html>
