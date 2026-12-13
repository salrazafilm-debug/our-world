/* Cache just the two longest useful stretches per region, under the same
   transform as the painted streets. No road searching in the animation loop. */
var townLanes={},townOccluders=[],townCarLayer=null;
function avenueDrive(id,pts,color){
 townDrive(id,streetSamples(pts),color);
}
function streetSamples(pts){
 // Same midpoint quadratic as nycRoad, including the straight last half.
 var a=pts[0],path=[a];
 for(var i=1;i<pts.length;i++){
  var b=pts[i],c=pts[i+1]||b,end={x:(b.x+c.x)/2,y:(b.y+c.y)/2};
  var n=Math.min(100,Math.ceil((Math.hypot(b.x-a.x,b.y-a.y)+Math.hypot(end.x-b.x,end.y-b.y))/3));
  for(var j=1;j<=n;j++){
   var t=j/n,u=1-t;
   path.push({x:u*u*a.x+2*u*t*b.x+t*t*end.x,y:u*u*a.y+2*u*t*b.y+t*t*end.y});
  }
  a=end;
 }
 return path;
}
function townDrive(id,path,color,clear){
 if(S.zoom<6.2)return;
 var run=[],len=0;
 function finish(){
  if(len>45&&(!townLanes[id]||len>townLanes[id].length))
   townLanes[id]={points:run,length:len,color:color};
  len=0;run=[];
 }
 path.forEach(function(p){
  if(!p||p.x<4||p.x>W-4||p.y<9||p.y>H-6||!scenicLand(p.x,p.y)||(clear&&!clear(p))){finish();return;}
  var last=run[run.length-1];
  if(last)len+=Math.hypot(last.x-p.x,last.y-p.y);
  run.push({x:p.x,y:p.y,d:len});
 });
 finish();
}
function townCarPose(lane){
 var path=lane.points,span=lane.length-14;
 var t=(cloudPhase/(82+span*.56)+[.08,.95,1.28][lane.color])%2;
 var d=7+span*(.5-.5*Math.cos(Math.PI*t)),lo=0,hi=path.length-1;
 while(hi-lo>1){var mid=(hi+lo)>>1;if(path[mid].d<d)lo=mid;else hi=mid;}
 var a=path[lo],b=path[hi],f=(d-a.d)/(b.d-a.d||1);
 return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,angle:Math.atan2(b.y-a.y,b.x-a.x)+(t>1?Math.PI:0)};
}
function drawTownCars(target){
 var cars=[];
 Object.keys(townLanes).forEach(function(id){
  var lane=townLanes[id],q=townCarPose(lane);
  if(cars.some(function(p){return Math.hypot(q.x-p.x,q.y-p.y)<25;}))return;
  cars.push(q);
  var paint=['#ffb738','#fe6976','#66dbd0'][lane.color],ink='#4b3047',milk='#fff2cb';
  var s=.82+.33*cloudEase(6.2,10,S.zoom);
  // A small alpha mask lets the car pass behind a tree canopy or roof
  // without duplicating the map canvas or painting over the facade.
  if(!townCarLayer){
   townCarLayer=document.createElement('canvas');
   townCarLayer.width=townCarLayer.height=Math.ceil(24*DPR);
  }
  var g=townCarLayer.getContext('2d');
  g.clearRect(0,0,townCarLayer.width,townCarLayer.height);
  g.save();g.scale(DPR,DPR);
  g.save();g.translate(12,12);g.rotate(q.angle);g.scale(s,s);
  function rect(color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h);}
  rect('rgba(67,36,54,.26)',-7,-4,15,10);
  rect(ink,-7,-3,14,6);rect(ink,-6,-4,12,8);
  [-5,4].forEach(function(y){rect(ink,-5,y,3,1);rect(ink,2,y,3,1);});
  rect(paint,-6,-2,12,4);rect(paint,-5,-3,10,6);
  rect(ink,-4,-3,7,6);rect('#78b4c5',-4,-2,7,4);
  rect(milk,-3,-3,4,6);rect(paint,-2,-2,2,4);
  rect('#fffce2',5,-2,2,1.5);rect('#fffce2',5,.5,2,1.5);
  rect('#ea4056',-6,-2,1,1);rect('#ea4056',-6,1,1,1);
  g.restore();
  g.globalCompositeOperation='destination-out';
  townOccluders.forEach(function(o){
   if(q.x+12<o.x||q.x-12>o.x+o.w||q.y+12<o.y||q.y-12>o.y+o.h)return;
   g.drawImage(o.c,o.x-q.x+12,o.y-q.y+12,o.w,o.h);
  });
  g.restore();
  target.drawImage(townCarLayer,q.x-12,q.y-12,24,24);
 });
}
