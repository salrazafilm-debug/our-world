/* Florida lives on the ordinary Mercator map. The city art and terrain are
   independent, geographic decorations; the Miami card enters its close-up. */
var FLORIDA_CITIES=[['jacksonville','Jacksonville',30.3322,-81.6557,58,1],['orlando','Orlando',28.5383,-81.3792,73,1],['tampa','Tampa',27.9506,-82.4572,60,1],['st-petersburg','St. Petersburg',27.7676,-82.6403,50,0],['cape-canaveral','Cape Canaveral',28.3922,-80.6077,59,0],['west-palm-beach','West Palm Beach',26.7153,-80.0534,47,0],['sarasota','Sarasota',27.3364,-82.5307,43,0],['fort-myers','Fort Myers',26.6406,-81.8723,42,0],['miami','Miami',25.7617,-80.1918,102,1],['key-west','Key West',24.5551,-81.78,58,1]];
var FLORIDA_CITY_BY_ID={};FLORIDA_CITIES.forEach(function(c){FLORIDA_CITY_BY_ID[c[0]]=c;if(!LANDMARKS.some(function(l){return l[0]===c[0];}))LANDMARKS.push([c[0],c[1],c[2],c[3],'skyline','A place on our Florida map, waiting for our story here.',1]);});
var MIAMI_WORLD={visible:false,ready:false,box:null,anchor:null,scale:1};
function floridaCityBox(c){var p=proj(c[2],c[3]),a=artLoad('fl-city-'+c[0]),k=Math.max(.42,Math.min(1.45,Math.pow(2,(S.zoom-8.2)*.4))),h=Math.round(c[4]*k/2)*2,w=a.ok?h*a.img.width/a.img.height:h*1.8;
 /* Waterfront art stands inland of its geographic marker. The authored offset
    scales with the art, so panning cannot cause a new shoreline search/jump. */
 if(c[0]==='miami')p.x-=w*.47;
 return{x:p.x-w*.5,y:p.y-h*.92,w:w,h:h,p:p};}
function miamiPrepare(){
  var box=floridaCityBox(FLORIDA_CITY_BY_ID.miami),p=box.p,s=box.h/102;
  var visible=S.mode==='map'&&box.x<W+80&&box.y<H+80&&box.x+box.w>-80&&box.y+box.h>-80;
  MIAMI_WORLD={visible:visible,ready:visible&&artLoad('fl-city-miami').ok,box:box,anchor:p,scale:s};
}
function miamiAvoid(x,y,pad){var b=MIAMI_WORLD.box;return MIAMI_WORLD.visible&&b&&x>b.x-pad&&x<b.x+b.w+pad&&y>b.y-pad&&y<b.y+b.h+pad;}
function floridaPalm(g,x,y,h){
  if(drawArt(g,'fl-nature-palm-tall',x,y,h,1))return;
  var u=Math.max(1,h/18);g.save();g.lineCap='round';
  g.strokeStyle='#704b35';g.lineWidth=Math.max(2,u*1.5);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+u*2,y-h*.48,x,y-h*.78);g.stroke();
  g.strokeStyle='#a87549';g.lineWidth=Math.max(1,u*.55);g.beginPath();g.moveTo(x+u,y-1);g.quadraticCurveTo(x+u*2,y-h*.48,x+u*.4,y-h*.78);g.stroke();
  for(var i=0;i<7;i++){var a=-Math.PI+i*Math.PI/6,dx=Math.cos(a)*h*.38,dy=Math.sin(a)*h*.18;
    g.strokeStyle=i%2?'#367c59':'#66a660';g.lineWidth=Math.max(2,u*2.2);
    g.beginPath();g.moveTo(x,y-h*.78);g.quadraticCurveTo(x+dx*.8,y-h*.94+dy,x+dx,y-h*.67+dy);g.stroke();}
  g.restore();
}
function floridaStateLabel(){
  if(S.zoom<5.6||S.zoom>8.6)return;
  var p=proj(27.25,-81.45),size=S.zoom<6.6?16:20;
  if(p.x<25||p.y<70||p.x>W-25||p.y>H-70)return;
  ctx.save();ctx.font='700 '+size+'px "Pixelify Sans",monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.letterSpacing='2px';
  ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='#5E2238';ctx.strokeText('FLORIDA',p.x,p.y);
  ctx.fillStyle='#FFF2DF';ctx.fillText('FLORIDA',p.x,p.y);ctx.restore();
}
var FLORIDA_ROADS=[
 [[30.33,-81.66],[29.8,-81.3],[29.0,-80.95],[28.42,-80.82],[27.95,-80.6],[27.2,-80.27],[26.72,-80.13],[26.18,-80.2],[25.76,-80.29]],
 [[27.95,-82.46],[28.08,-82.08],[28.26,-81.75],[28.54,-81.38]],
 [[30.3,-82.02],[29.55,-82.3],[28.7,-82.4],[27.95,-82.46],[27.34,-82.53],[26.64,-81.87],[26.15,-81.6],[25.91,-80.88],[25.76,-80.3]],
 [[25.76,-80.3],[25.3,-80.44],[25.05,-80.56],[24.75,-80.97],[24.56,-81.78]]
];
function floridaRoads(g){if(S.zoom<6.2)return;var fade=Math.min(1,(S.zoom-6.2)*.9),width=Math.max(2,Math.min(5,(S.zoom-5)*.75));g.save();g.lineCap='round';g.lineJoin='round';g.globalAlpha=fade*.8;
 FLORIDA_ROADS.forEach(function(route){var pts=route.map(function(a){return proj(a[0],a[1]);});for(var pass=0;pass<2;pass++){g.beginPath();for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i],n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/4)),last=null;for(var j=0;j<=n;j++){var x=a.x+(b.x-a.x)*j/n,y=a.y+(b.y-a.y)*j/n,dry=terrainAt(x,y)==='land';if(dry&&last){g.moveTo(last.x,last.y);g.lineTo(x,y);}last=dry?{x:x,y:y}:null;}}g.strokeStyle=pass?'#f5dfb4':'#9f796a';g.lineWidth=pass?Math.max(1,width*.38):width+2;g.stroke();}});g.restore();}
var FLORIDA_DECOR=[
 [30.02,-82.32,'fl-nature-pink-blossom-tree',28],[29.12,-82.25,'fl-nature-pink-blossom-tree',28],[28.81,-81.97,'fl-nature-green-bush',22],[28.2,-81.71,'fl-nature-lily-pond',34],
 [27.18,-81.29,'fl-nature-reeds',25],[26.45,-80.95,'fl-nature-mangrove',34],[25.96,-80.87,'fl-nature-mangrove',38],[25.72,-80.68,'fl-nature-mangrove',35],
 [25.92,-80.53,'fl-prop-flamingo',22],[25.78,-80.78,'fl-prop-alligator',24],[25.89,-80.16,'fl-prop-lifeguard-hut',28],[25.69,-80.14,'fl-prop-beach-umbrella-chairs',25],
 [25.62,-80.12,'fl-prop-yacht',25],[24.68,-81.52,'fl-prop-sailboat',26]
];
function floridaScenery(g){
  var z=S.zoom;if(z<5.5)return;
  floridaCoastalGround(g);
  miamiPromenade(g);
  var nw=unproj(-50,-50),se=unproj(W+50,H+50),step=z<7.2?.22:z<9?.09:.035;
  var y0=Math.max(24.4,Math.floor(Math.min(nw.lat,se.lat)/step)*step),y1=Math.min(31.1,Math.max(nw.lat,se.lat));
  var x0=Math.max(-87.7,Math.floor(Math.min(nw.lng,se.lng)/step)*step),x1=Math.min(-79.7,Math.max(nw.lng,se.lng));
  if(y1<y0||x1<x0)return;
  var palms=[];
  for(var lat=y0;lat<=y1;lat+=step)for(var lng=x0;lng<=x1;lng+=step){
    var gx=Math.round(lng/step),gy=Math.round(lat/step),r=terHash(gx,gy,901),p=proj(lat+(r-.5)*step*.35,lng+(terHash(gx,gy,902)-.5)*step*.35);
    if(p.x<-35||p.x>W+35||p.y<-35||p.y>H+35||terrainAt(p.x,p.y)!=='land')continue;
    var coast=terrainAt(p.x+Math.max(5,step*18),p.y)==='water'||terrainAt(p.x-Math.max(5,step*18),p.y)==='water';
    if(coast){g.fillStyle='rgba(239,210,151,.66)';g.fillRect(p.x-4,p.y-2,9,5);if(r<.55){g.fillStyle='rgba(255,240,194,.75)';g.fillRect(p.x-2,p.y-3,5,2);}}
    var cluster=terNoise(lng*4,lat*4)>.59;
    if(z>6.6&&cluster&&r<.15&&!miamiAvoid(p.x,p.y,22)&&!scenicAvoid(p.x,p.y,18))palms.push({x:p.x,y:p.y,h:Math.min(30,12+z*1.7),kind:r<.05?'fl-nature-palm-bent':r<.09?'fl-nature-palm-small':'fl-nature-palm-tall'});
    if(lat<26.2&&lng< -80.35&&r>.68){g.fillStyle='rgba(91,151,89,.32)';g.fillRect(p.x-5,p.y-2,11,5);}
  }
  palms.sort(function(a,b){return a.y-b.y;}).forEach(function(p){drawArt(g,p.kind,p.x,p.y,p.h,1);});
  FLORIDA_DECOR.forEach(function(d){var p=proj(d[0],d[1]);if(p.x<-40||p.x>W+40||p.y<-40||p.y>H+40)return;var water=terrainAt(p.x,p.y)==='water',boat=d[2]==='fl-prop-yacht'||d[2]==='fl-prop-sailboat';if(boat!==water)return;drawArt(g,d[2],p.x,p.y,Math.round(d[3]*Math.max(.6,Math.min(1.4,Math.pow(2,(z-7.8)*.28)))),1);});
  if(!MIAMI_WORLD.visible)return;
  var a=MIAMI_WORLD.anchor,s=MIAMI_WORLD.scale;
  /* Miami's beach and promenade stay on the real shore beneath the city. */
  for(var yy=-28;yy<42;yy+=5)for(var xx=-95;xx<100;xx+=5){var x=a.x+xx*s,y=a.y+yy*s;if(terrainAt(x,y)!=='land')continue;
    var shore=terrainAt(x+12*s,y)==='water';
    if(shore){g.fillStyle='rgba(244,220,165,.75)';g.fillRect(x,y,6*s,5*s);}
    else if(terHash(Math.round(xx),Math.round(yy),903)<.18){g.fillStyle='rgba(123,181,100,.3)';g.fillRect(x,y,5*s,4*s);}}
  [[-87,-22],[-76,13],[82,-16],[91,17],[-49,34],[62,35]].forEach(function(q,i){var x=a.x+q[0]*s,y=a.y+q[1]*s;if(terrainAt(x,y)==='land')floridaPalm(g,x,y,(26+i%3*4)*s);});
}
function floridaCoastalGround(g){
 var step=5;
 for(var y=0;y<H;y+=step)for(var x=0;x<W;x+=step){
  var q=unproj(x,y);if(q.lat<24.3||q.lat>30.6||q.lng<-83.5||q.lng>-79.8)continue;
  var land=terrainAt(x,y)==='land',near=false;
  for(var k=0;k<8;k++){var a=k*Math.PI/4;if((terrainAt(x+Math.cos(a)*12,y+Math.sin(a)*12)==='land')!==land){near=true;break;}}
  if(near){g.fillStyle=land?'rgba(239,213,156,.78)':'rgba(76,195,190,.62)';g.fillRect(x,y,step+1,step+1);}
  else if(land){var n=terNoise(q.lng*9,q.lat*9),wet=q.lat<26.1&&q.lng<-80.45;g.fillStyle=wet?'rgba(61,123,105,.24)':n>.53?'rgba(150,180,92,.18)':'rgba(202,199,115,.11)';g.fillRect(x,y,step+1,step+1);}
 }
}
function miamiPromenade(g){
 var b=MIAMI_WORLD.box;if(!MIAMI_WORLD.visible||!b)return;
 var s=MIAMI_WORLD.scale,shore=[],decor=[];
 /* Sample the actual Atlantic edge row by row. A continuous beach and walk
    link the city to its surrounding coast instead of adding an oval island. */
 for(var dy=-48;dy<=100;dy+=5){var y=b.p.y+dy*s,x=b.p.x;
  if(terrainAt(x,y)!=='land')continue;
  for(var dx=0;dx<260*s;dx+=3)if(terrainAt(x+dx,y)==='water'){x+=dx;break;}
  shore.push({x:x,y:y});
  g.fillStyle='#edd19b';g.fillRect(x-16*s,y,16*s,6*s);
  g.fillStyle='rgba(91,201,194,.58)';g.fillRect(x,y,10*s,6*s);
  if(dy%20===0&&dy>5)decor.push({x:x-24*s,y:y,name:dy%40===0?'fl-nature-palm-bent':'fl-nature-palm-small',h:28*s});
 }
 if(shore.length>2){g.save();g.strokeStyle='#b18d72';g.lineWidth=5*s;g.beginPath();shore.forEach(function(p,i){if(i)g.lineTo(p.x-20*s,p.y);else g.moveTo(p.x-20*s,p.y);});g.stroke();g.strokeStyle='#f4dfb6';g.lineWidth=2*s;g.stroke();g.restore();
  var p=shore[Math.floor(shore.length*.62)];decor.push({x:p.x-9*s,y:p.y,name:'fl-prop-lifeguard-hut',h:27*s});
  var q=shore[Math.floor(shore.length*.84)];decor.push({x:q.x-9*s,y:q.y,name:'fl-prop-beach-umbrella-chairs',h:23*s});
 }
 decor.sort(function(a,b){return a.y-b.y;}).forEach(function(p){drawArt(g,p.name,p.x,p.y,p.h,1);});
}
function floridaWorldLandmark(lm){
  var c=FLORIDA_CITY_BY_ID[lm[0]];if(!c)return false;
  if(S.zoom<6.1||(!c[5]&&S.zoom<7.8))return true;
  var b=floridaCityBox(c);if(b.x>W+30||b.y>H+30||b.x+b.w<-30||b.y+b.h<-30)return true;
  var drawn=drawArt(ctx,'fl-city-'+c[0],b.p.x,b.p.y+b.h*.08,b.h,DPR);if(!drawn)return true;
  labelBoxes.push({x:drawn.x-3,y:drawn.y-3,w:drawn.w+6,h:drawn.h+6});
  addHit({x:drawn.x-6,y:drawn.y-6,w:drawn.w+12,h:drawn.h+12},{kind:'landmark',id:c[0]});
  if(c[0]==='miami')drawArt(ctx,'fl-heart-pin',drawn.x+drawn.w*.65,drawn.y+9,Math.max(22,drawn.h*.29),DPR);
  if(S.zoom>6.65){ctx.save();ctx.font='600 '+(c[0]==='miami'?15:13)+'px "Pixelify Sans",monospace';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='#574452';ctx.fillStyle='#fff2df';var text=c[0]==='miami'?'Miami · next trip':c[1],ly=Math.max(27,drawn.y-9);ctx.strokeText(text,b.p.x,ly);ctx.fillText(text,b.p.x,ly);ctx.restore();}
  return true;
}
