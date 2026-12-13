/* Geographic Florida scenery. Coordinates are simplified for the story map. */
var FLORIDA_CITIES=[
 ['miami','Miami',25.7617,-80.1918,76,4.2],
 ['jacksonville','Jacksonville',30.3322,-81.6557,82,4.65],
 ['orlando','Orlando',28.5383,-81.3792,112,4.85],
 ['tampa','Tampa',27.9506,-82.4572,104,5.0],
 ['key-west','Key West',24.5551,-81.78,71,5.9],
 ['cape-canaveral','Cape Canaveral',28.3922,-80.6077,59,6.65],
 ['west-palm-beach','West Palm Beach',26.7153,-80.0534,49,7.15],
 ['fort-lauderdale','Fort Lauderdale',26.1224,-80.1373,52,7.8,'west-palm-beach'],
 ['st-petersburg','St. Petersburg',27.7676,-82.6403,52,7.8],
 ['sarasota','Sarasota',27.3364,-82.5307,49,7.5],
 ['fort-myers','Fort Myers',26.6406,-81.8723,49,7.2],
 ['naples','Naples',26.142,-81.7948,45,7.55,'sarasota']
];
var FLORIDA_CITY_BY_ID={}, FLORIDA_LAYOUT=[], FLORIDA_ROUTE_POINTS=[], FLORIDA_BEACH_BOXES=[];
var FLORIDA_ART_DISTRICTS={
 orlando:{name:'fl-orlando-gardens',max:160,anchor:[28.62,-81.31]},
 tampa:{name:'fl-tampa-harbor',max:150,anchor:[27.91,-82.40]},
 'key-west':{name:'fl-key-west-harbor',max:107}
};
var FLORIDA_DISTRICT_VIEWS={
 miami:[25.92,-80.77,8.53],
 'south-beach':[25.801,-80.135,11.79],
 orlando:[28.72,-81.31,8.85],
 tampa:[27.99,-82.07,9.05],
 'key-west':[24.599,-81.762,11.25]
};
FLORIDA_CITIES.forEach(function(c){
 FLORIDA_CITY_BY_ID[c[0]]=c;
 if(!LANDMARKS.some(function(l){return l[0]===c[0];}))
  LANDMARKS.push([c[0],c[1],c[2],c[3],'skyline','A stop in our Florida adventure.',1]);
});
// Short neighborhood roads meet the existing coastal highway and causeway.
var MIAMI_STREETS=[

 [[26.35,-80.30],[26.46,-80.43],[26.502,-80.58],[26.47,-80.74],[26.445,-80.93],[26.33,-81.11]],
 [[26.502,-80.58],[26.33,-80.59],[26.105,-80.60],[25.93,-80.65],[25.793,-80.64]],
 [[26.33,-81.11],[26.11,-81.06],[25.96,-81.04],[25.789,-80.90],[25.688,-80.86],[25.60,-80.74],[25.55,-80.55],[25.50,-80.45]],
 [[25.789,-80.90],[25.771,-80.74],[25.777,-80.55],[25.779,-80.40],[25.778,-80.32]]
];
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
 [25.821,-80.131,.049,.101,.10],[25.752,-80.143,.044,.062,.28],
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
  var margin=Math.max(a[2],a[3])*unit*pixel*1.2+20;
  if(p.x<-margin||p.x>W+margin||p.y<-margin||p.y>H+margin)return;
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
function floridaPlacement(c,size){
 size=size||1;
 var zoom=S.zoom,miami=c[0]==='miami';
 var district=FLORIDA_ART_DISTRICTS[c[0]],styled=district?artLoad(district.name):null;
 var art=miami?null:styled&&styled.ok?styled:artLoad('fl-city-'+(c[6]||c[0]));
 if(art&&!art.ok)return null;
 var key=c[0]+'/'+zoom+'/'+size+'/'+Boolean(styled&&styled.ok);
 if(FLORIDA_PLACEMENTS.has(key))return FLORIDA_PLACEMENTS.get(key);
 var mask=floridaLandMask(),factor=Math.pow(2,mask.z-zoom);
 var min=miami?41:district&&zoom>=5.9?31:c[5]<6?26:24;
 var height=Math.round(Math.max(min,Math.min(c[4]*2.65,c[4]*Math.pow(2,(zoom-8.25)*.54))));
 var regional=miami?cloudEase(5.35,6.45,zoom)*(1-cloudEase(7.3,8.55,zoom)):0;
 if(miami){
  height=Math.round(Math.max(38,Math.min(250,height*(1+.87*cloudEase(5.5,8.65,zoom)+.84*regional))));
 }
 if(district)height=Math.min(height,district.max);
 height*=size;
 var keyWest=c[0]==='key-west';
 var compact=(miami&&zoom<5.7)||(keyWest&&zoom<8.35);
 var aspect=miami?(compact?1.28:1.86+.06*regional):keyWest&&compact?.41:art.img.width/art.img.height;
 var plot=district&&district.anchor?district.anchor:[c[2],c[3]];
 // The mainland skyline must never move onto the barrier island.
 var startX=lngToWX((miami&&zoom>9?-80.32:plot[1])-.66*regional,mask.z),startY=latToWY(plot[0]+.34*regional,mask.z);
 var coastDirection={miami:-1,tampa:1,'st-petersburg':1,'cape-canaveral':-1,'west-palm-beach':-1,
  'fort-lauderdale':-1,sarasota:1,'fort-myers':1,naples:1}[c[0]]||0;
 var result=null;
 var scales=miami?[1,.91,.82,.73,.64,.55,.45,.33,.26]:[1,.82,.66,.50,.36,.26,.18,.12];
 for(var n=0;n<scales.length&&!result;n++){
  var h=height*scales[n],width=h*aspect;
  var halfWidth=keyWest&&compact?1:width*factor*.49;
  var left=halfWidth,right=halfWidth;
  var back=h*factor*(miami?(compact?.32:.37-.17*regional):keyWest&&compact?.003:.11);
  var front=h*factor*(miami?(compact?0:.20-.06*regional):keyWest&&compact?.003:.053);
  var tolerance=zoom<5.7?1.1:zoom<7?2.3:4;
  var safety=keyWest?0:Math.max(1.4,tolerance*factor);
  function fits(x,y){
   if(miami&&wxToLng(x+right,mask.z)>-80.203)return false;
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
  var x0=startX+coastDirection*left*.35*(1-.8*regional);
  for(var r=0;r<=reach&&!result;r+=stride){
   var count=r?Math.max(8,Math.ceil(2*Math.PI*r/stride)):1;
   for(var i=0;i<count;i++){
    var angle=(coastDirection<0?Math.PI:0)+i*2*Math.PI/count;
    var x=x0+Math.cos(angle)*r,y=startY+Math.sin(angle)*r;
    if(!fits(x,y))continue;
    result={lat:wyToLat(y,mask.z),lng:wxToLng(x,mask.z),h:h,w:width,compact:compact,painted:Boolean(styled&&styled.ok)};
    break;
   }
  }
 }
 if(FLORIDA_PLACEMENTS.size>480)FLORIDA_PLACEMENTS.clear();
 FLORIDA_PLACEMENTS.set(key,result);
 return result;
}
function floridaCityBox(c,size){
 var position=floridaPlacement(c,size);if(!position)return null;
 var point=proj(position.lat,position.lng),miami=c[0]==='miami';
 var w=position.w,h=position.h;
 var top=miami?(position.compact?1.29:S.zoom<7.5?1.17:1.08):1;
 return {c:c,x:point.x-w*.5,y:point.y-h*top,w:w,h:h,p:point,compact:position.compact,painted:position.painted};
}
function floridaOnScreen(b,pad){
 return b.x+b.w>=-pad&&b.x<=W+pad&&b.y+b.h>=-pad&&b.y<=H+pad;
}
function floridaPrepare(){
 FLORIDA_LAYOUT=[];
 if(S.mode!=='map')return;
 FLORIDA_CITIES.forEach(function(c){
  if(c[0]==='miami'&&S.zoom<4.75){
   // At continental scale the city's icon points to its real coordinate.
   // No peninsula-sized footprint or displaced geographic pin.
   var q=proj(c[2],c[3]);
   FLORIDA_LAYOUT.push({c:c,x:q.x-21,y:q.y-33,p:q,w:42,h:29,compact:true,icon:true});return;
  }
  if(S.zoom<c[5])return;
  var anchor=proj(c[2],c[3]);
  // The marker may be offshore on the simplified map at street zoom.
  var margin=Math.max(500,180*Math.pow(2,S.zoom-9));
  if(anchor.x < -margin || anchor.x > W+margin || anchor.y < -margin || anchor.y > H+margin)return;
  var fractions=c[5]<6?[1,.82,.66,.53]:[1];
  for(var i=0;i<fractions.length;i++){
   var b=floridaCityBox(c,fractions[i]);if(!b||!floridaOnScreen(b,75))continue;
   if(FLORIDA_LAYOUT.some(function(a){
    return b.x<a.x+a.w+4&&b.x+b.w+4>a.x&&b.y<a.p.y+4&&b.p.y+4>a.y;
   }))continue;
   FLORIDA_LAYOUT.push(b);break;
  }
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
 var width=Math.max(2.6,Math.min(7.6,3.35+(z-6)*.85));
 g.save();g.lineJoin='round';g.lineCap='round';g.globalAlpha=cloudEase(5.8,6.55,z);
 FLORIDA_ROADS.forEach(function(road){
  var points=floridaSpline(road.p.map(function(p){return proj(p[0],p[1]);}));
  FLORIDA_ROUTE_POINTS.push.apply(FLORIDA_ROUTE_POINTS,points.filter(Boolean));
  if(road.id&&z>=6.3){
   var coast=road.id==='95'||road.id==='1';
   townDrive(coast?'coast':'inland',points,coast?2:1,function(p){
    return floridaGroundAt(p.x,p.y)&&!floridaAvoid(p.x,p.y,9);
   });
  }
  var roadWidth=road.id?width:Math.max(1.5,width*.68);
  floridaTrace(g,points,false);
  g.strokeStyle='rgba(108,118,68,.34)';g.lineWidth=roadWidth+5;g.stroke();
  g.strokeStyle='#ad826e';g.lineWidth=roadWidth+2;g.stroke();
  g.strokeStyle=road.id==='1'?'#a67b74':'#826370';g.lineWidth=roadWidth;g.stroke();
  g.strokeStyle='#fff2ca';g.lineWidth=Math.max(.8,roadWidth*.16);
  g.setLineDash(z<8?[3,6]:[5,6]);g.stroke();g.setLineDash([]);
  if(road.id&&z>=6.55)floridaRoadVerge(g,points,roadWidth);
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
 miamiStreets(g);
 FLORIDA_SPANS.forEach(function(s){floridaBridge(g,s,width);});
 if(z>=6.55){
  [[28.95,-80.93,'95'],[27.32,-81.99,'75'],[28.21,-81.79,'4'],[24.83,-80.81,'1']].forEach(function(a){
   var p=proj(a[0],a[1]),x=Math.round(p.x+9),y=Math.round(p.y-4);
   if(!floridaFooting(x,y,7)||floridaAvoid(x,y,7))return;
   g.fillStyle='#fff3cf';g.fillRect(x-8,y-8,16,12);g.fillRect(x-5,y+4,10,3);
   g.fillStyle='#456e91';g.fillRect(x-7,y-5,14,8);g.fillRect(x-4,y+3,8,3);
   g.fillStyle='#bf6666';g.fillRect(x-7,y-7,14,2);
   g.fillStyle='#fff3cf';g.font='10px "Pixelify Sans",monospace';g.textAlign='center';g.fillText(a[2],x,y+3);
  });
 }
 g.restore();
}
function miamiStreets(g){
 var z=S.zoom;if(z<6.23)return;
 var coast=proj(26.60,-80.25),grove=proj(25.45,-81.2);
 if(coast.x<-130||grove.x>W+130||grove.y<-130||coast.y>H+130)return;
 var wide=Math.min(5.8,Math.max(2.2,2.55+(z-7)*.68));
 g.save();g.globalAlpha*=cloudEase(6.23,7.45,z);
 MIAMI_STREETS.forEach(function(street,i){
  var points=floridaSpline(street.map(function(p){return proj(p[0],p[1]);}));
  FLORIDA_ROUTE_POINTS.push.apply(FLORIDA_ROUTE_POINTS,points.filter(Boolean));
  floridaTrace(g,points,false);
  g.strokeStyle='rgba(111,100,69,.40)';g.lineWidth=wide+3;g.stroke();
  g.strokeStyle=i===0||i===3?'#dcad87':'#d2ab86';g.lineWidth=wide;g.stroke();
  if(i===0&&z>7.55)townDrive('inland',points,1,function(p){
   return floridaGroundAt(p.x,p.y)&&!floridaAvoid(p.x,p.y,9);
  });
  if(z>=8.1&&i===0){
   g.setLineDash([3,7]);g.strokeStyle='#ffedbf';g.lineWidth=1;g.stroke();g.setLineDash([]);
  }
 });
 g.restore();
}
function floridaRoadVerge(g,points,width){
 var lastX=-10000,lastY=-10000;
 var unit=Math.pow(2,9-S.zoom),west=lngToWX(S.center.lng,9)-W*unit/2,north=latToWY(S.center.lat,9)-H*unit/2;
 points.forEach(function(p,i){
  if(!p||p.x<5||p.x>W-5||p.y<4||p.y>H-5||Math.hypot(lastX-p.x,lastY-p.y)<28)return;
  var next=points[i+1];if(!next||!floridaGroundAt(p.x,p.y))return;
  var gx=Math.floor((west+p.x*unit)/22),gy=Math.floor((north+p.y*unit)/22);
  var r=terHash(gx,gy,381);if(r<.47)return;
  var dx=next.x-p.x,dy=next.y-p.y,len=Math.hypot(dx,dy)||1,side=r>.74?1:-1;
  var x=p.x-dy/len*side*(width+5),y=p.y+dx/len*side*(width+5);
  if(!floridaFooting(x,y,5)||floridaAvoid(x,y,11))return;
  lastX=p.x;lastY=p.y;
  g.fillStyle='#b3bc69';g.fillRect(x-3,y,7,2);
  g.fillStyle=r>.8?'#e7a9ab':'#f2cf81';g.fillRect(x,y-2,2,2);
  if(r>.86)g.fillRect(x+4,y-1,2,2);
 });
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
 [26.09,-80.22,.075,'palm'],[26.74,-80.28,.085,'palm'],[26.10,-81.66,.15,'palm'],
 [30.27,-81.85,.17,'pink'],[29.98,-82.21,.22,'oak'],[29.78,-81.59,.15,'palm'],
 [29.23,-82.42,.20,'oak'],[29.05,-81.23,.13,'pink'],[28.72,-81.15,.13,'palm'],
 [28.39,-82.24,.20,'pink'],[28.0,-80.78,.13,'palm'],[27.53,-82.17,.19,'palm'],
 [27.25,-81.11,.17,'pink'],[27.02,-81.45,.22,'oak'],[26.74,-81.47,.21,'palm'],
 [26.62,-80.67,.18,'wet'],[26.26,-80.48,.14,'palm'],[26.052,-80.42,.094,'palm'],
 [26.09,-80.93,.104,'oak'],[26.47,-80.75,.082,'palm'],[25.96,-81.02,.14,'pink'],[25.52,-80.68,.096,'palm'],
 [25.46,-80.59,.13,'palm'],
 [30.04,-82.93,.21,'pink'],[29.65,-82.08,.19,'oak'],[29.27,-81.93,.16,'pink'],
 [28.89,-81.78,.18,'palm'],[28.63,-82.42,.15,'oak'],[28.15,-81.48,.13,'pink'],
 [27.72,-81.53,.16,'palm'],[27.41,-80.65,.11,'pink'],[26.89,-81.83,.13,'oak'],
 [26.52,-80.28,.09,'palm'],[25.59,-80.47,.08,'palm']
];
var FLORIDA_PROPS=[
 [25.66,-80.10,'fl-prop-yacht',26,'water'],[25.84,-80.11,'fl-prop-sailboat',22,'water'],
 [25.934,-80.14,'fl-prop-sailboat',21,'water'],
 [27.86,-82.49,'fl-prop-sailboat',21,'water'],[26.072,-80.103,'fl-prop-yacht',23,'water'],
 [24.63,-81.37,'fl-prop-sailboat',22,'water'],[25.67,-80.79,'fl-prop-alligator',17,'land'],
 [26.06,-80.87,'fl-prop-flamingo',19,'land'],[28.47,-81.57,'pack-cherry',27,'land'],
 [28.56,-81.35,'pack-cherry',25,'land'],[27.71,-82.68,'fl-prop-beach-umbrella-chairs',18,'land'],
 [26.13,-81.83,'fl-prop-lifeguard-hut',18,'land'],
 [24.673,-81.375,'fl-nature-palm-bent',18,'land'],[24.643,-81.554,'fl-nature-palm-small',16,'land'],
 [24.747,-80.983,'pack-bush',11,'land'],[24.903,-80.658,'fl-nature-palm-small',15,'land']
];
var FLORIDA_TERRAIN_TILE=document.createElement('canvas');
var FLORIDA_GRASS_LOW=[132,166,86],FLORIDA_GRASS_LIT=[176,201,113];
var FLORIDA_SAND=[247,209,153],FLORIDA_WET_SAND=[222,175,120];
var FLORIDA_DEEP_WATER=[24,124,172],FLORIDA_SHALLOWS=[65,192,194],FLORIDA_FOAM=[224,248,226];
function floridaBlend(a,b,t){
 return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
}
function floridaTerrain(g){
 var z=S.zoom,step=z>=9?2:2.5,pad=18;
 var nw=proj(31.1,-87.95),se=proj(24.12,-79.55);
 var originX=lngToWX(S.center.lng,z)-W/2,originY=latToWY(S.center.lat,z)-H/2;
 // Sampling stays aligned to the Mercator grid as the camera pans.
 var left=Math.floor((originX+Math.max(0,nw.x))/step)*step-originX-pad*step;
 var top=Math.floor((originY+Math.max(0,nw.y))/step)*step-originY-pad*step;
 var cols=Math.ceil((Math.min(W,se.x)-left)/step)+pad,rows=Math.ceil((Math.min(H,se.y)-top)/step)+pad;
 if(cols<=pad*2||rows<=pad*2)return;
 var surface=new Uint8Array(cols*rows),distance=new Uint16Array(surface.length);
 var xs=new Float64Array(cols),ys=new Float64Array(rows);
 var mask=floridaLandMask(),unit=Math.pow(2,mask.z-z);
 for(var ix=0;ix<cols;ix++)xs[ix]=wxToLng(originX+left+ix*step,z);
 for(var iy=0;iy<rows;iy++)ys[iy]=wyToLat(originY+top+iy*step,z);
 for(var y=0;y<rows;y++)for(var x=0;x<cols;x++){
  var wx=(originX+left+x*step)*unit,wy=(originY+top+y*step)*unit;
  surface[y*cols+x]=floridaMaskAt(mask,wx,wy)?1:0;
 }
 // Distance to coast on the shared land mask, including offscreen neighbors.
 distance.fill(512);
 for(var y=1;y<rows-1;y++)for(var x=1;x<cols-1;x++){
  var i=y*cols+x,s=surface[i];
  if(s!==surface[i-1]||s!==surface[i-cols]||s!==surface[i+1]||s!==surface[i+cols])distance[i]=0;
 }
 for(var y=1;y<rows-1;y++)for(var x=1;x<cols-1;x++){
  var i=y*cols+x;
  distance[i]=Math.min(distance[i],distance[i-1]+3,distance[i-cols]+3,distance[i-cols-1]+4,distance[i-cols+1]+4);
 }
 for(var y=rows-2;y>=1;y--)for(var x=cols-2;x>=1;x--){
  var i=y*cols+x;
  distance[i]=Math.min(distance[i],distance[i+1]+3,distance[i+cols]+3,distance[i+cols+1]+4,distance[i+cols-1]+4);
 }
 var tile=FLORIDA_TERRAIN_TILE;
 if(tile.width!==cols||tile.height!==rows){tile.width=cols;tile.height=rows;}
 var tc=tile.getContext('2d'),frame=tc.createImageData(cols,rows),rgba=frame.data;
 for(var y=pad;y<rows-pad;y++)for(var x=pad;x<cols-pad;x++){
  var i=y*cols+x,lat=ys[y],lng=xs[x],weight=floridaWeight(lat,lng);
  if(weight<.015)continue;
  var d=(distance[i]+1)*step/3,shade,alpha=.96*weight;
  var low=terNoise(lng*7.6,lat*7.6),medium=terNoise(lng*34+low*.65,lat*34),grain=terHash(Math.round((originX+left+x*step)/step),Math.round((originY+top+y*step)/step),92);
  if(surface[i]){
   var glade=cloudEase(.15,.9,low*.57+medium*.35+grain*.08);
   shade=floridaBlend(FLORIDA_GRASS_LOW,FLORIDA_GRASS_LIT,glade);
   var wetlands=(1-cloudEase(26.08,26.58,lat))*cloudEase(-81.44,-81.04,lng)*(1-cloudEase(-80.47,-80.31,lng));
   shade=floridaBlend(shade,[87+medium*33,139+medium*17,89+medium*24],wetlands*.73);
   var beach=(lat<26.18||lng>-82.55?11:8)+(low-.5)*8;
   if(lat>25.69&&lat<25.92&&lng>-80.195){
    var oceanSide=cloudEase(-80.144,-80.109,lng);
    beach+=Math.min(104,18*Math.pow(2,(z-10)*.79))*(.45+oceanSide*.55);
   }
   if(d<beach+6){
    var sand=floridaBlend(FLORIDA_WET_SAND,FLORIDA_SAND,cloudEase(0,beach*.65,d));
    shade=floridaBlend(sand,shade,cloudEase(beach-3,beach+4,d));
   }
   if(d>beach+5&&grain>.94){shade[0]+=13;shade[1]+=9;shade[2]+=1;}
  }else{
   var shelf=1-cloudEase(6,38+low*20,d);
   shade=floridaBlend(FLORIDA_DEEP_WATER,FLORIDA_SHALLOWS,shelf);
   shade=floridaBlend(shade,FLORIDA_FOAM,(1-cloudEase(0,4,d))*(grain>.43?.79:.43));
   var breakWater=8+medium*7;
   if(Math.abs(d-breakWater)<1.6&&low>.34&&terNoise(lng*103,lat*103)>.48)
    shade=floridaBlend(shade,FLORIDA_FOAM,.59);
   else if(d>8&&d<32&&medium>.53&&grain>.97)shade=floridaBlend(shade,FLORIDA_FOAM,.48);
   alpha=weight*(.92*shelf+.22*(1-shelf));
  }
  var p=i*4,m=(grain-.45)*(surface[i]?8:4);
  rgba[p]=shade[0]+m;rgba[p+1]=shade[1]+m;rgba[p+2]=shade[2]+m;rgba[p+3]=alpha*255;
 }
 tc.putImageData(frame,0,0);
 g.save();g.imageSmoothingEnabled=false;g.drawImage(tile,left,top,cols*step,rows*step);g.restore();
}
function floridaMeadowMarks(g){
 var z=S.zoom;if(z<6.1)return;
 var a=unproj(0,0),b=unproj(W,H),cell=z<8?.088:z<10?.038:.013;
 var loX=Math.floor(Math.max(-87.8,a.lng)/cell),hiX=Math.ceil(Math.min(-79.7,b.lng)/cell);
 var loY=Math.floor(Math.max(24.2,b.lat)/cell),hiY=Math.ceil(Math.min(31.05,a.lat)/cell);
 for(var iy=loY;iy<=hiY;iy++)for(var ix=loX;ix<=hiX;ix++){
  var roll=terHash(ix,iy,110),lat=(iy+terHash(ix,iy,111))*cell,lng=(ix+terHash(ix,iy,112))*cell;
  var m=terNoise(lng*17,lat*17),p=proj(lat,lng);
  if(roll>.32+m*.36||m<.24||floridaWeight(lat,lng)<.2||p.x<0||p.x>W||p.y<0||p.y>H)continue;
  if(!floridaFooting(p.x,p.y,7)||!floridaGroundAt(p.x+14,p.y)||!floridaGroundAt(p.x-14,p.y)||floridaAvoid(p.x,p.y,4))continue;
  var x=Math.round(p.x),y=Math.round(p.y),scale=z>=9?2:1;
  g.fillStyle=m>.55?'#6d9b4c':'#adc168';g.fillRect(x-2,y,2,scale);g.fillRect(x,y-2,1,3);g.fillRect(x+2,y-1,1,2);
  if(roll<.14){
   g.fillStyle=m>.48?'#f5a9bc':'#f5d480';g.fillRect(x-1,y-3,2,scale+1);g.fillRect(x+3,y-2,2,scale);
   g.fillStyle='#fff1c8';g.fillRect(x,y-4,1,1);
  }
 }
}

function floridaLakes(g){
 var unit=256*Math.pow(2,S.zoom)/360;
 [[26.94,-80.81,.26,.23,16],[28.61,-81.82,.12,.09,17],[28.35,-81.40,.075,.052,18],
  [27.72,-81.27,.13,.052,19],[25.73,-80.86,.12,.033,20],[25.89,-80.72,.085,.031,21],
  [26.10,-80.94,.12,.047,22],[29.99,-82.18,.087,.055,23]].forEach(function(a){
  var p=proj(a[0],a[1]),rx=a[2]*unit,ry=a[3]*unit;
  if(rx<2||terrainAt(p.x,p.y)!=='land')return;
  if(FLORIDA_LAYOUT.some(function(city){
   return p.x+rx>city.x-8&&p.x-rx<city.x+city.w+8&&p.y+ry>city.p.y-city.h*.4&&p.y-ry<city.p.y+city.h*.36;
  }))return;
  var rim=Math.max(2,Math.min(7,rx*.10));
  g.fillStyle='#78974d';floridaPondShape(g,p,rx+rim+2,ry+rim+1,a[4]);
  g.fillStyle='#d0ba78';floridaPondShape(g,p,rx+rim,ry+rim,a[4]);
  g.fillStyle='#6cc5ac';floridaPondShape(g,p,rx+rim*.52,ry+rim*.52,a[4]);
  g.fillStyle='#398eb0';floridaPondShape(g,p,rx,ry,a[4]);
  if(rx>7){
   g.fillStyle='#9fd6bf';
   for(var i=0;i<Math.min(12,rx*.22);i++){
    var x=(terHash(a[4],i,88)-.5)*rx*1.15,y=(terHash(a[4],i,89)-.5)*ry;
    g.fillRect(Math.round(p.x+x),Math.round(p.y+y),Math.max(2,rx*.15*(.6+terHash(a[4],i,87))),1);
   }
  }
  if(S.zoom>=7.1&&rx>7){
   for(var j=0;j<5;j++){
    var angle=(j*.31+terHash(a[4],j,82)*.2)*Math.PI*2;
    var x=p.x+Math.cos(angle)*(rx+rim+3),y=p.y+Math.sin(angle)*(ry+rim+3);
    if(!floridaFooting(x,y,4)||floridaAvoid(x,y,10))continue;
    if(j===2){
     floridaGroundProp(g,a[4]===16?'fl-prop-flamingo':'pack-flowers',x,y,Math.min(20,9+rx*.25));
    }else floridaReeds(g,{x:x,y:y,h:Math.min(25,10+rx*.28)});
   }
  }
 });
}
function floridaPondShape(g,p,rx,ry,seed){
 var points=[];
 for(var i=0;i<12;i++){
  var theta=i*Math.PI/6,r=.88+terHash(seed,i,66)*.25;
  points.push([p.x+Math.cos(theta)*rx*r,p.y+Math.sin(theta)*ry*r]);
 }
 g.beginPath();
 var last=points[points.length-1],first=points[0];
 g.moveTo((last[0]+first[0])/2,(last[1]+first[1])/2);
 points.forEach(function(point,i){
  var next=points[(i+1)%points.length];
  g.quadraticCurveTo(point[0],point[1],(point[0]+next[0])/2,(point[1]+next[1])/2);
 });
 g.closePath();g.fill();
}
function floridaPlanting(g){
 var items=[],z=S.zoom;
 FLORIDA_GROVES.forEach(function(a,i){
  var center=proj(a[0],a[1]),r=Math.abs(proj(a[0],a[1]+a[2]).x-center.x);
  if(r<4||center.x+r<0||center.x-r>W||center.y+r<0||center.y-r>H)return;
  var count=Math.min(7+Math.round(8*cloudEase(7,9,z)),Math.ceil(r/2.8));
  for(var j=0;j<count;j++){
   var theta=terHash(i,j,148)*Math.PI*2,d=Math.sqrt(terHash(i,j,149))*r;
   var x=center.x+Math.cos(theta)*d,y=center.y+Math.sin(theta)*d*.79;
   var roll=terHash(i,j,150),h=Math.round(Math.min(44,Math.max(10,homeArtH(z)*(.22+roll*.32))));
   if(terrainAt(x,y)!=='land'||terrainAt(x+4,y+4)!=='land'||floridaAvoid(x,y,h*.42))continue;
   if(FLORIDA_ROUTE_POINTS.some(function(p){return Math.abs(p.x-x)<7&&Math.abs(p.y-y)<7;}))continue;
   var art='pack-oak';
   if(a[3]==='wet')art=roll<.43?'fl-nature-reeds':roll<.74?'pack-bush':'pack-oak';
   else if(a[3]==='pink')art=roll<.24?'pack-flowers':roll<.72?'pack-cherry':'pack-oak';
   else if(a[3]==='palm')art=roll<.21?'pack-flowers':roll<.48?'fl-nature-palm-small':roll<.83?'fl-nature-palm-bent':'pack-bush';
   else if(roll<.22)art='pack-cherry';
   else if(roll<.45)art='pack-pine';
   items.push({x:x,y:y,h:art==='pack-flowers'?h*.55:h,art:art});
  }
 });
 if(z>=6.55)FLORIDA_PROPS.forEach(function(a){
  if(z<7.6&&a[4]!=='water')return;
  var p=proj(a[0],a[1]);
  if(p.x<0||p.x>W||p.y<0||p.y>H||terrainAt(p.x,p.y)!==a[4]||floridaAvoid(p.x,p.y,5))return;
  items.push({x:p.x,y:p.y,h:a[3]*Math.min(1.7,Math.pow(2,(z-8.2)*.38)),art:a[2],water:a[4]==='water'});
 });
 items.sort(function(a,b){return a.y-b.y;}).forEach(function(item){
  if(item.art==='fl-nature-reeds'){floridaReeds(g,item);return;}
  if(item.water){
   if(floridaGroundAt(item.x-item.h*.6,item.y)||floridaGroundAt(item.x+item.h*.6,item.y))return;
   g.fillStyle='rgba(193,239,225,.72)';
   g.fillRect(item.x-item.h*.83,item.y+2,item.h*1.58,1);
   g.fillRect(item.x-item.h*.60,item.y+5,item.h*.85,1);
   drawArt(g,item.art,item.x,item.y,item.h,DPR);
  }else{
   if(!floridaFooting(item.x,item.y,item.h*.16))return;
   g.fillStyle='rgba(64,96,60,.23)';g.beginPath();g.ellipse(item.x+item.h*.15,item.y+1,item.h*.31,item.h*.13,.18,0,7);g.fill();
   drawArt(g,item.art,item.x,item.y,item.h,DPR);
  }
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
 var towers=artLoad('fl-miami-sunlit-towers'),hotels=artLoad('fl-miami-art-deco-row');
 if(towers.ok&&hotels.ok){
  var topH=b.w*towers.img.height/towers.img.width*(S.zoom<7.5?1.09:1),lowerW=b.w*.84;
  var lowerH=lowerW*hotels.img.height/hotels.img.width;
  g.save();g.imageSmoothingEnabled=false;
  g.drawImage(towers.img,Math.round(p.x-b.w/2),Math.round(p.y-topH-b.h*.13),Math.round(b.w),Math.round(topH));
  g.fillStyle='rgba(109,78,85,.23)';g.fillRect(p.x-lowerW*.44,p.y+b.h*.11-1,lowerW*.97,Math.max(2,b.h*.025));
  g.drawImage(hotels.img,Math.round(p.x-lowerW/2+b.w*.045),Math.round(p.y-lowerH+b.h*.11),Math.round(lowerW),Math.round(lowerH));
  g.restore();return;
 }
 g.save();g.translate(Math.round(p.x),Math.round(p.y));g.scale(scale,scale);
 var blocks=b.compact?MIAMI_BLOCKS.slice(1,6):MIAMI_BLOCKS;
 blocks.forEach(function(a){miamiBuilding(g,a[0],a[1],a[2],a[3],a[4],a[5]);});
 g.restore();
}
// Neighborhoods step down from the downtown towers into planted courts.
var MIAMI_NEIGHBORHOODS=[
 {lat:26.57,lng:-80.59,paint:'#d8a696',kind:'arts',buildings:[
  [-33,-2,19,28,5,2],[-13,0,27,35,5,1],[14,4,25,24,5,0]
 ],plants:[
  [-40,4,'fl-nature-palm-bent',27],[38,17,'fl-nature-palm-small',26],
  [-30,21,'pack-flowers',12],[9,17,'pack-flowers',12],[18,21,'fl-prop-streetlight',13]
 ]},
 {lat:26.52,lng:-80.92,paint:'#d7bd91',kind:'garden',buildings:[],plants:[
  [-31,5,'fl-nature-palm-bent',29],[-17,-3,'pack-cherry',22],[33,10,'fl-nature-palm-small',26],
  [14,12,'fl-prop-gazebo',23],[-24,21,'pack-flowers',12],[-5,19,'bench',9]
 ]},
 {lat:25.62,lng:-80.77,paint:'#d2b18d',kind:'grove',buildings:[
  [-26,-3,22,22,5,2],[-3,4,25,21,5,0]
 ],plants:[
  [-36,6,'pack-oak',28],[31,10,'fl-nature-palm-bent',26],[16,18,'pack-flowers',13],
  [-24,18,'fl-nature-palm-small',23],[-3,21,'fl-prop-streetlight',13]
 ]}
];
function miamiNeighborhoods(g){
 var z=S.zoom;if(z<6.25)return;
 var scale=Math.min(2.25,Math.max(.50,Math.pow(2,(z-8.74)*.83)));
 var show=cloudEase(6.25,7.45,z);
 MIAMI_NEIGHBORHOODS.forEach(function(block){
  var p=proj(block.lat,block.lng);
  if(p.x<-100*scale||p.x>W+100*scale||p.y<-75*scale||p.y>H+75*scale||
    !floridaFooting(p.x,p.y,5*scale)||floridaAvoid(p.x,p.y+10*scale,7*scale))return;
  g.save();g.globalAlpha*=show;
  var step=Math.max(2,Math.round(scale*3)),half=40*scale;
  for(var dy=-8*scale;dy<23*scale;dy+=step)for(var dx=-half;dx<half;dx+=step){
   var edge=Math.abs(dx)/half+Math.abs(dy-7*scale)/(31*scale);
   var x=p.x+dx,y=p.y+dy;
   if(edge>1.15||!floridaFooting(x+step*.5,y,step*.5))continue;
   var tile=terHash(Math.floor(dx/step),Math.floor(dy/step),215);
   g.fillStyle=edge>1?'rgba(200,172,124,.39)':tile>.70?'#ebc8a0':block.paint;
   g.fillRect(x,y,step,step);
  }
  if(block.kind==='garden'){
   miamiGardenPool(g,p.x-1*scale,p.y+5*scale,11*scale);
  }
  block.buildings.forEach(function(a){
   var x=p.x+a[0]*scale,y=p.y+a[1]*scale,w=a[2],h=a[3],d=a[4];
   if(!floridaFooting(x+(w+d)*scale*.5,y,(w+d)*scale*.53)||
     !floridaFooting(x+w*scale*.5,y-d*scale,w*scale*.5))return;
   g.save();g.translate(Math.round(x),Math.round(y));g.scale(scale,scale);
   miamiBuilding(g,0,0,w,h,d,a[5]);
   if(block.kind==='arts'&&a[5]===1){
    g.fillStyle='#fff0c9';g.fillRect(3,-18,w-7,11);g.fillStyle='#557d95';g.fillRect(4,-17,w-9,9);
    g.fillStyle='#ef9aaa';g.fillRect(7,-14,4,5);g.fillRect(11,-16,4,7);
    g.fillStyle='#fbd29b';g.fillRect(16,-15,4,6);
   }
   g.restore();
  });
  block.plants.forEach(function(a){
   if(z<8&&a[3]<22)return;
   floridaGroundProp(g,a[2],p.x+a[0]*scale,p.y+a[1]*scale,a[3]*scale);
  });
  g.restore();
 });
}
function miamiGardenPool(g,x,y,r){
 if(!floridaFooting(x,y,r+2)||!floridaFooting(x,y-r*.51,r*.75))return;
 [[r+2,.58,'#b18d71'],[r+1,.49,'#f3d7aa'],[r-1,.4,'#5daea9'],[r*.72,.29,'#7fc8c0']].forEach(function(ring){
  g.beginPath();g.ellipse(x,y,ring[0],r*ring[1],0,0,Math.PI*2);g.fillStyle=ring[2];g.fill();
 });
 g.fillStyle='#fbebbc';g.fillRect(x-1,y-r*.63,2,r*.66);
 g.fillStyle='#d0eee1';g.fillRect(x-r*.48,y-1,r*.96,1);
}
function miamiWaterfront(g,b,props){
 var p=b.p, s=b.h/76;
 if(S.zoom<6.4)return;
 var mark=proj(25.64,-80.37);
 var points=[{x:p.x-51*s,y:p.y+14*s},{x:p.x-18*s,y:p.y+18*s},{x:p.x+22*s,y:p.y+19*s},
             {x:p.x+42*s,y:p.y+15*s},{x:p.x+53*s,y:p.y+16*s},
             {x:mark.x-9*s,y:mark.y-3*s},{x:mark.x,y:mark.y}];
 var samples=floridaSpline(points), t=Math.max(3,5*s);
 if(!props){
  miamiPlaza(g,b);
  g.save();g.lineCap='round';g.lineJoin='round';
  floridaTrace(g,samples,false);g.strokeStyle='#a78670';g.lineWidth=t+3;g.stroke();
  g.strokeStyle='#e0bc95';g.lineWidth=t;g.stroke();
  g.restore();
  if(S.zoom>7.6&&floridaFooting(mark.x,mark.y,7)){
   plantedCircle(g,mark,Math.min(10,5*s));
   for(var side=-1;side<=1;side+=2){
    var gx=mark.x-10*s,gy=mark.y-3*s+side*6*s;
    if(floridaFooting(gx,gy,5)){
     storyLamp(g,gx,gy,9*s);
     floridaGroundProp(g,'pack-flowers',gx-3*s,gy+2*s,5*s);
    }
   }
  }
  miamiDock(g);
  return;
 }
 if(S.zoom<6.4)return;
 // A resort strip visible from the Miami overview, before individual beach
 // buildings become large enough to read across the bay.
 if(S.zoom<10.05){
  g.save();g.globalAlpha*=1-cloudEase(9.35,10.05,S.zoom);
  for(var i=-51;i<=36;i+=2){
   var x=p.x+i*s,y=p.y+(31+i*.24)*s;
   if(floridaFooting(x,y,2*s)){
    var depth=(18+10*Math.cos(i*.072))*(1-cloudEase(7,37,i));
    depth+=11*cloudEase(7.75,8.3,S.zoom)*(1-cloudEase(8.64,9,S.zoom))*(1-cloudEase(1,10,i));
    for(var j=-8+Math.floor(2*Math.sin(i*.17));j<depth;j++){
     if(floridaFooting(x,y+j*s,s))scenicMark(g,x-s,y+j*s,j>depth-2?'#efbf8a':terHash(i,j,2)>.9?'#fbd39d':'#ffe1b3',2*s+1,s+1);
    }
   }
  }
  floridaGroundProp(g,'garden-rescue',p.x-15*s,p.y+31*s,17*s);
  floridaGroundProp(g,'fl-prop-beach-umbrella-chairs',p.x+9*s,p.y+34*s,14*s);
  floridaGroundProp(g,'fl-nature-palm-bent',p.x+24*s,p.y+35*s,19*s);
  floridaGroundProp(g,'garden-deco',p.x-47*s,p.y-56*s,22*s);
  floridaGroundProp(g,'fl-prop-beach-umbrella-chairs',p.x-7*s,p.y+42*s,13*s);
  floridaGroundProp(g,'fl-prop-beach-umbrella',p.x+6*s,p.y+47*s,11*s);
  floridaGroundProp(g,'fl-south-beach-hotel',p.x+46*s,p.y-58*s,24*s);
  floridaGroundProp(g,'fl-nature-palm-bent',p.x+56*s,p.y-55*s,21*s);
  [[-37,30,21],[-29,33,17],[29,38,26],[34,35,17],[-71,-52,23],[-25,-54,19]].forEach(function(a){
   floridaGroundProp(g,'fl-nature-palm-bent',p.x+a[0]*s,p.y+a[1]*s,a[2]*s);
  });
  g.restore();
 }
 var items=[[-68,14,'fl-nature-palm-bent',23],[-48,19,'pack-flowers',12],[-20,15,'fl-nature-palm-small',19],
  [7,21,'pack-flowers',14],[34,18,'fl-nature-palm-bent',23],[55,16,'pack-flowers',12],
  [-45,26,'fl-prop-streetlight',11],[19,24,'bench',9],[46,21,'fl-prop-streetlight',11]];
 items.forEach(function(a){
  floridaGroundProp(g,a[2],p.x+a[0]*s,p.y+a[1]*s,a[3]*s);
 });
}
// Reuse the coastline mask so the hotel plots and promenade track dry sand.
function miamiBeachCross(y,left,right){
 var start=null,end=null,step=Math.max(2,(right-left)/85);
 for(var x=left;x<=right;x+=step){
  if(!floridaGroundAt(x,y))continue;
  if(start===null)start=x;
  end=x;
 }
 return start!==null&&end-start>=5?{left:start,right:end}:null;
}
// Follow the gentle bend of Ocean Drive instead of placing buildings
// or umbrellas at a fixed distance from the center of the island.
function oceanDriveFraction(lat){
 return .615+.049*Math.sin((lat-25.782)*71)+.022*Math.cos((lat-25.74)*136);
}
function miamiBeach(g){
 var z=S.zoom,north=proj(25.897,-80.198),south=proj(25.704,-80.069);
 if(z<8.85||south.x<-120||north.x>W+120||south.y<-80||north.y>H+80)return;
 var walk=[],walkW=Math.min(9,2.5*Math.pow(2,(z-9)*.42));
 for(var y=Math.max(north.y,-16);y<=Math.min(south.y,H+16);y+=3){
  var shore=miamiBeachCross(y,north.x,south.x);
  var x=shore?shore.left+(shore.right-shore.left)*oceanDriveFraction(unproj(0,y).lat):0;
  walk.push(shore&&floridaFooting(x,y,walkW*.55)?{x:x,y:y}:null);
 }
 var approach=proj(25.781,-80.13),entry=miamiBeachCross(approach.y,north.x,south.x);
 g.save();g.lineCap='round';g.lineJoin='round';
 floridaTrace(g,walk,false);
 if(z>=9.9)townDrive('coast',walk,2);
 if(entry){
  var gateX=entry.left+(entry.right-entry.left)*oceanDriveFraction(25.781);
  g.moveTo(entry.left-1,approach.y);
  g.bezierCurveTo(entry.left+10,approach.y,gateX-12,approach.y+2,gateX,approach.y);
 }
 g.strokeStyle='#ac806d';g.lineWidth=walkW+2;g.stroke();
 g.strokeStyle='#e5b99a';g.lineWidth=walkW;g.stroke();
 g.strokeStyle='#f8d4ad';g.lineWidth=Math.max(1,walkW*.29);g.stroke();
 g.restore();
 if(entry&&z>10.2){
  var radius=Math.min(12,walkW*1.6);
  plantedCircle(g,{x:gateX,y:approach.y+1},radius);
  [-1,1].forEach(function(side){
   storyLamp(g,entry.left+5,approach.y+side*(walkW+3),walkW*1.85);
  });
 }
 var scale=Math.min(3.2,Math.pow(2,(z-10.75)*(z<10.75?1:.72)));
 if(z>=10.2){
  floridaPier(g,25.813,-80.124,-80.04,Math.min(74,31*scale),true);
  floridaPier(g,25.756,-80.14,-80.04,Math.min(59,24*scale),true);
  [[25.847,-80.071,16],[25.738,-80.078,18]].forEach(function(a,i){
   var pt=proj(a[0],a[1]),h=a[2]*scale;
   if(!floridaGroundAt(pt.x-h,pt.y)&&!floridaGroundAt(pt.x,pt.y)){
    drawArt(g,i?'fl-prop-sailboat':'garden-ferry',pt.x,pt.y,h,DPR);
    storyGlints(g,pt.x,pt.y+4,h*.6,h*.96,27+i);
   }
  });
 }
 // An ocean-facing row of warm terraces and striped parasols. All widths
 // are taken from the same beach cross section as the footpath.
 for(var k=0;k<70;k++){
  var y=proj(25.894-k*.00266,-80.13).y;
  if(y<-50||y>H+55)continue;
  var section=miamiBeachCross(y,north.x,south.x);if(!section)continue;
  var width=section.right-section.left,x=section.left+width*oceanDriveFraction(25.894-k*.00266);
  if(width<26)continue;
  if([4,7,16,23,31,33,41,49,57,64].indexOf(k)!==-1)
   floridaGroundProp(g,k%2?'fl-nature-palm-small':'fl-nature-palm-bent',x+(k%3===1?7:-6)*scale,y,(k%3===1?27:20)*scale);
  else if(k%6===2)storyLamp(g,x-3*scale,y,11*scale);
  if([9,12,24,28,37,51,54,63].indexOf(k)!==-1){
   var garden=section.left+width*.13;
   floridaGroundProp(g,k%2?'garden-oak':'fl-nature-palm-bent',garden,y,19*scale);
   floridaGroundProp(g,'pack-flowers',garden+5*scale,y+2,8*scale);
  }
  if(k===40&&width>102){
   floridaGroundProp(g,'fl-nature-palm-bent',x-width*.31,y,18*scale);
   floridaGroundProp(g,'garden-oak',x-width*.21,y,13*scale);
   floridaGroundProp(g,'pack-flowers',x-width*.29,y+3,9*scale);
  }
  if([11,25,38,46,53,64].indexOf(k)!==-1&&width>113){
   var verge=section.left+width*(k%2?.09:.13);
   floridaGroundProp(g,k%2?'garden-oak':'fl-nature-palm-small',verge,y,(k%3?15:20)*scale);
   floridaGroundProp(g,'pack-flowers',verge+scale*4,y+3,8*scale);
  }
  if(k%3===0)floridaGroundProp(g,'pack-flowers',x-8*scale,y,8*scale);
  // Low dunes, shells and short flecks of foam on the Atlantic side.
  if(width>56){
   for(var m=0;m<5;m++){
    var r=terHash(k,m,434),xx=section.right-width*(.034+r*.23);
    scenicMark(g,xx,y+(terHash(m,k,570)-.5)*scale*4,m%3?'#ffebbf':'#eab586',scale*(1+r),scale);
   }
   if(k%5===0){
    var swell=section.right+scale*(5+terHash(k,1,93)*7);
    scenicMark(g,swell,y,'#adf7ec',5*scale,scale);
    scenicMark(g,swell+scale*3,y-2*scale,'#65cddc',6*scale,scale);
   }
  }
  if(k%2===0){
   scenicMark(g,section.right+1,y,'#e4fff4',4*scale,1.3*scale);
   scenicMark(g,section.right+6*scale,y+3,'#90e7ea',3*scale,scale);
  }
 }
 var beachProps=[
  [25.878,.28,'fl-nature-palm-bent',30],[25.865,.79,'fl-prop-beach-umbrella-chairs',19],
  [25.853,.75,'fl-nature-palm-small',22],[25.844,.82,'fl-prop-beach-umbrella',18],
  [25.831,.72,'fl-nature-palm-bent',26],[25.815,.795,'garden-rescue',23],[25.802,.67,'fl-prop-streetlight',15],
  [25.794,.79,'fl-prop-beach-umbrella',19],[25.783,.73,'fl-prop-beach-umbrella-chairs',17],
  [25.769,.82,'fl-nature-palm-small',23],[25.755,.78,'fl-prop-lifeguard-hut',23],[25.742,.83,'fl-prop-beach-umbrella-chairs',18],
  [25.734,.69,'fl-nature-palm-bent',26],[25.719,.74,'pack-flowers',11]
 ];
 // Each frontage has its own architecture, setback and garden.
 var hotels=[
  {lat:25.868,f:.38,h:31,art:'garden-lilac'},
  {lat:25.846,f:.31,h:24,art:'garden-villa'},
  {lat:25.813,f:.37,h:53,art:'garden-crown'},
  {lat:25.792,f:.28,h:29,art:'fl-south-beach-hotel'},
  {lat:25.759,f:.33,h:42,art:'garden-coral'},
  {lat:25.737,f:.37,h:24,art:'fl-miami-art-deco-row'},
  {lat:25.718,f:.44,h:20,art:'garden-gazebo'}
 ];
 var items=z>=9.2?beachProps.filter(function(a){return z>10.65||a[3]>21;}).map(function(a){return{lat:a[0],position:a[1],art:a[2],h:a[3]};}):[];
 if(z>=9.15)items=items.concat(hotels);
 items.sort(function(a,b){return b.lat-a.lat;}).forEach(function(item){
  var y=proj(item.lat,-80.13).y;if(y<-55*scale||y>H+65*scale)return;
  var shore=miamiBeachCross(y,north.x,south.x);
  if(!shore)return;
  var width=shore.right-shore.left;
  if(item.position){
   var h=Math.min(item.h*scale,width*(item.art==='garden-rescue'?.16:.58)),x=shore.left+width*item.position;
   floridaGroundProp(g,item.art,x,y,h);return;
  }
  var asset=artLoad(item.art);if(!asset.ok)return;
  var ratio=asset.img.width/asset.img.height,drive=oceanDriveFraction(item.lat);
  var x=shore.left+width*item.f;
  var maxWidth=Math.min(item.f-.055,drive-item.f-.032)*width*2;
  // Cap roof height by the previous lot so silhouettes stay distinct
  // during a pinch. The spire gets the extra space north of its entrance.
  var gap={ 'garden-crown':.032,'garden-coral':.031,'fl-south-beach-hotel':.020,'fl-miami-art-deco-row':.021 }[item.art]||.022;
  var available=Math.abs(proj(item.lat+gap,-80.13).y-y);
  var w=Math.min(maxWidth,item.h*scale*ratio,available*ratio*.94),h=w/ratio;
  if(h<8||!floridaFooting(x,y,w*.51)||!floridaFooting(x,y-Math.min(6,h*.14),w*.46))return;
  var plaza=item.art==='garden-gazebo',garden=item.art==='garden-coral'||item.art==='garden-crown';
  var base=plaza?'#91af61':garden?'#db9982':'#f6cca3';
  storyOval(g,x,y+scale,w*.51,2.5*scale,'rgba(91,52,55,.36)');
  g.fillStyle=base;g.fillRect(x-w*.46,y-scale,w*.92,2.6*scale);
  // A hedge only on the garden side. Leave the walk to the lobby open.
  if(!plaza)for(var i=0;i<4;i++){
   var dx=w*(i<2?-.4+.102*i:.21+(i-2)*.10);
   floridaGroundProp(g,i%2?'pack-flowers':'pack-bush',x+dx,y+2.6*scale,(i%2?6:8)*scale);
  }
  // End each walk at the actual curb sample, even on the narrow bends.
  var curb=null;
  walk.forEach(function(q){if(q&&(!curb||Math.abs(q.y-y-4*scale)<Math.abs(curb.y-y-4*scale)))curb=q;});
  if(curb&&Math.abs(curb.y-y)<9*scale){
   nycRoad(g,[{x:x,y:y},{x:x+3*scale,y:y+5*scale},{x:curb.x-6*scale,y:y+(garden?9:3)*scale},{x:curb.x-walkW*.39,y:curb.y}],scale*.42,false);
  }
  if(item.art==='garden-crown'&&width>90)miamiGardenPool(g,x-w*.65,y-4*scale,9*scale);
  if(item.art==='garden-coral'&&width>100){
   var pool=x+w*.61;
   if(floridaFooting(pool,y-7*scale,11*scale)){
    storyOval(g,pool,y-7*scale,10*scale,6*scale,'#ffedc9');
    storyOval(g,pool,y-7*scale,9*scale,5*scale,'#50c3c3');
    scenicMark(g,pool,y-8*scale,'#a4ffff',5*scale,scale);
   }
  }
  var box=drawArt(g,item.art,x,y,h,DPR);if(box)FLORIDA_BEACH_BOXES.push(box);
  if(!garden&&!plaza&&item.art!=='garden-lilac'){
   floridaGroundProp(g,'fl-nature-palm-bent',x+w*.48,y+3*scale,Math.min(23*scale,h*.83));
  }
  storyLamp(g,x+w*.43,y+4*scale,(garden||plaza?13:9)*scale);
  floridaGroundProp(g,plaza?'garden-cherry':garden?'fl-nature-palm-bent':'fl-nature-palm-small',x-w*.48,y+3*scale,Math.min(24*scale,h*.77));
  floridaGroundProp(g,'pack-flowers',x+w*.33,y+3*scale,8*scale);
  if(garden)floridaGroundProp(g,'garden-oak',x-w*.6,y+5*scale,13*scale);
 });
}
function miamiDock(g){
 if(S.zoom<7.75)return;
 var length=Math.min(53,17*Math.pow(2,(S.zoom-8.7)*.36));
 floridaPier(g,25.718,-80.39,-80.18,length);
 floridaPier(g,25.948,-80.37,-80.16,length*1.23);
 if(S.zoom>=8.55)floridaPier(g,25.921,-80.37,-80.16,length*.87);
}
function floridaPier(g,lat,landLng,waterLng,length,lit){
 var p=proj(lat,landLng),limit=proj(lat,waterLng),direction=Math.sign(limit.x-p.x);
 if(!direction||p.y<-35||p.y>H+35||Math.min(p.x,limit.x)>W+60||Math.max(p.x,limit.x)<-60)return;
 var x=p.x;
 if(!floridaGroundAt(x,p.y))return;
 while((limit.x-x)*direction>0&&floridaGroundAt(x,p.y))x+=2*direction;
 if((limit.x-x)*direction<=0||floridaGroundAt(x+length*direction,p.y))return;
 g.save();g.translate(Math.round(x),Math.round(p.y));g.scale(direction,1);
 g.fillStyle='#5f7480';g.fillRect(-3,2,length+4,5);
 g.fillStyle='#b28a70';g.fillRect(-4,-3,length+4,6);
 g.fillStyle='#ebc99f';g.fillRect(-4,-3,length+4,2);
 for(var i=3;i<length;i+=6){
  g.fillStyle='#836a67';g.fillRect(i,-4,2,9);
  g.fillStyle='#f6d7a2';g.fillRect(i,-4,2,2);
 }
 g.restore();
 if(lit&&length>24){
  [0,.51,.94].forEach(function(t,i){
   var px=x+t*length*direction;
   storyLamp(g,px,p.y-1,i===2?16:11);
   if(t)storyGlints(g,px,p.y+7,6,18,121+i);
  });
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
  // Give the tiny island a visible beach at the same scale as its beacon.
  ['#78c7be','#ffe3ad','#a7bf68'].forEach(function(color,i){
   g.fillStyle=color;g.beginPath();g.ellipse(x,y+1-i,w*(1-.18*i),w*(.41-.09*i),-.14,0,7);g.fill();
  });
  drawArt(g,'fl-nature-palm-bent',x-w*.54,y,w*1.15,DPR);
  g.fillStyle='#968379';g.fillRect(x-w*.5,y-2,w,2);
  g.fillStyle='#9a5e6e';g.fillRect(x-w*.29,y-h*.74,w*.57,h*.65);
  g.fillStyle='#f5d7b3';g.fillRect(x-w*.32,y-h*.6,w*.63,h*.24);
  g.fillRect(x-w*.32,y-h*.22,w*.63,h*.13);
  g.fillStyle='#ffe4a8';g.fillRect(x-w*.24,y-h*.86,w*.46,h*.13);
  g.fillStyle='#aa617b';g.fillRect(x-w*.40,y-h*.96,w*.8,h*.1);
  return;
 }
 if(b.painted){
  var art=artLoad(FLORIDA_ART_DISTRICTS[b.c[0]].name),image=art.img;
  if(art.ok){
   g.save();g.imageSmoothingEnabled=false;
   g.drawImage(image,Math.round(b.x),Math.round(b.p.y-b.h),Math.round(b.w),Math.round(b.h));
   g.restore();return;
  }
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
 if(S.zoom<6.4||b.c[0]==='miami')return;
 var list={
  jacksonville:[[.52,.05,'pack-oak'],[-.46,.22,'story-cottage']],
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
   var crossing=FLORIDA_SPANS.some(function(span){
    var l=proj(span[0][0],span[0][1]),r=proj(span[1][0],span[1][1]);
    return x+h>Math.min(l.x,r.x)&&x-h<Math.max(l.x,r.x)&&y>Math.min(l.y,r.y)-8&&y-h<Math.max(l.y,r.y)+8;
   });
   if(!crossing&&!floridaGroundAt(x-6,y)&&!floridaGroundAt(x+6,y))drawArt(g,a[2],x,y,h,DPR);
  }else floridaGroundProp(g,a[2],x,y,h);
 });
 if(b.c[0]==='orlando'){
  if(foreground)orlandoGarden(g,b);
  else{
   floridaEsplanade(g,b,'garden');
   if(!b.painted)orlandoWheel(g,b);
  }
 }
 if(b.c[0]==='tampa'){
  if(foreground)tampaMarket(g,b);
  else floridaEsplanade(g,b,'harbor');
 }
 if(b.c[0]==='key-west'&&foreground)keyWestGarden(g,b);
 if(foreground&&S.zoom>=7.8&&b.c[0]!=='orlando'&&b.c[0]!=='tampa'&&b.c[0]!=='key-west')
  floridaGroundProp(g,'pack-flowers',b.p.x-b.w*.27,b.p.y+b.h*.15,Math.min(17,b.h*.25));
}
function floridaEsplanade(g,b,kind){
 var p=b.p,half=b.w*.49,depth=Math.min(42,Math.max(7,b.h*.25));
 var points=[];
 for(var i=0;i<=20;i++){
  var t=i/20,dx=(t*2-1)*half;
  points.push({x:p.x+dx,y:p.y+depth*(.28+.72*Math.sin(t*Math.PI))});
 }
 var width=Math.min(9,Math.max(3,b.h*.073));
 var steps=Math.max(2,Math.round(width*.38)),warm=kind==='garden';
 for(var dy=0;dy<depth;dy+=steps)for(var dx=-half;dx<half;dx+=steps){
  var arch=depth*(.28+.72*Math.sqrt(Math.max(0,1-(dx/half)*(dx/half))));
  var fade=Math.abs(dx)/half,xx=p.x+dx,yy=p.y+dy;
  if(dy>arch||!floridaFooting(xx+steps*.5,yy,steps*.5))continue;
  g.fillStyle=fade>.90?'rgba(212,169,120,.25)':terHash(Math.floor(dx/steps),Math.floor(dy/steps),176)>.79?
   'rgba(246,214,160,.72)':warm?'rgba(216,185,131,.66)':'rgba(216,161,133,.61)';
  g.fillRect(xx,yy,steps,steps);
 }
 points=points.map(function(point){return floridaFooting(point.x,point.y,width*.5)?point:null;});
 g.save();g.lineCap='round';g.lineJoin='round';floridaTrace(g,points,false);
 g.strokeStyle='#a9806a';g.lineWidth=width+2;g.stroke();
 g.strokeStyle=warm?'#ecd19d':'#dcb294';g.lineWidth=width;g.stroke();g.restore();
}
function tampaMarket(g,b){
 var p=b.p,ground=Math.min(34,b.h*.27);
 [[-.43,ground,'fl-nature-palm-bent',.28],[.40,ground,'fl-nature-palm-small',.23],
  [-.20,ground+4,'fl-prop-streetlight',.17],[.19,ground+7,'pack-flowers',.18],
  [.33,ground+13,'fl-prop-gazebo',.25],[-.33,ground+13,'pack-flowers',.18]].forEach(function(a){
  floridaGroundProp(g,a[2],p.x+b.w*a[0],p.y+a[1],Math.max(7,b.h*a[3]));
 });
}
function keyWestGarden(g,b){
 if(b.compact){
  if(S.zoom>6.15){
   var h=b.h;
   drawArt(g,'garden-beacon',b.p.x,b.p.y,h*1.11,DPR);
   drawArt(g,'pack-flowers',b.p.x-h*.19,b.p.y+2,h*.22,DPR);
   drawArt(g,'fl-nature-palm-small',b.p.x+h*.19,b.p.y+1,h*.39,DPR);
  }
  return;
 }
 var p=b.p,y=p.y+b.h*.16;
 floridaEsplanade(g,b,'harbor');
 floridaGroundProp(g,'fl-nature-palm-bent',p.x-b.w*.35,y,b.h*.34);
 floridaGroundProp(g,'pack-flowers',p.x+b.w*.25,y+6,b.h*.20);
 floridaGroundProp(g,'fl-prop-beach-umbrella',p.x-b.w*.36,y+11,b.h*.26);
 floridaGroundProp(g,'fl-prop-streetlight',p.x+b.w*.37,y-5,b.h*.22);
 floridaGroundProp(g,'fl-nature-palm-small',p.x+b.w*.49,y+3,b.h*.32);
}
function orlandoGarden(g,b){
 var x=b.p.x+b.w*.04,y=b.p.y+b.h*.31,r=Math.min(31,b.h*.211);
 if(!floridaFooting(x,y,r+7)||!floridaFooting(x,y-r*.55,r))return;
 function ring(color,rx,ry,dy){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y+dy,rx,ry,0,0,7);g.fill();
 }
 ring('#a59272',r+2,r*.51,2);ring('#efd4a5',r,r*.48,0);
 ring('#80c9c2',r*.76,r*.34,0);ring('#56a7bb',r*.62,r*.26,0);
 g.fillStyle='#e5e5be';g.fillRect(x-2,y-8,4,8);
 g.strokeStyle='#dcf5de';g.lineWidth=1.4;g.beginPath();
 g.moveTo(x-r*.35,y);g.quadraticCurveTo(x-r*.16,y-9,x,y-9);
 g.quadraticCurveTo(x+r*.15,y-9,x+r*.35,y);g.stroke();
 floridaGroundProp(g,'pack-flowers',x-r-7,y+4,Math.min(15,r));
 floridaGroundProp(g,'pack-flowers',x+r+7,y+4,Math.min(15,r));
 if(S.zoom>=8){
  floridaGroundProp(g,'pack-cherry',x-r-12,y+16,Math.min(27,b.h*.27));
  floridaGroundProp(g,'fl-prop-gazebo',x+r+25,y+13,Math.min(33,b.h*.28));
  floridaGroundProp(g,'fl-prop-streetlight',x+r+7,y+15,Math.min(19,b.h*.17));
 }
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
 floridaTerrain(g);floridaMeadowMarks(g);floridaLakes(g);floridaRoads(g);
 floridaPlanting(g);
}
// Scenic pull-offs on the existing Florida routes. Each lawn faces its
// own bend, with a short sandy path from the highway to the garden.
function floridaWaysides(g){
 var z=S.zoom;if(z<6.15||!FLORIDA_ROUTE_POINTS.length)return;
 var size=.79+.42*cloudEase(6.55,9,z);
 var lots=[[29.85,-82.0,1],[29.38,-81.66,0],[28.85,-82.00,2],[27.59,-81.44,0],
  [26.94,-81.62,2],[26.47,-80.86,1],[26.28,-81.34,0],[25.53,-80.75,2]];
 g.save();g.globalAlpha*=cloudEase(6.15,6.6,z);
 lots.forEach(function(l){
  var p=proj(l[0],l[1]),x=p.x,y=p.y,k=l[2],r=19*size;
  if(x<-r||y<-r||x>W+r||y>H+r||floridaAvoid(x,y,r+5)||!floridaFooting(x,y,r)||!floridaFooting(x,y+r*.55,r))return;
  var dist=108,edge;
  FLORIDA_ROUTE_POINTS.forEach(function(a){
   var d=Math.hypot(a.x-x,a.y-y);if(d<dist&&floridaGroundAt(a.x,a.y)){dist=d;edge=a;}
  });
  if(dist<r+4||!edge)return;
  var bend={x:x*.55+edge.x*.45,y:y*.55+edge.y*.45+r*.65};
  var lane=floridaSpline([edge,bend,p]);
  if(lane.some(function(a){return !a||!floridaFooting(a.x,a.y,2)||floridaAvoid(a.x,a.y,4);}))return;
  nycRoad(g,[edge,bend,p],size*.56,false);
  storyOval(g,x,y+4*size,r,r*.53,'#e6bb89');
  storyOval(g,x,y+3*size,r*.86,r*.4,k===0?'#53acba':'#8ba856');
  if(k===0)storyOval(g,x-1,y+3*size,r*.54,r*.34,'#3288a3');
  function plant(id,dx,dy,h){floridaGroundProp(g,id,x+dx*size,y+dy*size,h*size);}
  plant(k===1?'garden-cherry':'garden-oak',-11,0,19);
  plant(k===0?'fl-nature-palm-small':k===1?'garden-gazebo':'garden-cafe',3,2,k===0?13:18);
  plant('fl-nature-palm-bent',15,5,21);
  plant('pack-flowers',-12,12,9);plant('pack-flowers',9,13,7);
  if(k!==0)plant('bench',-3,12,6);
  storyLamp(g,x-18*size,y+5*size,11*size);
 });
 g.restore();
}
function floridaArchitecture(g,scenery){
 FLORIDA_BEACH_BOXES=[];
 if(scenery){
  floridaWaysides(g);
  miamiBeach(g);
  miamiNeighborhoods(g);
  if(S.zoom>=7.3){
   var dockSize=Math.min(50,15*Math.pow(2,(S.zoom-8.3)*.45));
   floridaPier(g,27.893,-82.38,-82.72,dockSize);
   floridaPier(g,27.871,-82.38,-82.72,dockSize*.77);
   floridaPier(g,26.137,-81.70,-82.0,dockSize*.66);
   floridaPier(g,24.554,-81.774,-81.86,dockSize*.62);
  }
 }
 FLORIDA_LAYOUT.slice().sort(function(a,b){return a.p.y-b.p.y;}).forEach(function(b){
  if(b.icon)return;
  if(scenery)floridaCityGround(g,b);
  if(b.c[0]==='miami'){
   if(scenery)miamiWaterfront(g,b,false);
   miamiCity(g,b);
   if(scenery){
    miamiWaterfront(g,b,true);
    for(var k=-3;k<=3;k++){
     var x=b.p.x+k*b.w*.12,y=b.p.y+b.h*.035;
     if(scenicLand(x,y))storyLamp(g,x,y,Math.min(21,b.h*.12));
     storyGlints(g,x,y+12,7,24,k);
    }
   }
   return;
  }
  if(scenery)floridaDistrictDetails(g,b,false);
  floridaSprite(g,b);
  if(scenery)floridaDistrictDetails(g,b,true);
 });
}
function mapPlaceLabel(text,x,y,size){
 ctx.save();ctx.font='600 '+size+'px "Pixelify Sans",monospace';ctx.textAlign='center';ctx.textBaseline='alphabetic';
 var half=ctx.measureText(text).width/2,box={x:x-half-3,y:y-size,w:half*2+6,h:size+3};
 var visible=labelFree(box);
 if(visible){
  labelBoxes.push(box);ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='#574452';ctx.fillStyle='#fff2df';
  ctx.strokeText(text,x,y);ctx.fillText(text,x,y);
 }
 ctx.restore();return visible;
}
function floridaStateLabel(){
 if(FLORIDA_BEACH_BOXES.length&&!window.OW_FLORIDA_ART_REVIEW){
  FLORIDA_BEACH_BOXES.forEach(function(box){addHit(box,{kind:'landmark',id:'miami'});});
  var beach=FLORIDA_BEACH_BOXES[0];
  var tip=proj(25.9,-80.13);
  if(S.zoom>=9.65)storyPlaque('South Beach',tip.x,Math.min(beach.y-8,tip.y-5),13);
 }
 if(window.OW_FLORIDA_ART_REVIEW||S.zoom<5.6||S.zoom>8.15)return;
 var p=proj(27.48,-81.48);
 if(p.x>35&&p.x<W-35&&p.y>50&&p.y<H-40)mapPlaceLabel('F L O R I D A',p.x,p.y,18);
}
function floridaWorldLandmark(lm){
 var c=FLORIDA_CITY_BY_ID[lm[0]];if(!c)return false;
 var box=FLORIDA_LAYOUT.find(function(b){return b.c===c;});
 if(!box||window.OW_FLORIDA_ART_REVIEW)return true;
 addHit({x:box.x-4,y:box.y-8,w:box.w+8,h:box.p.y-box.y+18},{kind:'landmark',id:c[0]});
 if(c[0]==='miami'){
  if(box.icon){
   storyOval(ctx,box.p.x,box.p.y,7,3,'#ffc88b');
   drawArt(ctx,'garden-villa',box.p.x,box.p.y,31,DPR);
  }
  var height=Math.min(26,Math.max(16,box.h*.27));
  drawArt(ctx,'fl-heart-pin',box.p.x+box.w*.38,box.y+height*.52,height,DPR);
  if(box.p.x>-20&&box.p.x<W+20&&box.y>-40){
   if(S.zoom<5.7&&storyPlaque('Miami',box.p.x+(box.p.x<W*.55?68:-68),box.p.y,13))return true;
   var offset=S.zoom>=5.7&&S.zoom<7.5?5:-7;
   if(!storyPlaque('Miami',box.p.x,Math.max(28,box.y+offset),15))mapPlaceLabel('Miami',box.p.x,Math.max(21,box.y+offset),15);
  }
 }else if(S.zoom>=6.15){
  var district=FLORIDA_ART_DISTRICTS[c[0]];
  if(!district||!storyPlaque(c[1],box.p.x,Math.max(25,box.y-5),12))mapPlaceLabel(c[1],box.p.x,Math.max(21,box.y-7),district?15:13);
 }
 return true;
}
