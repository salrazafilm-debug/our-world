/* Ordinary-map NYC: modular architecture over the REAL geographic base.
   Decorative footprints are exaggerated for readability; proj/unproj, saved
   coordinates and the existing deliberate-entry close-up are never replaced. */
var NYC_WORLD={key:'',visible:false,ready:false,parts:[],boxes:[]};
var NYC_PARTS=['nyc-brownstones','nyc-empire','nyc-east-skyline','nyc-brooklyn-bridge','pack-liberty'];
var NYC_TRAIL=[[-165,60],[-185,-26],[-164,-109],[-109,-152],[-47,-179]];
var NYC_WINDOW_MASKS={};
/* the promenade that runs between the towers and the shore, in the city's own units */
var NYC_PROM=[[-160,62],[-125,48],[-52,30],[22,8],[108,-12],[150,-20]];
var NYC_WALKERS=[[0.04,.020,'#c24d6b','#3b2a3a'],[0.19,-.016,'#4a7fb5','#2e2433'],[0.37,.013,'#e7b765','#5a3424'],[0.52,-.022,'#8a5ca8','#3b2a3a'],[0.68,.017,'#d9879f','#2e2433'],[0.84,-.012,'#5f9b6a','#5a3424']];
function nycWindowMask(name){
 if(NYC_WINDOW_MASKS[name])return NYC_WINDOW_MASKS[name];
 var a=artLoad(name);if(!a.ok)return null;
 var c=document.createElement('canvas');c.width=a.img.width;c.height=a.img.height;
 var g=c.getContext('2d');g.drawImage(a.img,0,0);var im=g.getImageData(0,0,c.width,c.height),d=im.data;
 for(var i=0;i<d.length;i+=4){var lit=d[i+3]>200&&d[i]>185&&d[i+1]>125&&d[i]-d[i+2]>85&&d[i+1]-d[i+2]>42;d[i]=255;d[i+1]=221;d[i+2]=126;d[i+3]=lit?225:0;}
 g.putImageData(im,0,0);return NYC_WINDOW_MASKS[name]=c;
}
function nycPrepare(){
 var p=proj(40.7580,-73.9855),s=Math.max(.236,Math.min(1.85,Math.pow(2,(S.zoom-7.8)*(S.zoom<7.8?.55:.30)),Math.max(1,W/334)+.44*cloudEase(9.6,12.5,S.zoom)));
 // Fan the skyline away from the Chesapeake homes on the widest view.
 p.x+=43*(1-cloudEase(3.6,5.35,S.zoom));p.y-=26*(1-cloudEase(3.6,5.35,S.zoom));
 // Compact the city emblem at corridor zoom so it leaves nearby states clear.
 s*=.75+.25*cloudEase(6.8,8.0,S.zoom);
 // The whole miniature, including the harbor, uses world anchors even
 // when the skyline itself has already scrolled off the phone.
 var pier=proj(40.7061,-73.9969),isle=proj(40.6892,-74.0445);
 var b={x:Math.min(p.x-260*s,isle.x-160*s),y:p.y-355*s};
 b.w=p.x+290*s-b.x;b.h=Math.max(p.y+345*s,isle.y+185*s)-b.y;
 var visible=S.mode==='map'&&b.x<W&&b.y<H&&b.x+b.w>0&&b.y+b.h>0;
 if(!visible){NYC_WORLD.visible=false;return;}
 var ready=NYC_PARTS.every(function(id){return artLoad(id).ok;});
 /* Start all imminent assets together, not one request per frame. */
 NYC_PARTS.forEach(artLoad);artLoad('nyc-boathouse');
 var key=[p.x,p.y,S.zoom,W,H,ready].join('/');
 if(NYC_WORLD.key===key){NYC_WORLD.visible=true;return;}
 function part(name,x,y,h,id){var a=artLoad(name),aspect=a.ok?a.img.width/a.img.height:1.6;return{name:name,x:p.x+x*s,y:p.y+y*s,h:h*s,w:h*s*aspect,id:id};}
 var parts=[part('nyc-brownstones',-94,12,62,'brownstones'),part('nyc-empire',0,-6,112,'empire'),part('nyc-east-skyline',94,-27,83,'east'),part('nyc-brooklyn-bridge',112,48,64,'bridge')];
 var detail=cloudEase(10.3,12.95,S.zoom),span=parts[3];
 var wharf=cloudEase(5.94,6.4,S.zoom);
 span.h=(48+12*wharf)*s;span.w=span.h*2.26;
 span.x=p.x+32*s+(pier.x-p.x-32*s)*detail;
 span.y=Math.max(p.y+113*s,p.y+118*s+(pier.y-p.y-118*s)*detail);
 span.hidden=wharf===0;
 var liberty={x:p.x+4*s+(isle.x-p.x-4*s)*detail,
  y:Math.max(span.y+108*s,isle.y+8*s*detail)};
 var park={x:p.x+17*s,y:p.y-211*s};
 NYC_WORLD={key:key,visible:true,ready:ready,anchor:p,scale:s,bounds:b,parts:parts,boxes:[],liberty:liberty,boats:[],park:park,detail:detail,wharf:wharf};
 nycUpdateBoxes();
}
function nycUpdateBoxes(){
 var n=NYC_WORLD,s=n.scale;if(!n.visible)return;
 n.boxes=n.parts.filter(function(p){return !p.hidden;}).map(function(p){return{x:p.x-p.w/2,y:p.y-p.h,w:p.w,h:p.h,id:p.id};});
 if(S.zoom>=6.1)n.boxes.push({x:n.park.x-71*s,y:n.park.y-63*s,w:142*s,h:105*s,id:'park'});
 if(n.riverside)n.boxes.push(n.riverside);
 if(n.islandVisible)n.boxes.push({x:n.liberty.x-34*s,y:n.liberty.y-75*s,w:68*s,h:93*s,id:'liberty'});
}
function nycFootprints(){return TER.on&&NYC_WORLD.visible&&NYC_WORLD.ready?NYC_WORLD.boxes:[];}
function nycAvoid(x,y,pad){return nycFootprints().some(function(b){return x>b.x-pad&&x<b.x+b.w+pad&&y>b.y-pad&&y<b.y+b.h+pad;});}
// Avoid a second layer of random forest, especially across the road deck.
function nycCityCore(x,y){
 var n=NYC_WORLD;if(!n.visible||!n.ready||S.zoom<5.94)return false;
 var s=n.scale,p=n.anchor,b=n.parts[3];
 return (Math.abs(x-n.liberty.x)<95*s&&Math.abs(y-n.liberty.y)<65*s)||
    (Math.abs(x-p.x)<205*s&&y>p.y-291*s&&y<p.y+92*s)||
    (Math.abs(x-b.x)<155*s&&y>b.y-92*s&&y<b.y+80*s);
}
function nycOnScreen(x,y,r){return x>-r&&y>-r&&x<W+r&&y<H+r;}
function nycPoint(x,y){var n=NYC_WORLD;return{x:n.anchor.x+x*n.scale,y:n.anchor.y+y*n.scale};}
function nycTrailDistance(x,y){
 var best=1e9;
 for(var i=1;i<NYC_TRAIL.length;i++){
  var a=NYC_TRAIL[i-1],b=NYC_TRAIL[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));
  best=Math.min(best,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t));
 }
 return best;
}
// A single set of waterfront curves is painted before terrain sampling.
// Both sidewalks terminate at the actual deck ends (above the pier feet).
function nycHarborBase(g,pixel){
 var n=NYC_WORLD;if(!TER.on||!n.visible||!n.ready||n.wharf<=0)return;
 var s=n.scale,b=n.parts[3],p=n.anchor,lib=n.liberty;
 var x=(p.x-b.x)/s,y=(p.y-b.y)/s,lx=(lib.x-b.x)/s,ly=(lib.y-b.y)/s;
 g.save();g.translate(b.x/pixel,b.y/pixel);g.scale(s/pixel,s/pixel);
 g.globalAlpha=n.wharf;g.lineJoin='round';g.lineCap='round';
 // Two built-up riverbanks support the avenues all the way to the ramps.
 // Paint these into the sampled land layer before cutting the channel.
 g.save();g.translate(x,y);
 g.beginPath();g.moveTo(-194,23);g.lineTo(-193,-82);
 g.quadraticCurveTo(-176,-155,-100,-169);g.lineTo(113,-185);
 g.quadraticCurveTo(179,-177,181,-89);g.lineTo(177,6);
 g.quadraticCurveTo(170,67,118,74);g.lineTo(-125,84);
 g.quadraticCurveTo(-186,79,-194,23);
 g.fillStyle='#7e9849';g.fill();g.restore();
 // Small quay extensions give each tower a physical landing at regional scale.
 function quay(side){
  g.beginPath();g.moveTo(x+side*169,y-60);
  g.quadraticCurveTo(x+side*179,y+28,x+side*147,y+42);
  g.quadraticCurveTo(side*137,-44,side*111,-9);
  g.quadraticCurveTo(side*102,12,side*69,21);
  g.quadraticCurveTo(side*22,24,side*17,-9);g.lineTo(x-side*30,y-22);g.closePath();
  g.strokeStyle='#edd096';g.lineWidth=5;g.stroke();g.fillStyle='#718f40';g.fill();
 }
 quay(-1);quay(1);
 // A pair of small brick waterfront terraces flanking the bridge.
 [-1,1].forEach(function(side){
  g.beginPath();g.moveTo(side*48,-38);g.lineTo(side*137,-50);
  g.quadraticCurveTo(side*162,2,side*126,13);g.lineTo(side*79,20);
  g.quadraticCurveTo(side*49,24,side*48,-38);
  g.fillStyle='#759448';g.strokeStyle='#e6bd92';g.lineWidth=5;g.stroke();g.fill();
 });
 // Fill the seam between the two landing gardens, behind the water.
 g.beginPath();g.moveTo(x-145,y-46);g.lineTo(x+163,y-51);g.lineTo(84,-22);g.lineTo(-80,-22);g.closePath();g.fill();
 // Narrow inlet opening into the bay. Keep a continuous water bed around Liberty.
 var gap=Math.min(56,Math.max(12,ly-85));
 g.beginPath();g.moveTo(52,-60);g.bezierCurveTo(38,-55,0,-68,0,-32);
 g.bezierCurveTo(0,12,lx*.55,gap,lx,ly);
 [['#78c6c5',58],['#1666a5',52],['#105798',39]].forEach(function(a){
  g.strokeStyle=a[0];g.lineWidth=a[1];g.stroke();
 });
 // The tidal basin tapers into the existing harbor, with room for the ferry.
 g.fillStyle='#105798';g.beginPath();g.moveTo(-22,2);
 g.bezierCurveTo(-30,ly*.4,lx-96,ly*.47,lx-81,ly+16);
 g.bezierCurveTo(lx-45,ly+84,lx+59,ly+64,lx+83,ly+5);
 g.bezierCurveTo(lx+86,ly*.49,23,ly*.54,22,2);g.fill();
 g.restore();
}
function nycRoad(g,points,s,avenue){
 g.save();g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(points[0].x,points[0].y);
 for(var i=1;i<points.length-1;i++){
  var a=points[i],b=points[i+1];g.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);
 }
 var last=points[points.length-1];g.lineTo(last.x,last.y);
 var bands=avenue?[[11,'#724652'],[9,'#f1be86'],[7,'#53475d']]:[[7,'#9d8867'],[5,'#efcd99']];
 bands.forEach(function(a){g.strokeStyle=a[1];g.lineWidth=a[0]*s;g.stroke();});
 if(avenue){g.setLineDash([5*s,5*s]);g.strokeStyle='#fff1c1';g.lineWidth=1.1*s;g.stroke();}
 g.restore();
}
function nycGround(g){
 var n=NYC_WORLD,s=n.scale,b=n.parts[3],p=n.anchor;
 function places(list){return list.map(function(a){return nycPoint(a[0],a[1]);});}
 var walk=places(NYC_PROM),junction;
 // Warm paving and a shared foundation beneath the block.
 g.save();g.lineCap='round';g.lineJoin='round';
 g.beginPath();g.moveTo(p.x-146*s,p.y+7*s);g.lineTo(p.x+144*s,p.y-33*s);
 g.strokeStyle='#ad917a';g.lineWidth=20*s;g.stroke();g.strokeStyle='#e6c3a2';g.lineWidth=15*s;g.stroke();
 g.restore();
 nycRoad(g,walk,s,false);
 // Short stoops connect the promenade to the doorways.
 [[-120,13,47],[-75,9,35],[-24,1,21],[54,-12,1]].forEach(function(a){
  nycRoad(g,places([[a[0],a[1]],[a[0]+5,a[2]]]),s*.72,false);
 });

 if(!b.hidden){
  g.save();g.globalAlpha*=n.wharf;
  [-1,1].forEach(function(side){
   var end={x:b.x+side*b.w*.48,y:b.y-b.h*(side<0?.26:.37)};
   var route=side<0?[walk[0],nycPoint(-138,56),nycPoint(-94,49)]:[walk[5],nycPoint(147,6),nycPoint(141,36)];
   route.push({x:b.x+side*87*s,y:end.y-15*s},{x:b.x+side*84*s,y:end.y},end);
   nycRoad(g,route,s,true);
   if(side<0)junction={x:(route[2].x+route[3].x)/2,y:(route[2].y+route[3].y)/2};
   var bank=b.x+side*75*s;
   [[4,12,'pack-oak',24],[-10,16,'pack-flowers',10],[14,5,'pack-cherry',21],[-18,7,'lamp',16]].forEach(function(v){
    var x=bank+side*v[0]*s,y=end.y+v[1]*s;
    if(scenicLand(x,y))drawArt(g,v[2],x,y,v[3]*s,DPR);
   });
  });
  // A little riverside block beside the western ramp, with stoops and cabs.
  var h=19*s,cx=b.x-56*s,cy=b.y-64*s;
  if([-22,0,22].every(function(dx){return scenicLand(cx+dx*s,cy);})){
    nycRoad(g,[junction,{x:cx-28*s,y:cy+8*s},{x:cx-25*s,y:cy+1*s},{x:cx+22*s,y:cy+1*s}],s*.73,false);
    n.riverside=drawArt(g,'nyc-brownstones',cx,cy,h,DPR);
    drawArt(g,'lamp',cx+23*s,cy+3*s,13*s,DPR);
  }
  // A timber landing belongs to the eastern embankment, below the road.
  var quayX=b.x+48*s,quayY=b.y+5*s;
  if(scenicLand(quayX,quayY)&&terrainAt(quayX-33*s,quayY)==='water'){
   g.save();g.translate(quayX,quayY);g.scale(s,s);
   g.fillStyle='#69556a';g.fillRect(-36,0,40,5);
   g.fillStyle='#e8b381';g.fillRect(-36,-2,40,4);
   for(var post=-35;post<4;post+=9){
    g.fillStyle='#824e40';g.fillRect(post,-4,2,11);
    g.fillStyle='#ffe3ae';g.fillRect(post,-5,2,2);
   }
   g.restore();
   drawArt(g,'lamp',quayX+2*s,quayY,16*s,DPR);
  }
  // Flower borders trace the water rather than a grid of grass patches.
  [[-27,-70,13],[-32,-49,9],[-21,-81,15],[62,-93,18],[76,-84,13],[84,-72,17],[90,-62,10],[-9,-94,10]].forEach(function(a,i){
   var x=b.x+a[0]*s,y=b.y+a[1]*s;
   if(scenicLand(x,y)&&!nycAvoid(x,y,2*s)){
    drawArt(g,i%3?'pack-flowers':'pack-cherry',x,y,a[2]*s,DPR);
   }
  });
  // Muted glints in the channel, spaced in bridge coordinates.
  for(var i=0;i<24;i++){
   var x=b.x+(terHash(i,1,671)-.5)*65*s,y=b.y+(terHash(i,2,671)*120-60)*s;
   if(terrainAt(x,y)==='water')scenicMark(g,x,y,'#8ad4dd',s*(2+i%5),s);
  }
  g.restore();
 }
}
// All cross streets, terraces and stoops share the miniature's coordinate system.
function nycDistricts(g){
 var n=NYC_WORLD,s=n.scale,p=n.anchor,b=n.parts[3];
 if(S.zoom<6.0)return;
 g.save();g.globalAlpha*=cloudEase(6.0,6.65,S.zoom);
 function land(x,y){
  var q=nycPoint(x,y);
  // The interior of the authored blocks is stable, including offscreen
  // corners where the terrain pixel sampler cannot report a value.
  if(Math.abs(x)<171&&y>-143&&y<11)return true;
  return scenicLand(q.x,q.y);
 }
 function road(list,size){
  var pts=list.map(function(t){return nycPoint(t[0],t[1]);});
  nycRoad(g,pts,s*size,true);
  if(size===.94)avenueDrive("cab",pts,0);
 }
 function sprite(id,x,y,h){
  var q=nycPoint(x,y);
  return drawArt(g,id,q.x,q.y,h*s,DPR);
 }
 function lamp(x,y,h){var q=nycPoint(x,y);storyLamp(g,q.x,q.y,h*s);}
 function block(id,x,y,h){
  var a=artLoad('garden-'+id);if(!a.ok)return;
  var r=h*a.img.width/a.img.height*.5;
  if(![-1,-.5,0,.5,1].every(function(k){return land(x+k*r,y);}))return;
  var q=nycPoint(x,y);
  storyOval(g,q.x+2*s,q.y+2*s,(r+2)*s,4*s,'rgba(57,33,51,.40)');
  g.fillStyle='#e9b997';g.fillRect(q.x-(r+1)*s,q.y-3*s,(2*r+2)*s,6*s);
  sprite('garden-'+id,x,y,h);
  if(h<46){lamp(x-r+1,y+3,12);lamp(x+r-1,y+3,12);}
 }
 // Tree-lined block courtyards, each lower than the Empire State roof.
 [[-144,-80,29,20],[-30,-89,41,22],[78,-93,53,27],[8,-43,60,14],[-117,-41,48,18]].forEach(function(a){
  var q=nycPoint(a[0],a[1]);storyOval(g,q.x,q.y,a[2]*s,a[3]*s,'#597347');
 });
 // Park Avenue, Broadway and a short loop through the west side.
 road([[-160,62],[-190,29],[-188,-69],[-172,-137],[-122,-163],[-59,-171]],.94);
 road([[150,-20],[175,-53],[168,-142],[143,-174],[105,-184]],.84);
 road([[-182,-91],[-102,-113],[-26,-126],[80,-132],[168,-141]],.67);
 road([[-188,-35],[-134,-47],[-52,-65],[166,-96]],.6);
 road([[-151,50],[-153,-6],[-139,-103],[-110,-140],[-121,-163]],.63);
 road([[156,-6],[126,-66],[121,-138],[103,-180]],.64);
 // Taper the park approaches into matching stone gateposts.
 [[-59,-171],[105,-184]].forEach(function(a){
  var gate=nycPoint(a[0],a[1]);
  storyOval(g,gate.x,gate.y,9*s,6*s,'#e5bb86');
  lamp(a[0]-7,a[1],13);lamp(a[0]+7,a[1],13);
 });
 // A quieter crown below the park. Leave a central notch for the nameplate.
 [['flats',-109,-120,24],['row',99,-142,23],['bakery',145,-146,24],
  ['midtown',-76,-71,61],['midtown',71,-77,57],
  ['flats',2,-73,32],['block',-65,-33,33],['federal',-130,-42,27],['block',31,-46,30],
  ['tenement',-157,-61,36],['flats',-118,-62,32],
  ['flats',130,-91,26],['corner',149,-55,39],
  ['row',-160,-18,24],['firehouse',-162,13,24]].forEach(function(a){block.apply(null,a);});
 [[-172,-96],[-154,-107],[-112,-119],[-85,-123],[78,-138],[115,-141],[159,-147],[-181,-40],[-183,11],[167,-48],[171,-88],[163,-129]].forEach(function(v,i){
  if(!land(v[0],v[1]))return;
  lamp(v[0],v[1],15);
  sprite(i%3?'garden-oak':'garden-cherry',v[0]-9,v[1]+3,15+i%4*2);
 });
 // Lower river neighborhoods sit on the actual banks even as the bridge moves.
 var dx=(b.x-p.x)/s,dy=(b.y-p.y)/s;
 function riverside(side){
  var end=dx+side*b.w*.48/s;
  road([[end,dy-b.h*(side<0?.26:.37)/s],[end+side*14,dy-14],[end+side*31,dy+4],[end+side*52,dy+3]],.66);
  block(side<0?'flats':'row',end+side*41,dy-6,23);
  if(side<0)block('block',end+side*68,dy-9,23);
  for(var i=0;i<4;i++){
   var x=end+side*(14+i*16),y=dy+6+i%2*6;
   if(land(x,y)){sprite(i%2?'garden-cherry':'garden-oak',x,y,15+i*2);lamp(x-7,y+3,11);}
  }
 }
 if(!b.hidden){
  riverside(-1);riverside(1);
  // Street trees on the western slope and along the lake path.
  [[-161,-155,37],[-147,-165,25],[-128,-169,31],[-102,-181,30],[-93,-156,16],
   [-80,-145,20],[-62,-154,14],[122,-169,21],[146,-185,30],[153,-161,25],
   [-135,111,24],[-154,120,36],[-124,135,21],[-119,153,29],[-97,155,22],[-90,168,30],
   [-128,184,25],[-101,193,35],[-114,206,25],[-152,208,40],[-173,213,34],
   [-146,246,26],[-120,246,30],[-99,268,28],[-122,280,37]].forEach(function(a,i){
    if(!land(a[0],a[1]))return;
    sprite(i%4===1?'garden-cherry':i%4===2?'pack-pine':'garden-oak',a[0],a[1],a[2]);
    if(i%2===0)sprite('pack-flowers',a[0]+8,a[1]+4,10);
  });
  block('row',-104,87,21);

  block('block',-147,-33,18);
  block('row',-28,-17,27);
  block('flats',-125,-17,26);
  block('block',-45,-30,35);
  block('block',-79,-21,27);
  [[-147,59],[-114,50],[-81,57],[-59,72],[-51,90],[-25,47],[48,25],[128,14],[134,37]].forEach(function(a,i){
   if(land(a[0],a[1])){
    sprite(i%3?'garden-oak':'garden-cherry',a[0],a[1],i%2?15:20);
    lamp(a[0]-7,a[1]+1,12);
   }
  });
  // Short planted walks between the park, storefronts and ferry slips.
  [[-156,37],[-136,28],[-105,21],[-69,13],[-35,12],[2,5],[48,-8],[91,-13],[138,-20],
   [-133,74],[-119,83],[-108,93],[-146,91],[-99,119],[117,53],[125,64],[138,59]].forEach(function(a,i){
    if(!land(a[0],a[1]))return;
    sprite(i%3===0?'garden-cherry':'garden-oak',a[0],a[1],i<9?13:22);
    sprite('pack-flowers',a[0]-5,a[1]+3,8);
    if(i%2)lamp(a[0]+7,a[1]+3,12);
  });
  var mooring=nycPoint(dx+45,dy+16);
  if(terrainAt(mooring.x-30*s,mooring.y)==='water'&&scenicLand(mooring.x,mooring.y)){
   sprite('garden-marina',dx+29,dy+16,15);
   storyGlints(g,mooring.x-26*s,mooring.y+4*s,7*s,21*s,8);
  }
 }
 g.restore();
}
function nycPark(g){
 var n=NYC_WORLD,s=n.scale,p=n.park;
 if(S.zoom<5.94||!nycOnScreen(p.x,p.y,135*s))return;
 g.save();g.globalAlpha*=cloudEase(6.0,6.65,S.zoom);
 function q(x,y){return{x:p.x+x*s,y:p.y+y*s};}
 function oval(x,y,w,h,t,color){
  var a=q(x,y);g.beginPath();g.ellipse(a.x,a.y,w*s,h*s,t,0,7);g.fillStyle=color;g.fill();
 }
 function art(id,x,y,h){var a=q(x,y);drawArt(g,id,a.x,a.y,h*s,DPR);}
 function trail(list){nycRoad(g,list.map(function(a){return q(a[0],a[1]);}),s*.73,false);}
 oval(-3,1,104,49,-.12,'#91b667');oval(-24,-10,62,32,-.17,'#b7cd72');
 trail([[-70,42],[-108,21],[-100,-16],[-61,-33],[37,-44],[96,-27],[101,4],[56,33],[5,40],[-70,42]]);
 trail([[92,9],[115,14],[104,24],[88,27]]);
 trail([[-70,42],[-74,42],[-76,40]]);
 [[-93,-4,31],[-65,-26,36],[-25,-34,28],[5,-36,25],[57,-39,34],[83,-24,32],[95,-12,28]].forEach(function(a,i){
  art(i%3===0?'pack-cherry':i%3===1?'pack-oak':'pack-pine',a[0],a[1],a[2]);
 });
 // Two overlapping lobes with a narrow neck for the footbridge.
 [['#927f61',4],['#ecd394',3],['#64c3bd',1],['#368fac',-2]].forEach(function(a){
   oval(-18,0,45+a[1],19+a[1],-.17,a[0]);oval(24,3,35+a[1],16+a[1],-.15,a[0]);
 });
 for(var i=0;i<20;i++){
  var u=terHash(i,3,97)*81-44,v=terHash(i,4,90)*17-8,t=q(u,v);
  scenicMark(g,t.x,t.y,i%3?'#7bcbd0':'#fff3d8',s*(2+i%4),s);
 }
 art('nyc-boathouse',27,-4,46);
 [[-80,-23],[-52,39],[35,33],[80,22],[68,-35]].forEach(function(a){var pt=q(a[0],a[1]);storyLamp(g,pt.x,pt.y,16*s);});
 for(var k=0;k<15;k++){var pt=q(12+k%3*11+terHash(k,1,7)*3,k);scenicMark(g,pt.x,pt.y,k%2?'#ffd693':'#ffac62',4*s,s);}art('pack-bridge',-54,10,19);
 art('bench',-28,35,10);art('lamp',-43,32,18);art('lamp',52,28,16);
 [[-88,21,30],[-76,32,20],[70,17,25],[95,22,34],[123,36,20]].forEach(function(a,i){
  art(i%2?'pack-oak':'pack-cherry',a[0],a[1],a[2]);art('pack-flowers',a[0]-9,a[1]+3,10);
 });
 [[-53,26],[-47,27],[14,32],[24,31],[66,29],[-9,-27],[-86,-17]].forEach(function(a){art('pack-flowers',a[0],a[1],9);});
 g.restore();
}
function nycGardens(g){
 var n=NYC_WORLD,s=n.scale,items=[];
 var groves=[[-112,-86,5],[85,-142,6],[-183,85,7],[157,120,5],[-146,-236,6],[146,-226,6],[-210,-64,5],[202,-92,6],[-89,-115,5],[87,-128,5]];
 groves.forEach(function(a,k){for(var i=0;i<a[2];i++){
  var angle=terHash(k,i,821)*6.283,dist=Math.sqrt(terHash(k,i,822))*57;
  var x=a[0]+Math.cos(angle)*dist,y=a[1]+Math.sin(angle)*dist,p=nycPoint(x,y);
  if(Math.abs(x)<55&&y>-168&&y<-115||!nycOnScreen(p.x,p.y,65*s)||terrainAt(p.x,p.y)!=='land'||nycAvoid(p.x,p.y,16*s)||nycTrailDistance(x,y)<13)continue;
  var perspective=.9+Math.max(0,Math.min(1,(y+300)/600))*.2;
  var h=(21+terHash(k,i,823)*19)*s*perspective,cherry=terHash(k,i,824)<.3;
  items.push({x:p.x,y:p.y,h:h,name:cherry?'pack-cherry':i%3?'pack-oak':'pack-pine'});
  if(i%2===0)items.push({x:p.x+13*s,y:p.y+8*s,h:12*s,name:i%4?'pack-flowers':'pack-bush'});
 }});
 /* Small flower drifts beside the trail, not identical buildings everywhere. */
 for(var i=0;i<36;i++){
  var a=NYC_TRAIL[i%NYC_TRAIL.length],x=a[0]+(terHash(i,0,825)-.5)*55,y=a[1]+(terHash(i,1,825)-.5)*45,p=nycPoint(x,y);
  if(terrainAt(p.x,p.y)==='land'&&!nycAvoid(p.x,p.y,8*s)&&nycTrailDistance(x,y)>9)items.push({x:p.x,y:p.y,h:(8+terHash(i,2,825)*6)*s,name:i%5?'pack-flowers':'pack-bush'});
 }
 items.sort(function(a,b){return a.y-b.y;});items.forEach(function(it){drawArt(g,it.name,it.x,it.y,it.h,1);});
 /* the promenade between the towers and the shore: planters, benches and little trees on both sides */
 var decor=[];
 for(var k=1;k<NYC_PROM.length;k++){
  var a0=NYC_PROM[k-1],b0=NYC_PROM[k],len=Math.hypot(b0[0]-a0[0],b0[1]-a0[1]),steps=Math.max(2,Math.round(len/17));
  for(var j=0;j<steps;j++){
   var t=(j+.5)/steps,px=a0[0]+(b0[0]-a0[0])*t,py=a0[1]+(b0[1]-a0[1])*t,side=((k+j)%2?1:-1),h=terHash(k,j,831);
   var ox=px+(h-.5)*8,oy=py+side*(9+h*7),p=nycPoint(ox,oy);
   if(!nycOnScreen(p.x,p.y,40*s)||terrainAt(p.x,p.y)!=='land'||nycAvoid(p.x,p.y,3*s))continue;
   var r=terHash(k,j,832);
   decor.push({x:p.x,y:p.y,h:(r<.45?9:r<.7?15:r<.85?11:13)*s,name:r<.45?'pack-flowers':r<.7?'pack-bush':r<.85?'pack-cherry':'pack-oak'});
  }
 }
 [[-100,44],[-28,25],[48,3],[104,-16]].forEach(function(a){var p=nycPoint(a[0],a[1]+9);if(terrainAt(p.x,p.y)==='land'&&!nycAvoid(p.x,p.y,2*s))decor.push({x:p.x,y:p.y,h:11*s,name:'bench'});});
 decor.sort(function(a,b){return a.y-b.y;});decor.forEach(function(it){drawArt(g,it.name,it.x,it.y,it.h,1);});
 /* A handful of warm lanterns along the promenade, not a glowing road. */
 [[-125,48],[-52,30],[22,8],[108,-12]].forEach(function(a){var p=nycPoint(a[0],a[1]);if(terrainAt(p.x,p.y)!=='land')return;
  scenicMark(g,p.x-1*s,p.y-14*s,'#705253',2*s,14*s);scenicMark(g,p.x-3*s,p.y-15*s,'#97664c',6*s,6*s);scenicMark(g,p.x-2*s,p.y-14*s,'#ffe2a1',4*s,4*s);scenicMark(g,p.x-3*s,p.y,'#705253',6*s,2*s);
 });
}
function nycIsland(g){
 var n=NYC_WORLD,s=n.scale,p=n.liberty;
 if(!nycOnScreen(p.x,p.y,100*s)||terrainAt(p.x,p.y)!=='water')return;
 /* Liberty's own compact island is a decorative landmark footprint. */
 for(var y=9;y>=0;y-=3){g.fillStyle=y>5?'#806b85':y>2?'#b8958a':'#efdbad';g.beginPath();g.ellipse(p.x,p.y+y*s,30*s,13*s,0,0,7);g.fill();}
 g.fillStyle='#91b561';g.beginPath();g.ellipse(p.x,p.y-2*s,24*s,9*s,0,0,7);g.fill();
 for(var i=0;i<7;i++){var a=i/7*6.283;drawArt(g,'pack-flowers',p.x+Math.cos(a)*23*s,p.y+Math.sin(a)*7*s,8*s,1);}
 drawArt(g,'pack-liberty',p.x,p.y-4*s,70*s,DPR);
 [-22,22].forEach(function(dx){
  storyLamp(g,p.x+dx*s,p.y+s,13*s);
  storyGlints(g,p.x+dx*s,p.y+20*s,8*s,25*s,dx);
 });
 g.strokeStyle='#c4e6e7';g.lineWidth=1.5*s;g.beginPath();g.ellipse(p.x,p.y+5*s,38*s,19*s,0,.1,2.9);g.stroke();
}
function drawNYCScenery(g){
 var n=NYC_WORLD;if(!n.visible||!n.ready)return;
 var s=n.scale,island=n.liberty;
 n.riverside=null;
 n.islandVisible=terrainAt(island.x,island.y)==='water';
 nycUpdateBoxes();
 /* Below the DMV scale, smoothly simplify supporting terrain, not the city.
    Avoid oversized garden trails spreading into neighboring regions afar. */
 g.save();g.globalAlpha=cloudEase(5.9,6.57,S.zoom);nycGround(g);nycGardens(g);nycDistricts(g);nycPark(g);g.restore();nycUpdateBoxes();
 n.parts.filter(function(p){return !p.hidden;}).sort(function(a,b){return a.y-b.y;}).forEach(function(p){
  g.save();if(p.id==='bridge')g.globalAlpha=n.wharf;
  g.save();g.globalAlpha*=.18;g.fillStyle='#4c4257';g.beginPath();g.ellipse(p.x,p.y,p.w*.45,6*n.scale,0,0,7);g.fill();g.restore();
  /* The prepared components already have clean alpha: draw their shared PNGs
     directly, avoiding a separate resized canvas for every pinch-zoom frame. */
  var sprite=artLoad(p.name);g.save();g.filter='contrast(1.17) saturate(1.13)';g.imageSmoothingEnabled=false;g.drawImage(sprite.img,Math.round(p.x-p.w/2),Math.round(p.y-p.h),p.w,p.h);g.restore();g.restore();
 });
 var bridge=n.parts[3];g.save();g.globalAlpha=.35;
 if(!bridge.hidden)[-.24,.30].forEach(function(offset){for(var i=0;i<7;i++){var x=bridge.x+bridge.w*offset+(i%2?1:-1)*n.scale,y=bridge.y+(i*7+8)*n.scale;if(terrainAt(x,y)==='water')scenicMark(g,x,y,i%2?'#f0ce9d':'#afcede',(4+i%3)*n.scale,2*n.scale);}});g.restore();
 if(S.zoom>6.1){
  g.save();g.globalAlpha*=n.wharf;
  NYC_PROM.forEach(function(a){var p=nycPoint(a[0],a[1]+3);if(scenicLand(p.x,p.y))storyLamp(g,p.x,p.y,15*s);});
  for(var j=-6;j<=6;j++){
   var xx=bridge.x+bridge.w*j/13,yy=bridge.y-bridge.h*(.33+.01*j);
   storyLamp(g,xx,yy,7*s);
   if(j%3===0)storyGlints(g,xx,yy+15*s,7*s,33*s,j);
  }
  g.restore();
 }
 if(n.islandVisible)nycIsland(g);
 n.boats=[];
 [[-61,7,20],[58,20,17],[-32,61,12]].forEach(function(a){
  var x=island.x+a[0]*s,y=island.y+a[1]*s;
  if(![-12,0,12].every(function(dx){return terrainAt(x+dx*s,y)==='water'&&terrainAt(x+dx*s,y-9*s)==='water'&&terrainAt(x+dx*s,y+5*s)==='water';}))return;
  n.boats.push({x:x,y:y});drawArt(g,a[0]===58?'garden-ferry':'pack-boat',x,y,a[2]*s,DPR);
  storyGlints(g,x,y+4,8*s,16*s,a[0]);
 });
}
/* Pedestrians strolling the promenade and gulls over the water: tiny pixel figures, slow and calm. */
function nycPromPoint(t){
 var tot=0,lens=[],i;for(i=1;i<NYC_PROM.length;i++){var l=Math.hypot(NYC_PROM[i][0]-NYC_PROM[i-1][0],NYC_PROM[i][1]-NYC_PROM[i-1][1]);lens.push(l);tot+=l;}
 var d=t*tot;for(i=0;i<lens.length;i++){if(d<=lens[i]||i===lens.length-1){var u=Math.min(1,d/lens[i]),a=NYC_PROM[i],b=NYC_PROM[i+1];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];}d-=lens[i];}
 return NYC_PROM[0];
}
function nycLife(c){
 var n=NYC_WORLD,s=n.scale;if(S.zoom<7.25)return;
 var u=Math.max(1,Math.round(s*1.5)),now=reduceMotion?0:performance.now()/1000;
 c.save();c.imageSmoothingEnabled=false;
 NYC_WALKERS.forEach(function(w,i){
  var ph=((w[0]+now*w[1])%2+2)%2,t=ph>1?2-ph:ph,q=nycPromPoint(t*.8),p=nycPoint(q[0],q[1]+3);     /* they turn back before the bridge */
  if(!nycOnScreen(p.x,p.y,20)||terrainAt(p.x,p.y)!=='land')return;
  var dirRight=((w[1]>0)===(ph<=1)),step=Math.floor(now*3+i)%2,x=Math.round(p.x),y=Math.round(p.y);
  c.globalAlpha=.25;c.fillStyle='#4c4257';c.fillRect(x-u,y,u*3,Math.max(1,Math.round(u*.6)));c.globalAlpha=1;
  c.fillStyle=w[3];c.fillRect(x-(step?0:u),y-u*2,u,u*2);c.fillRect(x+(step?0:u)-u+u,y-u*2,u,u*2);       /* legs, swapping as they step */
  c.fillStyle=w[2];c.fillRect(x-u,y-u*4,u*3,u*2);                                                        /* coat */
  c.fillStyle='#f2c9a0';c.fillRect(x,y-u*5.4,u*1.6,u*1.4);                                              /* head */
  c.fillStyle=w[3];c.fillRect(x+(dirRight?u*.6:0),y-u*5.4,u,u*.6);                                       /* hair */
 });
 /* gulls wheeling over the water beside the bridge and the island */
 for(var k=0;k<4;k++){
  var cx=nycPoint(140+k*26,95+k*14),a=now*.35+k*1.7,gx=cx.x+Math.cos(a)*(34+k*9)*s,gy=cx.y+Math.sin(a*1.3)*(12+k*3)*s-18*s;
  if(!nycOnScreen(gx,gy,20)||terrainAt(gx,gy+18*s)!=='water')continue;
  var flap=Math.floor(now*4+k)%2,x=Math.round(gx),y=Math.round(gy),q=Math.max(2,Math.round(s*2.4)),up=flap?-1:1;
  c.globalAlpha=.18;c.fillStyle='#2f4d6e';c.fillRect(x-q,y+q*7,q*3,Math.max(1,Math.round(q*.5)));c.globalAlpha=1;   /* its shadow on the water */
  c.fillStyle='#fff7ee';c.fillRect(x-q,y,q*2,q);                                                                    /* body */
  c.fillRect(x-q*2,y+up*q,q,q);c.fillRect(x-q*3,y+up*q*2,q,q);c.fillRect(x+q,y+up*q,q,q);c.fillRect(x+q*2,y+up*q*2,q,q);   /* wings */
  c.fillStyle='#7d6f7e';c.fillRect(x-q*3,y+up*q*2,q,Math.max(1,Math.round(q*.5)));c.fillRect(x+q*2,y+up*q*2,q,Math.max(1,Math.round(q*.5)));   /* wingtips */
  c.fillStyle='#f2b48c';c.fillRect(x+q*1.5,y+q*.3,q*.7,q*.5);                                                       /* beak */
 }
 c.restore();
}
function nycReserveLabels(){nycFootprints().forEach(function(b){labelBoxes.push({x:b.x-5,y:b.y-7,w:b.w+10,h:b.h+14});});}
function nycWorldLandmark(lm){
 var n=NYC_WORLD;if(!n.visible||!n.ready||!TER.on)return false;
 /* Windows remain warmly lit above the evening atmosphere. The mask follows
    existing architectural window pixels; no random lights or flashing. */
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.globalAlpha=.85;
 n.parts.forEach(function(p){if(p.id==='bridge')return;var lights=nycWindowMask(p.name);if(lights)ctx.drawImage(lights,Math.round(p.x-p.w/2),Math.round(p.y-p.h),p.w,p.h);});ctx.restore();
 nycLife(ctx);
 /* All pieces lead to the SAME existing city card; memories retain priority. */
 n.boxes.forEach(function(b){addHit({x:b.x-4,y:b.y-4,w:b.w+8,h:b.h+8},{kind:'landmark',id:lm[0]});});
 if(S.zoom>7.8&&n.park.x>45&&n.park.x<W-45&&n.park.y-71*n.scale>28)storyPlaque('Central Park',n.park.x,n.park.y-77*n.scale,12);
 if(S.zoom>3.4&&S.zoom<7.65&&nycOnScreen(n.anchor.x,n.anchor.y,12)){
  storyPlaque('New York City',n.anchor.x,n.anchor.y-(S.zoom<6?125:292)*n.scale-9,13);
 }else if(S.zoom>=7.65){
  var x=n.anchor.x,y=n.anchor.y-129*n.scale;
  if(nycOnScreen(x,y,20)){
   if(!storyPlaque('New York City',x,y,15))mapPlaceLabel('New York City',x,y,15);
  }
  if(S.zoom>=10.4&&n.islandVisible)storyPlaque('Liberty Island',n.liberty.x,n.liberty.y+54*n.scale,13);
 }
 return true;
}
