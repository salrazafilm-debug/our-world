/* Decorative landmark spacing only. Geographic projection and data stay intact. */
var FLIGHT_FRAME={plane:null,flight:null};
var REPAIR={key:'',points:{},boxes:[]};
var CHESAPEAKE_MAP_VIEW=[38.91,-76.96,8.02];
var DC_MAP_VIEW=[38.8897,-77.029,13.34];
function chesapeakeLandmarkH(z){return homeArtH(z)*(.78+.22*cloudEase(8.55,11,z));}
function repairPrepare(){
 var key=[S.center.lat,S.center.lng,S.zoom,W,H].join('/');if(key===REPAIR.key)return;
 REPAIR.key=key;
 var e=proj(HOMES.elena.lat,HOMES.elena.lng),b=proj(HOMES.bruce.lat,HOMES.bruce.lng);
 var m=proj((HOMES.elena.lat+HOMES.bruce.lat)/2,(HOMES.elena.lng+HOMES.bruce.lng)/2);

 var u=homeArtH(S.zoom),gap=Math.max(0,u*1.66-(b.y-e.y)/2);
 // Overview clearings fan out. Homes and city blocks return to their anchors up close.
 var spread=1-cloudEase(9.6,11.2,S.zoom);
 e.y-=gap*spread;b.y+=gap*spread;b.x-=u*.42*spread;
 var dc=proj(38.8895,-77.0353),n=proj(38.79,-77.40);
 dc.x-=Math.max(0,dc.x-m.x+u*2.85)*spread;
 n.x-=Math.max(0,n.x-m.x+u*2.8)*spread;
 n.y+=Math.max(0,m.y+u*2.03-n.y)*spread;
 m.x-=u*(.55+.36*spread);
 REPAIR.points={elena:e,bruce:b,mail:m,dc:dc,'hb-nova':n};
 REPAIR.boxes=['elena','bruce','mail','dc','hb-nova'].map(repairBox);
}
function repairPoint(id){var p=REPAIR.points[id];return p?{x:p.x,y:p.y}:null;}
function repairBox(id){
 var p=repairPoint(id),h=chesapeakeLandmarkH(S.zoom),w;
 if(id==='elena'){h*=1.12;w=h*.8;}
 else if(id==='bruce'){h*=.86;w=h*1.6;}
 else if(id==='mail'){h*=.82;w=h*1.35;}
 else if(id==='dc'){
  var detail=cloudEase(10.25,11.75,S.zoom);
  return{x:p.x-h*(1.35-1.18*detail),y:p.y-h*(1.45-.92*detail),w:h*(2.5-2.16*detail),h:h*(1.8-1.24*detail),id:id};
 }     /* a tighter clearing up close */
 else {h*=.68;w=chesapeakeLandmarkH(S.zoom)*1.55;}
 return{x:p.x-w/2,y:p.y-h,w:w,h:h,id:id};
}
function repairClear(x,y,radius){var r=radius||0;return REPAIR.boxes.some(function(b){return x>b.x-20-r&&x<b.x+b.w+20+r&&y>b.y-16&&y-r*2<b.y+b.h+22;});}
function repairReserveLabels(){
 REPAIR.boxes.forEach(function(b){labelBoxes.push({x:b.x-8,y:b.y-8,w:b.w+16,h:b.h+16});});
 S.memories.forEach(function(m){var p=proj(m.lat,m.lng);labelBoxes.push({x:p.x-26,y:p.y-65,w:52,h:74});});
}
function repairFlightPath(){
 var f=FLIGHT_FRAME.flight;if(!f||S.zoom>9.4)return;
 ctx.save();ctx.setLineDash([7,9]);ctx.strokeStyle='rgba(255,247,228,.65)';ctx.lineWidth=2;
 for(var i=0;i<f.points.length-1;i++){ctx.beginPath();ctx.moveTo(f.points[i].x,f.points[i].y);ctx.quadraticCurveTo(f.ctrl[i].x,f.ctrl[i].y,f.points[i+1].x,f.points[i+1].y);ctx.stroke();}ctx.restore();
}
