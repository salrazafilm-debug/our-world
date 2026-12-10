/* Geographic Florida scenery. Coordinates are simplified for the story map. */
var FLORIDA_CITIES=[
 ['miami','Miami',25.7617,-80.1918,76,4.2],
 ['jacksonville','Jacksonville',30.3322,-81.6557,58,4.65],
 ['orlando','Orlando',28.5383,-81.3792,66,4.85],
 ['tampa','Tampa',27.9506,-82.4572,57,5.0],
 ['key-west','Key West',24.5551,-81.78,43,6.2],
 ['cape-canaveral','Cape Canaveral',28.3922,-80.6077,46,7],
 ['west-palm-beach','West Palm Beach',26.7153,-80.0534,36,7.4],
 ['fort-lauderdale','Fort Lauderdale',26.1224,-80.1373,37,8.25,'west-palm-beach'],
 ['st-petersburg','St. Petersburg',27.7676,-82.6403,39,8.35],
 ['sarasota','Sarasota',27.3364,-82.5307,35,7.9],
 ['fort-myers','Fort Myers',26.6406,-81.8723,35,7.65],
 ['naples','Naples',26.142,-81.7948,32,8.05,'sarasota']
];
var FLORIDA_CITY_BY_ID={}, FLORIDA_LAYOUT=[], FLORIDA_ROUTE_POINTS=[];
FLORIDA_CITIES.forEach(function(c){
 FLORIDA_CITY_BY_ID[c[0]]=c;
 if(!LANDMARKS.some(function(l){return l[0]===c[0];}))
  LANDMARKS.push([c[0],c[1],c[2],c[3],'skyline','A stop in our Florida adventure.',1]);
});
var FLORIDA_ROADS=[
 {id:'95',p:[[30.72,-81.68],[30.35,-81.677],[30.312,-81.662],[30.299,-81.65],[30.12,-81.54],[29.66,-81.43],[29.24,-81.11],[28.7,-80.88],[28.32,-80.75],[27.95,-80.68],[27.47,-80.53],[27.03,-80.34],[26.71,-80.24],[26.35,-80.30],[26.13,-80.32],[25.91,-80.34],[25.80,-80.33],[25.7617,-80.27]]},
 {id:'75',p:[[30.8,-83.08],[30.25,-82.94],[29.7,-82.39],[29.19,-82.19],[28.59,-82.24],[28.1,-82.33],[27.88,-82.25],[27.62,-82.16],[27.24,-82.07],[26.68,-81.68],[26.38,-81.61],[26.17,-81.56],[26.17,-81.26],[26.14,-80.83],[26.13,-80.32]]},
 {id:'4',p:[[27.9506,-82.4572],[27.98,-82.40],[28.024,-82.22],[28.08,-81.97],[28.15,-81.82],[28.28,-81.66],[28.4,-81.52],[28.5383,-81.3792],[28.7,-81.39],[29,-81.28],[29.19,-81.10],[29.24,-81.11]]},
 {id:'1',p:[[25.7617,-80.27],[25.64,-80.37],[25.49,-80.45],[25.31,-80.47],[25.19,-80.38],[25.15,-80.398],[25.095,-80.44],[25.02,-80.51],[24.92,-80.64],[24.82,-80.82],[24.73,-81.04],[24.707,-81.116],[24.661,-81.259],[24.67,-81.36],[24.65,-81.43],[24.64,-81.55],[24.59,-81.65],[24.56,-81.74],[24.5551,-81.78]]},
 {p:[[27.9506,-82.4572],[27.954,-82.50],[27.968,-82.551],[27.949,-82.594],[27.918,-82.623],[27.7676,-82.6403]]},
 {p:[[25.7617,-80.33],[25.778,-80.32],[25.781,-80.131]]},
 {p:[[26.13,-80.32],[26.12,-80.275],[26.12,-80.104]]},
 {p:[[28.32,-80.75],[28.39,-80.70],[28.405,-80.66],[28.3922,-80.6077]]}
];
var FLORIDA_SPANS=[
 [[30.312,-81.662],[30.299,-81.65],true], [[27.968,-82.551],[27.918,-82.623],true],
 [[25.778,-80.32],[25.781,-80.131],true], [[26.12,-80.275],[26.12,-80.104]]
];
/* Very narrow barrier islands and low keys omitted by the world coastline's
   simplification. Shapes are anchored in world units like the Chesapeake bay. */
var FLORIDA_ISLANDS=[
 [25.805,-80.132,.016,.087,-.15],[25.719,-80.155,.018,.042,.21],
 [26.12,-80.104,.012,.033,.08],[25.184,-80.375,.031,.023,-.7],
 [25.07,-80.455,.070,.018,-.76],[24.982,-80.55,.055,.013,-.46],
 [24.901,-80.659,.048,.014,-.41],[24.811,-80.84,.060,.016,-.52],
 [24.746,-81.001,.053,.018,-.2],[24.712,-81.084,.044,.014,-.29],
 [24.663,-81.286,.044,.014,-.1],[24.672,-81.382,.045,.030,.2],
 [24.654,-81.465,.039,.017,-.23],[24.64,-81.554,.053,.015,-.4],
 [24.607,-81.651,.035,.018,-.15],[24.572,-81.732,.029,.017,-.3],
 [24.555,-81.774,.054,.031,.02]
];
var FLORIDA_BAYS=[[27.95,-82.6,.14,.17,-.32],[30.301,-81.658,.009,.035,.55]];
function floridaShape(g,x,y,rx,ry,angle,seed){
 g.save();g.translate(x,y);g.rotate(angle);g.beginPath();
 for(var j=0;j<22;j++){
  var a=j*2*Math.PI/22, r=.88+terHash(seed,j,47)*.22;
  var px=Math.cos(a)*rx*r,py=Math.sin(a)*ry*r;
  if(j)g.lineTo(px,py);else g.moveTo(px,py);
 }
 g.closePath();g.fill();g.restore();
}
function floridaBase(g,pixel){
 if(S.zoom<5.6)return;
 FLORIDA_BAYS.forEach(function(a,i){
  var p=proj(a[0],a[1]), unit=256*Math.pow(2,S.zoom)/360/pixel;
  if(i===1&&S.zoom<8)return;
  g.fillStyle='#36a2c9';floridaShape(g,p.x/pixel,p.y/pixel,a[2]*unit,a[3]*unit,a[4],80+i);
 });
 FLORIDA_ISLANDS.forEach(function(a,i){
  var p=proj(a[0],a[1]),unit=256*Math.pow(2,S.zoom)/360/pixel;
  if(p.x<-80||p.x>W+80||p.y<-80||p.y>H+80)return;
  var x=p.x/pixel,y=p.y/pixel,rx=Math.max(.75,a[2]*unit),ry=Math.max(.6,a[3]*unit);
  g.fillStyle='#54bac4';floridaShape(g,x,y,rx+2,ry+1.4,a[4],i);
  g.fillStyle='#d9c58c';floridaShape(g,x,y,rx+.65,ry+.5,a[4],i);
  g.fillStyle='#89a86e';floridaShape(g,x,y,rx,ry,a[4],i);
 });
}
/* Rasterize the same geographic surface independently of the viewport. A fixed
   mask keeps shoreline decisions identical while panning and at the screen edge. */
var FLORIDA_LAND_MASK=null, FLORIDA_PLACEMENTS=new Map();
function floridaLandMask(){
 if(FLORIDA_LAND_MASK)return FLORIDA_LAND_MASK;
 var z=8.8,left=lngToWX(-88.1,z),top=latToWY(31.3,z);
 var w=Math.ceil(lngToWX(-79.25,z)-left),h=Math.ceil(latToWY(24.18,z)-top);
 var canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 var g=canvas.getContext('2d',{willReadFrequently:true});
 var unit=256*Math.pow(2,z)/360;
 g.fillStyle='#fff';
 function ring(points){
  g.beginPath();
  for(var i=0;i<points.length;i+=2){
   var x=lngToWX(points[i],z)-left,y=latToWY(points[i+1],z)-top;
   if(i)g.lineTo(x,y);else g.moveTo(x,y);
  }
  g.closePath();g.fill();
 }
 GEO.world.forEach(function(points){
  for(var i=0;i<points.length;i+=2){
   if(Math.abs(points[i]-points[Math.max(0,i-2)])>180||Math.abs(points[i+1])>84)return;
  }
  ring(points);
 });
 GEO.states.forEach(function(state){state.rings.forEach(ring);});
 g.globalCompositeOperation='destination-out';
 FLORIDA_BAYS.forEach(function(a,i){
  floridaShape(g,lngToWX(a[1],z)-left,latToWY(a[0],z)-top,a[2]*unit,a[3]*unit,a[4],80+i);
 });
 g.globalCompositeOperation='source-over';
 FLORIDA_ISLANDS.forEach(function(a,i){
  floridaShape(g,lngToWX(a[1],z)-left,latToWY(a[0],z)-top,a[2]*unit,a[3]*unit,a[4],i);
 });
 FLORIDA_LAND_MASK={z:z,x:left,y:top,w:w,h:h,rgba:g.getImageData(0,0,w,h).data};
 return FLORIDA_LAND_MASK;
}
function floridaMaskAt(mask,x,y){
 x=Math.floor(x-mask.x);y=Math.floor(y-mask.y);
 return x>=0&&y>=0&&x<mask.w&&y<mask.h&&mask.rgba[(y*mask.w+x)*4+3]>246;
}
function floridaGroundAt(x,y){
 var mask=floridaLandMask(),unit=Math.pow(2,mask.z-S.zoom);
 var wx=lngToWX(S.center.lng,mask.z)+(x-W/2)*unit;
 var wy=latToWY(S.center.lat,mask.z)+(y-H/2)*unit;
 return floridaMaskAt(mask,wx,wy);
}
function floridaFooting(x,y,r){
 return floridaGroundAt(x-r,y)&&floridaGroundAt(x,y)&&floridaGroundAt(x+r,y)&&
  floridaGroundAt(x-r,y+2)&&floridaGroundAt(x+r,y+2);
}
function floridaPlacement(c){
 var zoom=S.zoom,miami=c[0]==='miami';
 var art=miami?null:artLoad('fl-city-'+(c[6]||c[0]));
 if(art&&!art.ok)return null;
 var key=c[0]+'/'+zoom;
 if(FLORIDA_PLACEMENTS.has(key))return FLORIDA_PLACEMENTS.get(key);
 var mask=floridaLandMask(),factor=Math.pow(2,mask.z-zoom);
 var min=miami?35:c[5]<6?24:23;
 var height=Math.round(Math.max(min,Math.min(c[4]*2.65,c[4]*Math.pow(2,(zoom-8.25)*.54))));
 if(miami)height=Math.round(Math.max(35,Math.min(286,height*(1+.5*cloudEase(5.5,9.65,zoom)))));
 var keyWest=c[0]==='key-west';
 var compact=(miami&&zoom<5.7)||(keyWest&&zoom<8.35);
 var aspect=miami?(compact?.94:2.02):keyWest&&compact?.52:art.img.width/art.img.height;
 var startX=lngToWX(c[3],mask.z),startY=latToWY(c[2],mask.z);
 var coastDirection={miami:-1,tampa:1,'st-petersburg':1,'cape-canaveral':-1,'west-palm-beach':-1,
  'fort-lauderdale':-1,sarasota:1,'fort-myers':1,naples:1}[c[0]]||0;
 var result=null;
 var scales=miami?[1,.85,.68,.50,.37,.26]:[1,.82,.66,.50,.36,.26,.18,.12];
 for(var n=0;n<scales.length&&!result;n++){
  var h=height*scales[n],width=h*aspect;
  var left=width*factor*.49,right=width*factor*.49;
  var back=h*factor*(miami?(compact?.32:.37):.11),front=h*factor*(miami?(compact?0:.20):.053);
  var tolerance=zoom<5.7?1.1:zoom<7?2.3:4;
  var safety=keyWest?0:Math.max(1.4,tolerance*factor);
  function fits(x,y){
   for(var row=0;row<=3;row++)for(var col=0;col<=10;col++){
    var sx=x-left-safety+(left+right+2*safety)*col/10;
    var sy=y-back-safety+(back+front+2*safety)*row/3;
    if(!floridaMaskAt(mask,sx,sy))return false;
   }
   return true;
  }
  var stride=keyWest?1:Math.max(3,Math.min(12,width*factor*.095));
  var reach=keyWest?7:Math.min(compact?360:158,Math.max(25,width*factor*1.6));
  // Prefer the nearest safe plot, with a slight bias toward the inland side.
  var x0=startX+coastDirection*left*.35;
  for(var r=0;r<=reach&&!result;r+=stride){
   var count=r?Math.max(8,Math.ceil(2*Math.PI*r/stride)):1;
   for(var i=0;i<count;i++){
    var angle=(coastDirection<0?Math.PI:0)+i*2*Math.PI/count;
    var x=x0+Math.cos(angle)*r,y=startY+Math.sin(angle)*r;
    if(!fits(x,y))continue;
    result={lat:wyToLat(y,mask.z),lng:wxToLng(x,mask.z),h:h,w:width,compact:compact};
    break;
   }
  }
 }
 if(FLORIDA_PLACEMENTS.size>480)FLORIDA_PLACEMENTS.clear();
 FLORIDA_PLACEMENTS.set(key,result);
 return result;
}
function floridaCityBox(c){
 var position=floridaPlacement(c);if(!position)return null;
 var point=proj(position.lat,position.lng),miami=c[0]==='miami';
 var w=position.w,h=position.h;
 return {c:c,x:point.x-w*(miami?.47:.5),y:point.y-h*(miami?1.27:1),w:w,h:h,p:point,compact:position.compact};
}
function floridaOnScreen(b,pad){
 return b.x+b.w>=-pad&&b.x<=W+pad&&b.y+b.h>=-pad&&b.y<=H+pad;
}
function floridaPrepare(){
 FLORIDA_LAYOUT=[];
 if(S.mode!=='map'||S.zoom<4.2)return;
 FLORIDA_CITIES.forEach(function(c){
  if(S.zoom<c[5])return;
  var anchor=proj(c[2],c[3]);
  // The marker may be offshore on the simplified map at street zoom.
  var margin=Math.max(500,180*Math.pow(2,S.zoom-9));
  if(anchor.x < -margin || anchor.x > W+margin || anchor.y < -margin || anchor.y > H+margin)return;
  var b=floridaCityBox(c);if(!b||!floridaOnScreen(b,75))return;
  if(FLORIDA_LAYOUT.some(function(a){return b.x<a.x+a.w+6&&b.x+b.w+6>a.x&&b.y<a.y+a.h+4&&b.y+b.h+4>a.y;}))return;
  FLORIDA_LAYOUT.push(b);
 });
}
function floridaAvoid(x,y,pad){
 return FLORIDA_LAYOUT.some(function(b){return x>b.x-pad&&x<b.x+b.w+pad&&y>b.y-pad&&y<b.y+b.h+pad;});
}
function floridaWeight(lat,lng){
 return cloudEase(24.2,25.2,lat)*(1-cloudEase(30.55,31.05,lat))*
  cloudEase(-87.8,-86.4,lng)*(1-cloudEase(-80.0,-79.7,lng));
}
function floridaSpline(points){
 var list=[points[0]];
 for(var i=1;i<points.length;i++){
  var a=points[i-1],b=points[i],prev=points[Math.max(0,i-2)],next=points[Math.min(points.length-1,i+1)];
  // Skip long offscreen runs before sampling.
  if(Math.min(a.x,b.x)>W+150||Math.max(a.x,b.x)<-150||Math.min(a.y,b.y)>H+150||Math.max(a.y,b.y)<-150){list.push(null);continue;}
  var n=Math.max(3,Math.min(240,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/4)));
  if(!list[list.length-1])list.push(a);
  for(var j=1;j<=n;j++){
   var t=j/n,u=1-t;
   var dx=Math.abs(b.x-a.x)*.44,dy=Math.abs(b.y-a.y)*.44;
   function limit(v,d){return Math.max(-d,Math.min(d,v));}
   var ax=a.x+limit((b.x-prev.x)/6,dx),ay=a.y+limit((b.y-prev.y)/6,dy);
   var bx=b.x-limit((next.x-a.x)/6,dx),by=b.y-limit((next.y-a.y)/6,dy);
   list.push({x:u*u*u*a.x+3*u*u*t*ax+3*u*t*t*bx+t*t*t*b.x,y:u*u*u*a.y+3*u*u*t*ay+3*u*t*t*by+t*t*t*b.y});
  }
 }
 return list;
}
function floridaTrace(g,points,allowWater){
 g.beginPath();
 var previous=null;
 points.forEach(function(p){
  if(!p||(!allowWater&&!floridaGroundAt(p.x,p.y))){previous=null;return;}
  if(previous)g.lineTo(p.x,p.y);
  else g.moveTo(p.x,p.y);
  previous=p;
 });
}
function floridaRoads(g){
 FLORIDA_ROUTE_POINTS=[];
 var z=S.zoom;if(z<5.8)return;
 var width=Math.max(1.5,Math.min(7,1.9+(z-6)*.85));
 g.save();g.lineJoin='round';g.lineCap='round';g.globalAlpha=cloudEase(5.8,6.55,z);
 FLORIDA_ROADS.forEach(function(road){
  var points=floridaSpline(road.p.map(function(p){return proj(p[0],p[1]);}));
  FLORIDA_ROUTE_POINTS.push.apply(FLORIDA_ROUTE_POINTS,points.filter(Boolean));
  floridaTrace(g,points,false);g.strokeStyle='#8d7867';g.lineWidth=width+2;g.stroke();
  g.strokeStyle='#c69f86';g.lineWidth=width;g.stroke();
  g.strokeStyle='#f3ddb3';g.lineWidth=Math.max(.8,width*.18);g.setLineDash([3,4]);g.stroke();g.setLineDash([]);
  if(road.id==='1'){
   // Bridge the water gaps in the island chain only between two dry approaches.
   var lastLand=null,wet=false,firstKey=proj(25.24,-80.4).y;
   points.forEach(function(p){
    if(!p||p.y<firstKey){lastLand=null;wet=false;return;}
    if(!floridaGroundAt(p.x,p.y)){wet=true;return;}
    if(wet&&lastLand)floridaBridgeDeck(g,lastLand,p,width,false);
    lastLand=p;wet=false;
   });
  }
 });
 FLORIDA_SPANS.forEach(function(s){floridaBridge(g,s,width);});
 if(z>=7.3){
  [[28.95,-80.93,'95'],[27.12,-82.37,'75'],[28.22,-81.75,'4'],[24.83,-80.81,'1']].forEach(function(a){
   var p=proj(a[0],a[1]);g.fillStyle='#5d7184';g.fillRect(p.x+6,p.y-9,17,13);
   g.fillStyle='#f6e3c1';g.font='10px "Pixelify Sans",monospace';g.textAlign='center';g.fillText(a[2],p.x+14.5,p.y+1);
  });
 }
 g.restore();
}
function floridaBridge(g,span,width){
 var a=proj(span[0][0],span[0][1]),b=proj(span[1][0],span[1][1]);
 var len=Math.hypot(b.x-a.x,b.y-a.y);if(len<3)return;
 var dx=(b.x-a.x)/len,dy=(b.y-a.y)/len;
 function approach(p,direction){
  var reach=Math.min(140,Math.max(12,len*.9));
  for(var i=0;i<=reach;i+=2){
   var x=p.x+dx*i*direction,y=p.y+dy*i*direction;
   if(floridaGroundAt(x,y))return{x:x,y:y};
  }
  return null;
 }
 var start=approach(a,-1),end=approach(b,1);
 if(!start||!end)return;
 var wet=false;
 for(var i=1;i<8;i++)if(!floridaGroundAt(start.x+(end.x-start.x)*i/8,start.y+(end.y-start.y)*i/8)){wet=true;break;}
 if(wet)floridaBridgeDeck(g,start,end,width,span[2]);
}
function floridaBridgeDeck(g,a,b,width,arched){
 var length=Math.hypot(b.x-a.x,b.y-a.y);
 if(length<3||Math.max(a.x,b.x)<-60||Math.min(a.x,b.x)>W+60||
    Math.max(a.y,b.y)<-60||Math.min(a.y,b.y)>H+60)return;
 g.save();g.translate(a.x,a.y);g.rotate(Math.atan2(b.y-a.y,b.x-a.x));
 g.fillStyle='#486f82';g.fillRect(0,1,length,width*.65+3);
 g.fillStyle='#c49e87';g.fillRect(0,-width*.62,length,width*1.24);
 g.fillStyle='#ffe2ad';g.fillRect(0,-width*.62,length,1);g.fillRect(0,width*.47,length,1);
 for(var x=5;x<length-2;x+=Math.max(8,width*3)){
  g.fillStyle='#8d7780';g.fillRect(x,width*.5,2,width*.9);
  g.fillStyle='#f1c99b';g.fillRect(x,-width*.68,2,2);
 }
 if(arched&&length>12){
  var rise=Math.min(13,length*.3);
  g.strokeStyle='#ecd0a4';g.lineWidth=1.5;g.beginPath();g.moveTo(0,0);
  g.quadraticCurveTo(length*.50,-rise*1.65,length,0);g.stroke();
  g.fillStyle='#ac8b85';g.fillRect(length*.23,-rise*.7,2,rise);g.fillRect(length*.76,-rise*.7,2,rise);
 }
 g.restore();
}

var FLORIDA_GROVES=[
 [30.25,-82.1,.26,'oak'],[29.75,-82.68,.30,'oak'],[29.41,-81.68,.22,'oak'],
 [28.94,-82.29,.21,'pink'],[28.33,-81.27,.17,'pink'],[27.97,-81.83,.20,'oak'],
 [27.31,-81.62,.23,'oak'],[26.46,-81.24,.30,'wet'],[26.03,-80.81,.27,'wet'],
 [25.66,-80.65,.30,'wet'],[25.44,-80.88,.23,'wet'],[25.83,-80.33,.045,'palm'],
 [26.09,-80.22,.055,'palm'],[26.74,-80.18,.055,'palm'],[26.10,-81.66,.11,'palm']
];
var FLORIDA_PROPS=[
 [25.66,-80.10,'fl-prop-yacht',26,'water'],[25.84,-80.11,'fl-prop-sailboat',22,'water'],
 [27.86,-82.49,'fl-prop-sailboat',21,'water'],[26.072,-80.103,'fl-prop-yacht',23,'water'],
 [24.63,-81.37,'fl-prop-sailboat',22,'water'],[25.67,-80.79,'fl-prop-alligator',17,'land'],
 [26.06,-80.87,'fl-prop-flamingo',19,'land'],[28.47,-81.57,'pack-cherry',27,'land'],
 [28.56,-81.35,'pack-cherry',25,'land'],[27.71,-82.68,'fl-prop-beach-umbrella-chairs',18,'land'],
 [26.13,-81.83,'fl-prop-lifeguard-hut',18,'land'],
 [24.673,-81.375,'fl-nature-palm-bent',18,'land'],[24.643,-81.554,'fl-nature-palm-small',16,'land'],
 [24.747,-80.983,'pack-bush',11,'land'],[24.903,-80.658,'fl-nature-palm-small',15,'land']
];
function floridaTerrain(g){
 var nw=proj(31.05,-87.8),se=proj(24.2,-79.7),step=S.zoom>=9?3:5;
 var left=Math.max(0,Math.floor(nw.x)),right=Math.min(W,se.x);
 var top=Math.max(0,Math.floor(nw.y)),bottom=Math.min(H,se.y);
 for(var y=top;y<bottom;y+=step)for(var x=left;x<right;x+=step){
  var surface=terrainAt(x,y);if(!surface)continue;
  var q=unproj(x,y),weight=floridaWeight(q.lat,q.lng);
  if(weight<.02)continue;
  var land=surface==='land',other=land?'water':'land',coast=0;
  for(var dist=5;dist<=15&&!coast;dist+=5){
   if(terrainAt(x+dist,y)===other||terrainAt(x-dist,y)===other||
      terrainAt(x,y+dist)===other||terrainAt(x,y-dist)===other)coast=dist;
  }
  if(coast){
   g.fillStyle=land?(coast<=5?'#efcf92':'#cabb82'):
    coast<=5?'#8bd4c6':coast<=10?'#56b9bd':'#4da8bd';
   g.globalAlpha=weight*(coast===15?.38:.76);
  }else if(land){
   var plains=terNoise(q.lng*7,q.lat*7),grain=terNoise(q.lng*56,q.lat*56);
   var wet=q.lat<26.44&&q.lng<-80.35&&q.lng>-81.4;
   g.fillStyle=wet?(plains+grain*.25>.62?'#6ca39a':'#456f66'):
    plains>.54?'#b4be73':plains>.36?'#849c5a':'#4d7555';
   g.globalAlpha=weight*(wet?.32:.15+grain*.17);
  }else continue;
  g.fillRect(x,y,step,step);
 }
 g.globalAlpha=1;
}
function floridaLakes(g){
 var unit=256*Math.pow(2,S.zoom)/360;
 [[26.94,-80.81,.26,.23,16],[28.61,-81.82,.12,.09,17],[28.35,-81.40,.075,.052,18],
  [27.72,-81.27,.13,.052,19],[25.73,-80.86,.12,.033,20],[25.89,-80.72,.085,.031,21],
  [26.10,-80.94,.12,.047,22],[29.99,-82.18,.087,.055,23]].forEach(function(a){
  var p=proj(a[0],a[1]),rx=a[2]*unit,ry=a[3]*unit;
  if(rx<2||terrainAt(p.x,p.y)!=='land')return;
  g.fillStyle='#91ad76';floridaShape(g,p.x,p.y,rx+3,ry+2,-.3,a[4]);
  g.fillStyle='#80b8a1';floridaShape(g,p.x,p.y,rx+1,ry+1,-.3,a[4]);
  g.fillStyle='#4a8f9f';floridaShape(g,p.x,p.y,rx,ry,-.3,a[4]);
  if(rx>7){g.fillStyle='#afd5bd';g.fillRect(p.x-rx*.4,p.y-ry*.3,rx*.36,1.3);}
 });
}
function floridaPlanting(g){
 var items=[],z=S.zoom;
 FLORIDA_GROVES.forEach(function(a,i){
  var center=proj(a[0],a[1]),r=Math.abs(proj(a[0],a[1]+a[2]).x-center.x);
  if(r<4||center.x+r<0||center.x-r>W||center.y+r<0||center.y-r>H)return;
  var count=Math.min(23,Math.ceil(r/3.4));
  for(var j=0;j<count;j++){
   var theta=terHash(i,j,148)*Math.PI*2,d=Math.sqrt(terHash(i,j,149))*r;
   var x=center.x+Math.cos(theta)*d,y=center.y+Math.sin(theta)*d*.79;
   var roll=terHash(i,j,150),h=Math.round(Math.min(37,Math.max(10,homeArtH(z)*(.19+roll*.25))));
   if(terrainAt(x,y)!=='land'||terrainAt(x+4,y+4)!=='land'||floridaAvoid(x,y,h*.42))continue;
   if(FLORIDA_ROUTE_POINTS.some(function(p){return Math.abs(p.x-x)<7&&Math.abs(p.y-y)<7;}))continue;
   var art='pack-oak';
   if(a[3]==='wet')art=roll<.43?'fl-nature-reeds':roll<.74?'pack-bush':'pack-oak';
   else if(a[3]==='pink')art=roll<.58?'pack-cherry':'pack-oak';
   else if(a[3]==='palm')art=roll<.65?'fl-nature-palm-bent':'pack-bush';
   else if(roll<.22)art='pack-cherry';
   else if(roll<.45)art='pack-pine';
   items.push({x:x,y:y,h:h,art:art});
  }
 });
 if(z>=7.6)FLORIDA_PROPS.forEach(function(a){
  var p=proj(a[0],a[1]);
  if(p.x<0||p.x>W||p.y<0||p.y>H||terrainAt(p.x,p.y)!==a[4]||floridaAvoid(p.x,p.y,5))return;
  items.push({x:p.x,y:p.y,h:a[3]*Math.min(1.7,Math.pow(2,(z-8.2)*.38)),art:a[2]});
 });
 items.sort(function(a,b){return a.y-b.y;}).forEach(function(item){
  if(item.art==='fl-nature-reeds'){floridaReeds(g,item);return;}
  drawArt(g,item.art,item.x,item.y,item.h,DPR);
 });
}
function floridaReeds(g,item){
 var x=item.x,y=item.y,h=item.h*.47;
 g.save();g.lineWidth=Math.max(1,h*.12);g.lineCap='round';
 for(var i=0;i<8;i++){
  var dx=(i-3.5)*h*.22,lean=dx*.65,lift=h*(.64+terHash(i,1,76)*.43);
  g.strokeStyle=i%3===0?'#d3bf73':i%2?'#6b8855':'#507e5c';
  g.beginPath();g.moveTo(x+dx,y);g.quadraticCurveTo(x+dx+lean*.5,y-lift*.6,x+dx+lean,y-lift);g.stroke();
 }
 g.restore();
}
var MIAMI_BLOCKS=[
 [-65,-17,16,28,6,2],[-49,-20,17,36,5,1],[-32,-23,17,45,6,2],
 [-12,-24,24,55,7,0],[14,-18,17,43,7,1],[33,-15,16,36,6,2],
 [49,-10,16,34,6,1],[-63,-2,21,21,6,3],[-41,1,19,24,6,1],
 [-19,5,24,28,7,0],[12,9,21,21,7,1],[39,8,25,23,6,3]
];
var MIAMI_COLORS=[
 ['#e69abb','#ac698e','#ffd4d7','#8f779c'],
 ['#a3d5ca','#6b9f9e','#daf0d9','#6e8fae'],
 ['#f4bf92','#b08391','#ffe4b5','#967c9c'],
 ['#f687a6','#b96088','#ffcfbc','#8c739a']
];
function miamiBuilding(g,x,y,w,h,d,palette){
 var c=MIAMI_COLORS[palette],top=y-h;
 g.fillStyle='rgba(67,63,78,.25)';g.fillRect(x+2,y-1,w+d+2,4);
 g.fillStyle=c[1];g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w+d,y-d);g.lineTo(x+w+d,top-d);g.lineTo(x+w,top);g.closePath();g.fill();
 g.fillStyle=c[0];g.fillRect(x,top,w,h);
 g.fillStyle=c[2];g.beginPath();g.moveTo(x,top);g.lineTo(x+d,top-d);g.lineTo(x+w+d,top-d);g.lineTo(x+w,top);g.closePath();g.fill();
 var cap=Math.floor(w*.23);
 g.fillStyle=c[1];g.fillRect(x+cap+2,top-6,w-cap*2,6);
 g.fillStyle=c[0];g.fillRect(x+cap,top-6,w-cap*2,7);
 g.fillStyle=c[2];g.fillRect(x+cap,top-7,w-cap*2,2);g.fillRect(x,top+2,w,2);g.fillRect(x,top+5,w,1);
 if(h>=52){
  g.fillStyle=c[2];g.fillRect(x+w*.42,top-14,4,9);
  g.fillStyle=c[1];g.fillRect(x+w*.46,top-19,2,5);
  g.fillStyle='#ffdb9f';g.fillRect(x+w*.46,top-20,2,2);
 }
 for(var wy=top+8;wy<y-5;wy+=6)for(var wx=x+3;wx<x+w-3;wx+=5){
  g.fillStyle=c[3];g.fillRect(wx,wy,3,4);g.fillStyle=terHash(wx,wy,91)>.46?'#ffe1a0':'#bdd4d9';g.fillRect(wx,wy,2,2);
 }
 if(h>=40){g.fillStyle=c[2];g.fillRect(x+w*.48,top+5,2,h-7);g.fillRect(x+1,top+5,1,h-8);}
 for(var side=top+8;side<y-6;side+=7){g.fillStyle=c[3];g.fillRect(x+w+2,side-2,2,3);}
 g.fillStyle=c[1];g.fillRect(x,y-2,w,2);
 g.fillRect(x+w*.46,y-6,4,5);
 if(h<31){
  g.fillStyle=c[2];g.fillRect(x-1,y-9,w+1,3);g.fillStyle=c[1];
  for(var sx=0;sx<w;sx+=4)g.fillRect(x+sx,y-9,2,2);
  g.fillStyle='#a57588';g.fillRect(x+3,y-5,3,3);g.fillRect(x+w-6,y-5,3,3);
  g.fillStyle='#ffdf9d';g.fillRect(x+3,y-5,2,1);g.fillRect(x+w-6,y-5,2,1);
 }
}
function miamiCity(g,b){
 var p=b.p,scale=b.h/76;
 g.save();g.translate(Math.round(p.x),Math.round(p.y));g.scale(scale,scale);
 var blocks=b.compact?MIAMI_BLOCKS.slice(2,5):MIAMI_BLOCKS;
 blocks.forEach(function(a){miamiBuilding(g,a[0],a[1],a[2],a[3],a[4],a[5]);});
 g.restore();
}
function miamiWaterfront(g,b,props){
 var p=b.p, s=b.h/76;
 if(S.zoom<6.4)return;
 var mark=proj(b.c[2],-80.33);
 var points=[{x:p.x-51*s,y:p.y+14*s},{x:p.x-18*s,y:p.y+18*s},{x:p.x+22*s,y:p.y+19*s},
             {x:p.x+51*s,y:p.y+12*s},{x:mark.x-5,y:mark.y+3}];
 var samples=floridaSpline(points), t=Math.max(3,5*s);
 if(!props){
  miamiPlaza(g,b);
  g.save();g.lineCap='round';g.lineJoin='round';
  floridaTrace(g,samples,false);g.strokeStyle='#a78670';g.lineWidth=t+3;g.stroke();
  g.strokeStyle='#e0bc95';g.lineWidth=t;g.stroke();
  g.restore();
  miamiDock(g);
  return;
 }
 if(S.zoom<7.3)return;
 var items=[[-61,16,'fl-nature-palm-bent',26],[-36,23,'pack-flowers',12],[-13,23,'fl-nature-palm-small',16],
  [7,23,'pack-flowers',14],[34,18,'fl-nature-palm-tall',25],[55,16,'pack-flowers',12],
  [-49,36,'bench',10],[19,35,'bench',10]];
 items.forEach(function(a){
  floridaGroundProp(g,a[2],p.x+a[0]*s,p.y+a[1]*s,a[3]*s);
 });
 if(S.zoom>=9){
  [[25.821,-80.128,'fl-prop-lifeguard-hut',26],[25.779,-80.122,'fl-prop-beach-umbrella-chairs',21],
   [25.752,-80.129,'fl-nature-palm-bent',24],[25.725,-80.151,'fl-nature-palm-small',19]].forEach(function(a){
    var spot=proj(a[0],a[1]);
    for(var dx=0;dx<=14;dx+=2)if(floridaGroundProp(g,a[2],spot.x-dx,spot.y,a[3])){
     break;
    }
   });
 }
}
function miamiDock(g){
 if(S.zoom<8.7)return;
 var p=proj(25.718,-80.32),east=proj(25.718,-80.18);
 if(p.y<-40||p.y>H+40||p.x>W+40||east.x<-40)return;
 var x=p.x;
 if(!floridaGroundAt(x,p.y))return;
 while(x<east.x&&floridaGroundAt(x,p.y))x+=2;
 var length=Math.min(57,16*Math.pow(2,(S.zoom-8.7)*.36));
 if(x>=east.x||floridaGroundAt(x+length,p.y))return;
 var y=p.y;
 g.fillStyle='#5f7480';g.fillRect(x-3,y+2,length+4,5);
 g.fillStyle='#b28a70';g.fillRect(x-4,y-3,length+4,6);
 g.fillStyle='#ebc99f';g.fillRect(x-4,y-3,length+4,2);
 for(var i=3;i<length;i+=6){
  g.fillStyle='#836a67';g.fillRect(x+i,y-4,2,9);
  g.fillStyle='#f6d7a2';g.fillRect(x+i,y-4,2,2);
 }
}
function miamiPlaza(g,b){
 var p=b.p,s=b.h/76,step=Math.max(2,Math.round(3*s));
 for(var y=-8*s;y<=25*s;y+=step)for(var x=-66*s;x<67*s;x+=step){
  var px=p.x+x,py=p.y+y;
  var edge=Math.abs(x)/(68*s)+Math.abs(y-7*s)/(35*s);
  if(edge>1.23||!floridaFooting(px+step/2,py,step/2))continue;
  var ix=Math.round(x/step),iy=Math.round(y/step);
  g.fillStyle=edge>1?'rgba(204,163,122,.36)':iy%3===0?'#d5a492':(ix+iy)%4===0?'#e8c4a0':'#ddb292';
  g.fillRect(px,py,step,step);
 }
}
function floridaGroundProp(g,name,x,y,h){
 var art=artLoad(name);
 if(!art.ok)return false;
 var radius=Math.max(2,h*art.img.width/art.img.height*.32);
 if(!floridaFooting(x,y,radius))return false;
 drawArt(g,name,x,y,h,DPR);
 return true;
}
function floridaSprite(g,b){
 if(b.c[0]==='key-west'&&b.compact){
  var x=Math.round(b.p.x),y=Math.round(b.p.y),w=b.w,h=b.h;
  g.fillStyle='#968379';g.fillRect(x-w*.5,y-2,w,2);
  g.fillStyle='#9a5e6e';g.fillRect(x-w*.29,y-h*.74,w*.57,h*.65);
  g.fillStyle='#f5d7b3';g.fillRect(x-w*.32,y-h*.6,w*.63,h*.24);
  g.fillRect(x-w*.32,y-h*.22,w*.63,h*.13);
  g.fillStyle='#ffe4a8';g.fillRect(x-w*.24,y-h*.86,w*.46,h*.13);
  g.fillStyle='#aa617b';g.fillRect(x-w*.40,y-h*.96,w*.8,h*.1);
  return;
 }
 var c=b.c,asset=artLoad('fl-city-'+(c[6]||c[0]));
 if(!asset.ok)return;
 var img=asset.img;
 // Skip the long painted base row on pack art. Ground and shadows are drawn independently.
 var crop=Math.round(img.height*(c[0]==='tampa'?.19:c[0]==='st-petersburg'?.025:.085));
 var h=img.height-crop,drawHeight=b.h*h/img.height;
 g.save();g.imageSmoothingEnabled=false;
 g.drawImage(img,0,0,img.width,h,Math.round(b.x),Math.round(b.p.y-drawHeight),b.w,drawHeight);
 g.restore();
}
function floridaCityGround(g,b){
 if(S.zoom<6.3)return;
 var step=3,p=b.p;
 for(var dy=-10;dy<=16;dy+=step)for(var dx=-b.w*.49;dx<b.w*.49;dx+=step){
  var x=p.x+dx,y=p.y+dy,edge=Math.abs(dx)/(b.w*.5)+Math.abs(dy-4)/30;
  if(edge>1.1||!floridaFooting(x+step/2,y,step/2))continue;
  g.fillStyle=edge<.77?'rgba(211,182,132,.55)':'rgba(185,170,117,.3)';g.fillRect(x,y,step,step);
 }
}
function floridaDistrictDetails(g,b,foreground){
 if(S.zoom<7.3||b.c[0]==='miami')return;
 var list={
  jacksonville:[[.52,.05,'pack-oak'],[-.46,.22,'story-cottage']],
  orlando:[[-.50,.18,'pack-cherry'],[.38,.32,'pack-flowers']],
  tampa:[[-.58,.12,'fl-prop-sailboat','water']],
  'st-petersburg':[[-.48,.22,'fl-prop-beach-umbrella-chairs']],
  'cape-canaveral':[[-.47,.12,'pack-bush'],[.46,.10,'story-cottage']],
  'west-palm-beach':[[-.48,.25,'fl-nature-palm-bent']],
  'fort-lauderdale':[[.57,.10,'fl-prop-yacht','water'],[-.40,.25,'fl-nature-palm-bent']],
  sarasota:[[.48,.22,'fl-nature-palm-small']],
  'fort-myers':[[.46,.27,'fl-nature-palm-bent']],
  'key-west':[[.35,.22,'fl-nature-palm-small']]
 }[b.c[0]]||[];
 list.forEach(function(a){
  if((a[1]>.10)!==foreground)return;
  var x=b.p.x+a[0]*b.w,y=b.p.y+a[1]*b.h;
  if(terrainAt(x,y)!==(a[3]||'land'))return;
  var h=b.h*(a[2]==='pack-flowers'?.16:.40);
  if(a[3]==='water'){
   if(!floridaGroundAt(x-6,y)&&!floridaGroundAt(x+6,y))drawArt(g,a[2],x,y,h,DPR);
  }else floridaGroundProp(g,a[2],x,y,h);
 });
 if(b.c[0]==='orlando'&&!foreground)orlandoWheel(g,b);
}
function orlandoWheel(g,b){
 var x=b.p.x+b.w*.57,y=b.p.y-b.h*.28,r=b.h*.22;
 if(terrainAt(x,b.p.y)!=='land')return;
 g.save();g.lineWidth=Math.max(1,r*.08);g.strokeStyle='#976381';
 g.beginPath();g.moveTo(x-r*.53,b.p.y+1);g.lineTo(x,y);g.lineTo(x+r*.53,b.p.y+1);g.stroke();
 g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke();
 g.strokeStyle='#e5b0aa';g.beginPath();g.arc(x,y,r*.88,0,Math.PI*2);g.stroke();
 for(var i=0;i<8;i++){
  var a=i*Math.PI/4,px=x+r*Math.cos(a),py=y+r*Math.sin(a),w=Math.max(3,r*.2);
  g.strokeStyle='#e6bda8';g.beginPath();g.moveTo(x,y);g.lineTo(px,py);g.stroke();
  g.fillStyle=i%2?'#e39cb2':'#ffdc9e';g.fillRect(px-w/2,py-w/2,w,w);
 }
 g.fillStyle='#f5d3a0';g.fillRect(x-2,y-2,4,4);g.restore();
}
function floridaScenery(g){
 if(S.zoom<5.55||!TER.px)return;
 var nw=proj(31.05,-87.8),se=proj(24.15,-79.7);
 if(nw.x>W+200||se.x<-200||nw.y>H+160||se.y<-160)return;
 floridaTerrain(g);floridaLakes(g);floridaRoads(g);
 floridaPlanting(g);
}
function floridaArchitecture(g,scenery){
 FLORIDA_LAYOUT.slice().sort(function(a,b){return a.p.y-b.p.y;}).forEach(function(b){
  if(scenery)floridaCityGround(g,b);
  if(b.c[0]==='miami'){
   if(scenery)miamiWaterfront(g,b,false);
   miamiCity(g,b);
   if(scenery)miamiWaterfront(g,b,true);
   return;
  }
  if(scenery)floridaDistrictDetails(g,b,false);
  floridaSprite(g,b);
  if(scenery)floridaDistrictDetails(g,b,true);
 });
}
function floridaLabel(text,x,y,size){
 ctx.save();ctx.font='600 '+size+'px "Pixelify Sans",monospace';ctx.textAlign='center';ctx.textBaseline='alphabetic';
 var half=ctx.measureText(text).width/2,box={x:x-half-3,y:y-size,w:half*2+6,h:size+3};
 if(labelFree(box)){
  labelBoxes.push(box);ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='#574452';ctx.fillStyle='#fff2df';
  ctx.strokeText(text,x,y);ctx.fillText(text,x,y);
 }
 ctx.restore();
}
function floridaStateLabel(){
 if(window.OW_FLORIDA_ART_REVIEW||S.zoom<5.6||S.zoom>8.15)return;
 var p=proj(27.0,-81.37);
 if(p.x>35&&p.x<W-35&&p.y>50&&p.y<H-40)floridaLabel('F L O R I D A',p.x,p.y,18);
}
function floridaWorldLandmark(lm){
 var c=FLORIDA_CITY_BY_ID[lm[0]];if(!c)return false;
 var box=FLORIDA_LAYOUT.find(function(b){return b.c===c;});
 if(!box||window.OW_FLORIDA_ART_REVIEW)return true;
 addHit({x:box.x-4,y:box.y-8,w:box.w+8,h:box.p.y-box.y+18},{kind:'landmark',id:c[0]});
 if(c[0]==='miami'){
  var height=Math.min(26,Math.max(16,box.h*.27));
  drawArt(ctx,'fl-heart-pin',box.p.x+box.w*.38,box.y+height*.52,height,DPR);
  if(S.zoom>4.55)floridaLabel('Miami',box.p.x,Math.max(21,box.y-8),15);
 }else if(S.zoom>=6.15)floridaLabel(c[1],box.p.x,Math.max(21,box.y-9),13);
 return true;
}
