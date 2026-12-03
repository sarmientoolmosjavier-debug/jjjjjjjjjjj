
/* ---------- PINTURAS (evocaciones de cada composición) ---------- */
function blob(g,x,y,rx,ry,col,a){g.save();g.globalAlpha=a;const gr=g.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.restore()}
function sky(g,W,hy,r,warm){const sk=g.createLinearGradient(0,0,0,hy);sk.addColorStop(0,warm?'#6f7f93':'#5f7894');sk.addColorStop(.55,'#b9c0bb');sk.addColorStop(1,warm?'#f0d7a6':'#e9dcb8');g.fillStyle=sk;g.fillRect(0,0,W,hy+4);
  for(let i=0;i<10;i++)blob(g,r()*W,r()*hy*.75,70+r()*110,20+r()*30,'#fffaf0',.38);for(let i=0;i<5;i++)blob(g,r()*W,r()*hy*.5,80+r()*90,25+r()*25,'#5a6170',.25)}
function hills(g,W,Hh,hy,r,cols){cols.forEach((col,l)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,Hh);const y0=hy+l*Hh*.06;let ph=r()*6;for(let x=0;x<=W;x+=12)g.lineTo(x,y0-Math.sin(x*.01+ph)*9-Math.sin(x*.031+ph)*4);g.lineTo(W,Hh);g.fill()})}
function smoke(g,W,y0,y1,r,n,fire){for(let i=0;i<n;i++){const x=r()*W,y=y0+r()*(y1-y0);blob(g,x,y,30+r()*60,18+r()*30,fire&&r()<.4?'#e3a35c':'#ece6da',.45)}}
function troops(g,x0,x1,y0,y1,r,n,col){g.fillStyle=col||'#2a2019';for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),h=3+(y-y0)/(y1-y0+1)*9;g.fillRect(x,y-h,Math.max(1.5,h*.3),h);if(r()<.3){g.fillRect(x,y-h*2.2,1,h*1.3)}}}
function city(g,x,y,w,h,r,col){g.fillStyle=col||'#8a8578';g.fillRect(x,y-h*.45,w,h*.45);for(let i=0;i<5;i++){const tx=x+i*w/4-w*.04;g.fillRect(tx,y-h*.75,w*.08,h*.75)}g.fillRect(x+w*.4,y-h,w*.1,h);g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<w/6;i++)g.fillRect(x+i*6,y-h*.45,3,4)}
function ship(g,x,y,s,r){blob(g,x+s*.5,y-s*.9,s*1.2,s*.5,'#ece6da',.35);g.fillStyle='#3b2a1c';g.beginPath();g.moveTo(x-s,y-s*.15);g.lineTo(x+s*.9,y-s*.2);g.lineTo(x+s*.7,y+s*.15);g.lineTo(x-s*.8,y+s*.12);g.closePath();g.fill();g.fillRect(x-s,y-s*.35,s*.35,s*.25);
  g.strokeStyle='#2a1d14';g.lineWidth=Math.max(1,s*.04);for(const m of[-.45,.05,.5]){g.beginPath();g.moveTo(x+m*s,y-s*.15);g.lineTo(x+m*s,y-s*1.5);g.stroke();g.fillStyle='#e6dcc4';g.beginPath();g.moveTo(x+m*s-s*.3,y-s*1.32);g.quadraticCurveTo(x+m*s,y-s*1.2,x+m*s+s*.3,y-s*1.32);g.lineTo(x+m*s+s*.26,y-s*.95);g.quadraticCurveTo(x+m*s,y-s*.85,x+m*s-s*.26,y-s*.95);g.fill()}
  g.fillStyle='#b1352b';g.fillRect(x+.05*s,y-s*1.62,s*.28,s*.12)}
function sea(g,W,Hh,hy,r){const se=g.createLinearGradient(0,hy,0,Hh);se.addColorStop(0,'#7b9190');se.addColorStop(1,'#2b3d3e');g.fillStyle=se;g.fillRect(0,hy,W,Hh-hy);
  g.strokeStyle='rgba(240,240,225,.25)';g.lineWidth=2;for(let i=0;i<180;i++){const y=hy+r()*(Hh-hy),x=r()*W,l=5+r()*20*(y/Hh);g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y);g.stroke()}}
function person(g,x,y,s,o={}){g.save();g.translate(x,y);if(o.lean)g.rotate(o.lean);const coat=o.coat||'#2c2622';
  g.strokeStyle=o.legs||'#2a221d';g.lineWidth=s*.07;g.lineCap='round';g.beginPath();g.moveTo(-s*.06,-s*.45);g.lineTo(-s*.08,0);g.moveTo(s*.06,-s*.45);g.lineTo(s*.09,0);g.stroke();
  if(o.dress){g.fillStyle=coat;g.beginPath();g.moveTo(-s*.12,-s*.72);g.lineTo(s*.12,-s*.72);g.lineTo(s*.22,0);g.lineTo(-s*.22,0);g.fill()}
  g.fillStyle=coat;g.beginPath();g.moveTo(-s*.13,-s*.82);g.lineTo(s*.13,-s*.82);g.lineTo(s*.11,-s*.42);g.lineTo(-s*.11,-s*.42);g.fill();
  if(o.sash){g.strokeStyle=o.sash;g.lineWidth=s*.05;g.beginPath();g.moveTo(-s*.12,-s*.78);g.lineTo(s*.11,-s*.5);g.stroke()}
  if(o.collar){g.fillStyle='#efe9dc';g.beginPath();g.ellipse(0,-s*.83,s*.1,s*.03,0,0,7);g.fill()}
  g.fillStyle=o.skin||'#d6ad85';g.beginPath();g.arc(0,-s*.9,s*.065,0,7);g.fill();
  if(o.hat!==false){g.fillStyle='#1b1714';g.beginPath();g.ellipse(0,-s*.96,s*.11,s*.025,0,0,7);g.fill();g.fillRect(-s*.05,-s*1.02,s*.1,s*.06)}
  if(o.arm){g.strokeStyle=coat;g.lineWidth=s*.05;g.beginPath();g.moveTo(s*.1,-s*.75);g.lineTo(s*.1+o.arm[0]*s,-s*.75+o.arm[1]*s);g.stroke()}
  if(o.pike){g.strokeStyle='#2a1f19';g.lineWidth=Math.max(1,s*.02);g.beginPath();g.moveTo(s*.14,-s*.1);g.lineTo(s*.18,-s*2.2);g.stroke()}
  g.restore()}
function horse(g,x,y,s,o){g.save();g.filter='blur(.7px)';g.translate(x,y);g.scale(o.flip?-s:s,s);g.lineCap='round';g.lineJoin='round';const c=o.col||'#4a3021',dk=o.dk||'#2a1a10';
  const leg=(pts,w)=>{g.strokeStyle=dk;g.lineWidth=w;g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);g.stroke();const e=pts[pts.length-1];g.fillStyle='#1a120c';g.beginPath();g.ellipse(e[0],e[1],.035,.02,0,0,7);g.fill()};
  if(o.pose==='walk'){
    leg([[-.3,-.55],[-.33,-.3],[-.3,0]],.065);leg([[.28,-.58],[.3,-.3],[.29,0]],.065);
    g.fillStyle=c;g.beginPath();g.ellipse(0,-.62,.45,.19,0,0,7);g.fill();
    g.beginPath();g.moveTo(.26,-.72);g.quadraticCurveTo(.32,-.95,.44,-1.03);g.lineTo(.52,-1.0);g.quadraticCurveTo(.47,-.82,.44,-.62);g.closePath();g.fill();
    g.beginPath();g.moveTo(.42,-1.02);g.lineTo(.5,-1.08);g.quadraticCurveTo(.62,-.98,.68,-.88);g.lineTo(.63,-.83);g.quadraticCurveTo(.55,-.88,.47,-.9);g.closePath();g.fill();
    leg([[-.18,-.55],[-.16,-.3],[-.2,0]],.06);leg([[.36,-.58],[.46,-.38],[.4,-.2]],.06);
    g.strokeStyle=dk;g.lineWidth=.06;g.beginPath();g.moveTo(-.42,-.65);g.quadraticCurveTo(-.55,-.45,-.48,-.15);g.stroke()
  }else{
    leg([[-.22,-.42],[-.29,-.22],[-.2,0]],.07);
    g.fillStyle=c;g.save();g.translate(.02,-.6);g.rotate(-.42);g.beginPath();g.ellipse(0,0,.43,.19,0,0,7);g.fill();g.restore();
    g.beginPath();g.moveTo(.2,-.72);g.quadraticCurveTo(.26,-1.0,.42,-1.13);g.lineTo(.5,-1.08);g.quadraticCurveTo(.46,-.9,.42,-.74);g.closePath();g.fill();
    g.beginPath();g.moveTo(.38,-1.12);g.lineTo(.48,-1.2);g.quadraticCurveTo(.6,-1.1,.68,-1.0);g.lineTo(.63,-.95);g.quadraticCurveTo(.55,-.98,.47,-1.0);g.closePath();g.fill();
    g.beginPath();g.moveTo(.43,-1.17);g.lineTo(.45,-1.26);g.lineTo(.48,-1.16);g.fill();
    leg([[-.08,-.42],[-.1,-.2],[-.02,0]],.07);leg([[.3,-.78],[.48,-.86],[.5,-.66]],.06);leg([[.25,-.72],[.42,-.74],[.42,-.56]],.06);
    g.strokeStyle=dk;g.lineWidth=.07;g.beginPath();g.moveTo(-.36,-.48);g.quadraticCurveTo(-.58,-.42,-.5,-.1);g.stroke();
    g.strokeStyle=dk;g.lineWidth=.025;for(let i=0;i<6;i++){g.beginPath();g.moveTo(.27+i*.025,-.8-i*.055);g.lineTo(.2+i*.025,-.78-i*.05);g.stroke()}}
  if(o.blanket){g.fillStyle=o.blanket;g.beginPath();g.ellipse(-.02,-.6,.36,.2,o.pose==='walk'?0:-.42,0,7);g.fill();g.strokeStyle='#d8ae4a';g.lineWidth=.02;g.stroke()}
  g.save();g.globalCompositeOperation='source-atop';const hl=g.createRadialGradient(-.05,-.75,.02,-.05,-.6,.5);hl.addColorStop(0,'rgba(255,240,210,.35)');hl.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=hl;g.restore();
  const ri=o.rider;if(ri){const ty=o.pose==='walk'?-.8:-.78;
    if(ri.dress){g.fillStyle=ri.coat;g.beginPath();g.moveTo(-.12,ty-.02);g.lineTo(.1,ty-.02);g.quadraticCurveTo(.22,-.5,.16,-.32);g.lineTo(-.22,-.3);g.quadraticCurveTo(-.2,-.55,-.12,ty-.02);g.fill();g.strokeStyle='#d8ae4a';g.lineWidth=.012;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-.18+i*.08,-.33);g.lineTo(-.1+i*.05,ty);g.stroke()}}
    else{g.strokeStyle=ri.coat;g.lineWidth=.06;g.beginPath();g.moveTo(.0,ty);g.lineTo(.1,ty+.18);g.stroke();g.fillStyle='#1a120c';g.fillRect(.07,ty+.16,.07,.05)}
    g.fillStyle=ri.coat;g.beginPath();g.moveTo(-.07,ty);g.lineTo(.08,ty);g.lineTo(.07,ty-.34);g.lineTo(-.06,ty-.34);g.fill();
    if(ri.armor){g.fillStyle='rgba(200,200,210,.35)';g.fillRect(-.05,ty-.32,.1,.2)}
    g.strokeStyle=ri.sash||'#c9524a';g.lineWidth=.035;g.beginPath();g.moveTo(-.06,ty-.3);g.lineTo(.07,ty-.06);g.stroke();
    g.fillStyle='#efe9dc';g.beginPath();g.ellipse(0,ty-.35,.06,.018,0,0,7);g.fill();
    g.fillStyle='#d9b38c';g.beginPath();g.arc(.005,ty-.41,.05,0,7);g.fill();
    g.fillStyle='#1d1a18';g.beginPath();g.ellipse(.005,ty-.46,.11,.022,0,0,7);g.fill();g.fillRect(-.04,ty-.52,.09,.06);
    if(ri.feather){g.fillStyle='#f3efe6';g.beginPath();g.ellipse(-.06,ty-.52,.06,.02,-.4,0,7);g.fill()}
    g.strokeStyle=ri.coat;g.lineWidth=.04;g.beginPath();g.moveTo(.06,ty-.27);g.lineTo(.2,ty-.2);g.stroke();
    if(ri.baton){g.strokeStyle='#d8c08a';g.lineWidth=.02;g.beginPath();g.moveTo(.2,ty-.2);g.lineTo(.32,ty-.27);g.stroke()}}
  g.restore()}
function commander(g,W,Hh,side,r,o={}){const x=side<0?W*.2:W*.8,y=Hh*.97,s=Hh*.5;
  for(let i=0;i<3;i++)person(g,x+side*(-.18-i*.1)*W,Hh*.97,Hh*.34,{coat:['#3a2e28','#4b3a2c','#2e2a2c'][i],sash:i?'#b1352b':null,collar:1});
  horse(g,x,y,s,{pose:o.walk?'walk':'levade',flip:side>0,col:o.col||'#5a3a22',rider:{coat:'#2a282c',sash:'#c9524a',armor:1,baton:1}})}
function ground(g,W,Hh,y0,r){const gr=g.createLinearGradient(0,y0,0,Hh);gr.addColorStop(0,'#6b5a3a');gr.addColorStop(1,'#3a2c1c');g.fillStyle=gr;g.beginPath();g.moveTo(0,Hh);let ph=r()*5;for(let x=0;x<=W;x+=14)g.lineTo(x,y0-Math.sin(x*.012+ph)*10);g.lineTo(W,Hh);g.fill()}

function battleScene(g,W,Hh,w,r){const id=w.id;
  if(id==='breda'){const hy=Hh*.46;sky(g,W,hy,r,1);hills(g,W,Hh,hy,r,['#8fa1ad','#7f8a73','#9c8a5a']);smoke(g,W,hy-30,hy+40,r,16,1);troops(g,W*.05,W*.9,hy+8,hy+60,r,160);city(g,W*.18,hy+8,W*.18,30,r);
    ground(g,W,Hh,Hh*.66,r);
    for(let i=0;i<6;i++)person(g,W*(.05+i*.065),Hh*.98,Hh*.4,{coat:['#d8c9a0','#8a7a5a','#c7b48a','#6e5f48','#e4d6b4','#9a8662'][i],hat:i%2==0,pike:i==1||i==4});
    person(g,W*.44,Hh*.98,Hh*.42,{coat:'#7d6a4a',lean:.22,collar:1});
    g.fillStyle='#d8ae4a';g.fillRect(W*.5,Hh*.68,W*.02,Hh*.018);
    person(g,W*.55,Hh*.98,Hh*.44,{coat:'#26242a',sash:'#d97a6e',collar:1,arm:[-.2,.06]});
    horse(g,W*1.0,Hh*1.02,Hh*.62,{pose:'walk',flip:1,col:'#6a4428'});
    for(let i=0;i<7;i++)person(g,W*(.64+i*.05),Hh*.98,Hh*.42,{coat:['#2a2422','#3a2e26','#1f1d1c','#46382a','#2c2a28','#3a302a','#262220'][i],sash:i%3==0?'#b1352b':null});
    g.strokeStyle='#241a14';for(let i=0;i<30;i++){const x=W*(.6+r()*.38);g.lineWidth=2;g.beginPath();g.moveTo(x,Hh*.8);g.lineTo(x+(r()-.5)*6,Hh*(.04+r()*.08));g.stroke()}
    return}
  if(id==='bahia'){const hy=Hh*.5;sky(g,W,hy,r);sea(g,W,Hh,hy,r);for(let i=0;i<7;i++)ship(g,W*(.1+r()*.5),hy+12+r()*30,10+r()*14,r);city(g,W*.02,hy+4,W*.14,24,r,'#b8aa88');
    ground(g,W,Hh,Hh*.7,r);
    const tx=W*.62,ty=Hh*.18,tw=W*.32,th=Hh*.44;g.fillStyle='#6b3a2a';g.fillRect(tx,ty,tw,th);g.strokeStyle='#d8ae4a';g.lineWidth=6;g.strokeRect(tx+4,ty+4,tw-8,th-8);
    g.fillStyle='#9a7a4a';g.fillRect(tx+12,ty+12,tw-24,th-24);person(g,tx+tw*.5,ty+th*.85,th*.55,{coat:'#2a2622',sash:'#c9524a',collar:1});person(g,tx+tw*.25,ty+th*.85,th*.5,{coat:'#c9b27a',hat:false});person(g,tx+tw*.75,ty+th*.85,th*.5,{coat:'#1f1c1a',collar:1});
    g.strokeStyle='#4a7a3a';g.lineWidth=4;g.beginPath();g.arc(tx+tw*.5,ty+th*.32,10,0,7);g.stroke();
    person(g,W*.56,Hh*.97,Hh*.46,{coat:'#3a3030',sash:'#c9524a',collar:1,arm:[.18,-.12]});
    person(g,W*.12,Hh*.99,Hh*.3,{coat:'#efe4cc',dress:1,hat:false,lean:.3});person(g,W*.26,Hh*.99,Hh*.33,{coat:'#d98f7a',dress:1,hat:false,lean:-.2});
    g.fillStyle='#c9b9a0';g.beginPath();g.ellipse(W*.2,Hh*.93,W*.1,Hh*.035,0,0,7);g.fill();g.fillStyle='#d6ad85';g.beginPath();g.arc(W*.11,Hh*.91,Hh*.025,0,7);g.fill();
    for(let i=0;i<4;i++)person(g,W*(.32+i*.05),Hh*.96,Hh*.36,{coat:['#5a4a3a','#3a3530','#7a6648','#2e2a28'][i],pike:i%2==0});return}
  if(id==='cadiz'){const hy=Hh*.5;sky(g,W,hy,r);sea(g,W,Hh,hy,r);g.fillStyle='#b0a17c';g.beginPath();g.moveTo(W*.45,hy+18);g.quadraticCurveTo(W*.75,hy+6,W,hy+14);g.lineTo(W,hy+24);g.lineTo(W*.45,hy+24);g.fill();city(g,W*.8,hy+16,W*.12,22,r,'#9a9080');
    for(let i=0;i<9;i++)ship(g,W*(.42+r()*.55),hy+26+r()*40,9+r()*13,r);smoke(g,W,hy+10,hy+50,r,8);
    ground(g,W,Hh,Hh*.7,r);g.fillStyle='#4a2a1e';g.fillRect(W*.1,Hh*.8,W*.08,Hh*.17);
    person(g,W*.14,Hh*.9,Hh*.34,{coat:'#26242a',sash:'#c9524a',collar:1,arm:[.2,0]});
    for(let i=0;i<5;i++)person(g,W*(.24+i*.06),Hh*.98,Hh*.42,{coat:['#3a2e28','#5a4630','#2c2a2c','#6b5638','#33302c'][i],collar:1,sash:i==1?'#b1352b':null});return}
  if(id==='genova'){const hy=Hh*.52;sky(g,W,hy,r);sea(g,W,Hh,hy,r);for(let i=0;i<8;i++)ship(g,W*(.45+r()*.5),hy+10+r()*34,10+r()*14,r);
    g.fillStyle='#b9ab8c';g.fillRect(0,Hh*.16,W*.3,Hh*.84);g.fillStyle='#4a3a2a';g.beginPath();g.moveTo(W*.08,Hh);g.lineTo(W*.08,Hh*.5);g.arc(W*.16,Hh*.5,W*.08,Math.PI,0);g.lineTo(W*.24,Hh);g.fill();
    g.fillStyle='#a89a7c';for(let i=0;i<4;i++)g.fillRect(i*W*.08,Hh*.12,W*.05,Hh*.05);ground(g,W,Hh,Hh*.78,r);
    person(g,W*.2,Hh*.98,Hh*.44,{coat:'#a8282a',dress:1,collar:1});person(g,W*.12,Hh*.98,Hh*.4,{coat:'#3a2a2a',dress:1});
    person(g,W*.42,Hh*.98,Hh*.46,{coat:'#26242a',sash:'#c9524a',collar:1,arm:[-.18,-.02]});for(let i=0;i<4;i++)person(g,W*(.5+i*.06),Hh*.98,Hh*.4,{coat:['#3a2e28','#5a4630','#2c2a2c','#6b5638'][i],collar:1});return}
  const sea0=w.k==='mar',side=['fleurus','rheinfelden','sancristobal'].includes(id)?1:-1;const hy=Hh*(sea0?.5:.42);
  sky(g,W,hy,r);if(sea0){sea(g,W,Hh,hy,r);for(let i=0;i<7;i++)ship(g,W*(.3+r()*.65)*(side<0?1:.7),hy+10+r()*36,9+r()*13,r);
    g.fillStyle='#9c9070';g.beginPath();g.moveTo(side<0?W*.6:0,hy+10);g.quadraticCurveTo(W*.75,hy-20,side<0?W:W*.4,hy+6);g.lineTo(side<0?W:W*.4,hy+12);g.fill();city(g,side<0?W*.72:W*.15,hy+4,W*.16,30,r,'#a9a088')}
  else{hills(g,W,Hh,hy,r,['#8fa1ad','#7f8a73','#a08c5c']);if(w.lake){g.fillStyle='rgba(160,185,195,.95)';g.beginPath();g.ellipse(W*.6,hy+18,W*.3,12,0,0,7);g.fill()}
    if(id!=='fleurus'){city(g,side<0?W*.55:W*.2,hy+16,W*.22,36,r);if(['rheinfelden','brisach'].includes(id)){g.strokeStyle='rgba(150,180,195,.9)';g.lineWidth=10;g.beginPath();g.moveTo(0,hy+32);g.quadraticCurveTo(W*.5,hy+22,W,hy+36);g.stroke()}}
    troops(g,W*.05,W*.95,hy+12,hy+Hh*.2,r,id==='fleurus'?320:200);smoke(g,W,hy,hy+Hh*.18,r,14);}
  ground(g,W,Hh,Hh*.72,r);commander(g,W,Hh,side,r,{col:['#5a3a22','#d9cbb4','#3a2a1c'][Math.floor(r()*3)]});
  if(id==='juliers'){person(g,W*.42,Hh*.98,Hh*.36,{coat:'#8a7a5a',lean:.35,collar:1});g.fillStyle='#d8ae4a';g.fillRect(W*.36,Hh*.78,W*.02,Hh*.015)}}

function herculesScene(g,W,Hh,w,r){g.fillStyle='#1a120c';g.fillRect(0,0,W,Hh);blob(g,W*.42,Hh*.45,W*.55,Hh*.6,'#6e4a2a',.85);
  if(w.id==='h1'){g.fillStyle='#4a3a2a';g.beginPath();g.moveTo(0,Hh);g.lineTo(W*.05,Hh*.2);g.lineTo(W*.3,Hh*.35);g.lineTo(W*.32,Hh);g.fill();g.beginPath();g.moveTo(W,Hh);g.lineTo(W*.95,Hh*.25);g.lineTo(W*.68,Hh*.4);g.lineTo(W*.66,Hh);g.fill();g.fillStyle='#4f6b72';g.fillRect(W*.32,Hh*.75,W*.34,Hh*.25)}
  if(w.id==='h9'){g.fillStyle='#4f6b72';g.beginPath();g.moveTo(0,Hh*.8);g.quadraticCurveTo(W*.5,Hh*.6,W,Hh*.9);g.lineTo(W,Hh);g.lineTo(0,Hh);g.fill()}
  if(w.id==='h10'){for(let i=0;i<14;i++)blob(g,W*(.2+r()*.6),Hh*(.5+r()*.5),30+r()*40,40+r()*50,i%2?'#e2672e':'#f2b24a',.7)}
  const cx=W*.48,cy=Hh*.55,s=Hh;g.save();g.translate(cx,cy);g.filter='blur(1px)';const sk='#c48f60',sd='#8a5a36';
  const limb=(a,b,wd,c)=>{g.strokeStyle=c||sk;g.lineWidth=wd;g.lineCap='round';g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
  limb([-.05*s,.12*s],[-.16*s,.44*s],.07*s,sd);limb([.05*s,.12*s],[.15*s,.44*s],.07*s);
  g.fillStyle=sk;g.beginPath();g.ellipse(0,-.02*s,.11*s,.18*s,.1,0,7);g.fill();
  g.fillStyle='#7a5530';g.beginPath();g.moveTo(-.12*s,-.18*s);g.quadraticCurveTo(-.25*s,0,-.2*s,.2*s);g.lineTo(-.08*s,.1*s);g.fill();
  g.fillStyle=sk;g.beginPath();g.arc(.02*s,-.24*s,.055*s,0,7);g.fill();
  const arms={h1:[[-.3,-.2],[.3,-.2]],h2:[[.12,-.05],[-.08,-.02]],h5:[[.25,-.15],[.2,-.05]],h7:[[-.15,-.32],[.15,-.32]]}[w.id]||[[-.22,-.3],[.24,-.12]];
  limb([-.08*s,-.15*s],[arms[0][0]*s,arms[0][1]*s],.055*s,sd);limb([.08*s,-.15*s],[arms[1][0]*s,arms[1][1]*s],.055*s);
  if(!['h1','h2','h5','h7'].includes(w.id)){g.strokeStyle='#4a3220';g.lineWidth=.035*s;g.beginPath();g.moveTo(arms[0][0]*s,arms[0][1]*s);g.lineTo((arms[0][0]-.08)*s,(arms[0][1]-.18)*s);g.stroke()}
  g.restore();
  const beast=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
  switch(w.id){case'h2':g.save();g.translate(W*.6,Hh*.6);g.scale(Hh*.35,Hh*.35);hLion(g,'#a57a3e');g.restore();break;
    case'h3':beast(W*.5,Hh*.3,W*.16,Hh*.08,'#2e241c');g.fillStyle='#efe4cc';g.fillRect(W*.64,Hh*.3,10,3);break;
    case'h4':g.strokeStyle='#3e4a2c';g.lineWidth=7;for(let i=0;i<6;i++){g.beginPath();g.moveTo(W*.78,Hh*.85);g.bezierCurveTo(W*(.85+r()*.1),Hh*.6,W*(.7+r()*.1),Hh*.4,W*(.65+i*.05),Hh*(.25+r()*.2));g.stroke();beast(W*(.65+i*.05),Hh*(.25+r()*.2),9,6,'#2e3820')}break;
    case'h5':beast(W*.72,Hh*.62,W*.2,Hh*.14,'#2a1e16');g.strokeStyle='#e8dcc0';g.lineWidth=4;g.beginPath();g.arc(W*.58,Hh*.48,14,Math.PI,0);g.stroke();break;
    case'h6':beast(W*.73,Hh*.72,W*.14,Hh*.1,'#241a14');for(let i=0;i<3;i++)beast(W*(.62+i*.07),Hh*(.55-i*.03),12,10,'#241a14');break;
    case'h7':g.strokeStyle='#b5804f';g.lineWidth=Hh*.07;g.lineCap='round';g.beginPath();g.moveTo(W*.3,Hh*.22);g.lineTo(W*.66,Hh*.2);g.stroke();beast(W*.7,Hh*.19,10,10,'#b5804f');break;
    case'h8':for(let i=0;i<3;i++){g.fillStyle='#5a4a40';g.beginPath();g.ellipse(W*(.72+i*.06),Hh*(.55+i*.04),W*.04,Hh*.16,.2,0,7);g.fill()}break;
    case'h10':break}}

function equestrianScene(g,W,Hh,w,r){const hy=Hh*.72;sky(g,W,hy,r,1);
  g.fillStyle='#8ea3b5';g.beginPath();g.moveTo(0,hy+4);let ph=r()*4;for(let x=0;x<=W;x+=10)g.lineTo(x,hy-14-Math.abs(Math.sin(x*.02+ph))*26);g.lineTo(W,hy+4);g.fill();
  if(w.id==='baltasar'){g.fillStyle='#f3f1ea';for(let x=0;x<W;x+=40){g.beginPath();g.moveTo(x,hy-14);g.lineTo(x+18,hy-36-r()*10);g.lineTo(x+36,hy-14);g.fill()}}
  const gr=g.createLinearGradient(0,hy,0,Hh);gr.addColorStop(0,'#86784e');gr.addColorStop(1,'#4a3f28');g.fillStyle=gr;g.fillRect(0,hy,W,Hh-hy);
  g.fillStyle='#3a2f20';g.beginPath();g.ellipse(W*.12,Hh*.95,W*.2,Hh*.05,0,0,7);g.fill();g.fillStyle='#4a5a32';g.beginPath();g.ellipse(W*.08,Hh*.6,W*.1,Hh*.25,0,0,7);g.fill();
  const P={felipe4:{pose:'levade',flip:1,col:'#7a4a26',ri:{coat:'#2a282c',sash:'#d97a6e',armor:1,baton:1}},
    isabel:{pose:'walk',flip:0,col:'#efe9de',dk:'#bdb4a4',bl:'#5a2a3a',ri:{coat:'#3b2a3f',dress:1,feather:1}},
    baltasar:{pose:'levade',flip:1,col:'#6a4428',ri:{coat:'#3a3a2a',sash:'#d97a6e',baton:1,feather:1}},
    felipe3:{pose:'walk',flip:0,col:'#d9d2c4',dk:'#a59c8c',ri:{coat:'#2a2a30',sash:'#c9524a',armor:1,baton:1,feather:1}},
    margarita:{pose:'walk',flip:1,col:'#5a3a22',bl:'#2a2a3a',ri:{coat:'#2b2433',dress:1,feather:1}}}[w.id];
  horse(g,W*.5,Hh*.95,Hh*.6,{pose:P.pose,flip:P.flip,col:P.col,dk:P.dk,blanket:P.bl,rider:P.ri})}

function brush(c,n,len,seed){const g=c.getContext('2d'),W=c.width,Hh=c.height,d=g.getImageData(0,0,W,Hh).data,r=rng(seed);
  for(let i=0;i<n;i++){const x=r()*W|0,y=r()*Hh|0,k=(y*W+x)*4;g.strokeStyle=`rgba(${d[k]},${d[k+1]},${d[k+2]},.6)`;g.lineWidth=1.5+r()*3;const a=(r()-.5)*1.3,l=len*(.5+r());g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}
function paint(w){const W=640,Hh=Math.round(W*w.h/w.w),c=canv(W,Hh),g=c.getContext('2d'),r=rng(w.id);
  if(w.k==='perdido'){g.fillStyle='#16110d';g.fillRect(0,0,W,Hh);g.strokeStyle='rgba(214,176,100,.35)';g.lineWidth=2;g.setLineDash([10,10]);g.strokeRect(36,36,W-72,Hh-72);g.setLineDash([]);
    g.fillStyle='#d6b064';g.textAlign='center';g.font='700 48px Cinzel, Georgia, serif';g.fillText('LIENZO',W/2,Hh/2-8);g.fillText('PERDIDO',W/2,Hh/2+50);return c}
  if(w.k==='hercules')herculesScene(g,W,Hh,w,r);else if(w.k==='ecuestre')equestrianScene(g,W,Hh,w,r);else battleScene(g,W,Hh,w,r);
  brush(c,w.k==='hercules'?1800:3200,7,w.id+'b');
  const v=g.createRadialGradient(W/2,Hh/2,Math.min(W,Hh)*.3,W/2,Hh/2,Math.max(W,Hh)*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(20,10,0,.55)');g.fillStyle=v;g.fillRect(0,0,W,Hh);
  g.globalCompositeOperation='multiply';g.fillStyle='rgba(214,180,120,.32)';g.fillRect(0,0,W,Hh);g.globalCompositeOperation='source-over';
  return c}
function plaque(w){const c=canv(512,112),g=c.getContext('2d');g.fillStyle='#e9dcbf';g.fillRect(0,0,512,112);g.strokeStyle='#b48a3c';g.lineWidth=8;g.strokeRect(4,4,504,104);
  g.fillStyle='#2a1d12';g.textAlign='center';let fs=30;const t=w.t.replace(/ \(.*\)| «.*»/,'');do{g.font=`700 ${fs}px Cinzel, Georgia, serif`;fs--}while(g.measureText(t).width>470&&fs>14);
  g.fillText(t,256,50);g.font='22px "Source Sans 3", sans-serif';g.fillStyle='#5a4630';g.fillText(w.a+' · '+w.f,256,86);return c}

const targets=[];
function build(){works.forEach((w,i)=>{
  if(w.slot!==undefined){const arr=w.wall==='N'?[...battleX].reverse():battleX;w.u=arr[w.slot];w.w=w.d?w.d[1]/100:3.6;w.h=w.d?w.d[0]/100:3.0;w.y=1.14+w.h/2}
  if(w.win!==undefined){const arr=w.wall==='N'?[...winX].reverse():winX;w.u=arr[w.win];w.w=1.53;w.h=1.33;w.y=4.98}
  if(w.k==='ecuestre'){w.u=Math.sign(w.u)*3.3;if(w.id==='baltasar'){w.u=0;w.w=1.73;w.h=2.09;w.y=4.62}else{w.w=w.ew||3.15;w.h=w.eh||3.03;w.y=1.1+w.h/2}}
  const big=w.k!=='hercules',fo=put(new THREE.Mesh(new THREE.BoxGeometry(w.w+(big?.24:.2),w.h+(big?.24:.2),.09),goldM),w.wall,w.u,w.y,.05);
  const fi=put(new THREE.Mesh(new THREE.BoxGeometry(w.w+(big?.1:.08),w.h+(big?.1:.08),.13),goldDk),w.wall,w.u,w.y,.07);
  w.gen=tex(paint(w));const pm=put(new THREE.Mesh(new THREE.PlaneGeometry(w.w,w.h),std({map:w.gen,roughness:.55,metalness:0})),w.wall,w.u,w.y,.14);
  w.mesh=pm;fo.userData.i=fi.userData.i=pm.userData.i=i;targets.push(fo,fi,pm);
  if(w.k!=='hercules'&&w.id!=='baltasar'){const pl=put(new THREE.Mesh(new THREE.PlaneGeometry(1.25,.27),std({map:tex(plaque(w)),roughness:.5})),w.wall,w.u+(w.k==='ecuestre'?0:0),w.y-w.h/2-.2,.04);pl.userData.i=i;targets.push(pl)}
  w.center=WALLS[w.wall].at(w.u,w.y,.14);w.n=WALLS[w.wall].n});
  targets.push(...balcony,...mesas,...shields,vault);loadReal()}

/* ---------- IMÁGENES REALES (img/<id>.jpg, Wikimedia Commons, dominio público) ----------
   Si la imagen existe, sustituye a la evocación como textura del lienzo; si no carga, se queda la evocación.
   La imagen se encaja «a cubrir» en el lienzo (sin deformarla) y w.real guarda su ruta para el visor y la ficha. */
function fitImg(w,im,W){const Hh=Math.round(W*w.h/w.w),c=canv(W,Hh),g=c.getContext('2d'),s=Math.max(W/im.width,Hh/im.height);
  g.drawImage(im,(W-im.width*s)/2,(Hh-im.height*s)/2,im.width*s,im.height*s);g.getImageData(0,0,1,1);return c}
function loadReal(){works.forEach(w=>{if(w.k==='perdido')return;const u='img/'+w.id+'.jpg',im=new Image();
  im.onload=()=>{try{w.realTex=tex(fitImg(w,im,w.k==='hercules'?768:1024))}catch(e){return}
    w.real=u;if(!w.custom){w.mesh.material.map=w.realTex;w.mesh.material.needsUpdate=true}onReal(w)};
  im.src=u})}
