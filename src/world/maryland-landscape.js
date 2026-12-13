/* Authored Chesapeake scenery. Coordinates and memory projection stay geographic;
   the bay's eastern rim is stylized in the base itself, never a scene overlay. */
function marylandWeight(lat,lng){
 return cloudEase(37.4,38,lat)*(1-cloudEase(39.6,40.2,lat))*cloudEase(-78.3,-77.7,lng)*(1-cloudEase(-75.4,-74.9,lng));
}
function marylandBay(g,s){
 if(S.zoom<5.5)return;
 /* Retain the real northern bay shore around Sandy Point and Kent Island.
    Decorative widening begins south of the Bay Bridge approaches. */
 var coast=[[38.95,-76.30],[38.89,-76.30],[38.69,-76.34],[38.48,-76.27],[38.28,-76.16],[38.05,-76.0],[37.75,-75.84]];
 var width=.30*cloudEase(5.5,7.2,S.zoom),ring=coast.map(function(a,i){return[a[0],a[1]-.08*Math.sin(Math.PI*i/(coast.length-1))];}).concat(coast.slice().reverse().map(function(a,i){var t=(coast.length-1-i)/(coast.length-1);return[a[0],a[1]+width*Math.sin(Math.PI*t)];}));
 var a=proj(39.5,-76.6),b=proj(37.7,-75.5);if(b.x<0||a.x>W||b.y<0||a.y>H)return;
 g.save();g.beginPath();ring.forEach(function(a,i){var p=proj(a[0],a[1]);if(i)g.lineTo(p.x/s,p.y/s);else g.moveTo(p.x/s,p.y/s);});g.closePath();g.clip();
 /* Preserve the same water color family used by terrainAt's land/water mask. */
 var water=g.createLinearGradient(0,0,0,H/s);water.addColorStop(0,'#135999');water.addColorStop(.55,'#1876ad');water.addColorStop(1,'#0e568d');g.fillStyle=water;g.fillRect(0,0,W/s,H/s);
 var step=18,ox=lngToWX(S.center.lng,S.zoom)-W/2,oy=latToWY(S.center.lat,S.zoom)-H/2;
 g.fillStyle='#67b9cd';for(var y=-((oy/s)%step);y<H/s;y+=step)for(var x=-((ox/s)%step);x<W/s;x+=step)g.fillRect(x+(Math.floor((y+oy/s)/step)%2)*7,y,3,1);
 g.restore();
}
function marylandPoints(){return{e:homeDisplayPos('elena',S.zoom),b:homeDisplayPos('bruce',S.zoom),m:repairPoint('mail'),d:repairPoint('dc'),n:repairPoint('hb-nova')};}
function marylandPathPoints(){var p=marylandPoints();return[['e','m'],['m','b'],['m','d'],['d','n']].map(function(l,i){var a=p[l[0]],b=p[l[1]],bow=i%2?.14:-.12;return[a,{x:(a.x+b.x)/2-(b.y-a.y)*bow,y:(a.y+b.y)/2+(b.x-a.x)*bow},b];});}
var MD_PATHS=[],MD_LANES=[];
function bayJunction(p,u){
 return {x:p.m.x-1.12*u,y:p.m.y+u*.09};
}
// A planted turning circle at the meeting of three streets.
function plantedCircle(g,q,r){
 if(!chesapeakeFooting(q.x,q.y,r))return;
 ['#80574f','#fad396','#564759','#ffc88b','#68883d'].forEach(function(color,i){
  var radius=r*[1,.92,.81,.47,.37][i];
  storyOval(g,q.x,q.y,radius,radius*.82,color);
 });
 drawArt(g,'pack-flowers',q.x,q.y+2,r*.52,DPR);
}
function bayLaneNear(x,y,r){
 return MD_LANES.some(function(q){return Math.abs(x-q.x)<r&&Math.abs(y-q.y)<r;});
}
function marylandPathNear(x,y,margin){return bayLaneNear(x,y,margin)||MD_PATHS.some(function(p){for(var i=0;i<=20;i++){var t=i/20,u=1-t,px=u*u*p[0].x+2*u*t*p[1].x+t*t*p[2].x,py=u*u*p[0].y+2*u*t*p[1].y+t*t*p[2].y;if(Math.hypot(x-px,y-py)<margin)return true;}return false;});}
function marylandLandClip(g,box){g.beginPath();for(var y=box.y;y<box.y+box.h;y+=5)for(var x=box.x;x<box.x+box.w;x+=5)if(scenicLand(x,y))g.rect(x,y,5,5);g.clip();}
function marylandGrounds(g){
 var p=marylandPoints(),u=chesapeakeLandmarkH(S.zoom);
 /* Broad woodland floors tie the trees into coherent terrain regions. */
 MD_GROVES.forEach(function(a,i){var q=proj(a[0],a[1]),r=Math.abs(proj(a[0],a[1]+a[2]*1.4).x-q.x);if(r<4||q.x+r<0||q.x-r>W||q.y+r<0||q.y-r>H)return;
  g.save();marylandLandClip(g,{x:Math.max(0,q.x-r*1.2),y:Math.max(0,q.y-r*1.2),w:Math.min(W,r*2.4),h:Math.min(H,r*2.4)});
  [.95,.72,.45].forEach(function(scale,j){g.fillStyle=['rgba(113,151,75,.12)','rgba(86,129,65,.12)','rgba(63,111,61,.10)'][j];g.beginPath();for(var k=0;k<=16;k++){var angle=k/16*Math.PI*2,rr=r*scale*(.82+terHash(i,k%16,237)*.3),x=q.x+Math.cos(angle)*rr,y=q.y+Math.sin(angle)*rr*.85;if(k)g.lineTo(x,y);else g.moveTo(x,y);}g.closePath();g.fill();});g.restore();
 });
 /* Physical tan paths live below trees and all interactive artwork. */
 drawStoryRoads(g);
 drawOsmRoads(g);                    /* real streets, where we have them */
 g.save();g.lineCap='round';g.lineJoin='round';

 MD_LANES=[];
 MD_PATHS=S.zoom>=11?[]:marylandPathPoints();
 var junction=bayJunction(p,u);
 if(S.zoom>=7.3&&S.zoom<10.1){
  MD_PATHS[2][0]=junction;
  MD_PATHS[2][1].y=junction.y+u*.25;
 }
 MD_PATHS.forEach(function(a,index){
  // The county road already serves the beach. Only the short approach
  // from the post office to the northern junction needs a new surface.
  if(index===1&&bayCourt(p.m,p.b,false,u))return;
  var steps=Math.max(4,Math.min(160,Math.ceil(Math.hypot(a[2].x-a[0].x,a[2].y-a[0].y)/3)));
  var dry=false,drive=[];
  var boardwalkScale=Math.min(1.42,Math.pow(2,(S.zoom-10.65)*.44),(p.b.y-p.m.y-35)/186);
  g.beginPath();
  for(var i=0;i<=steps;i++){
   var t=i/steps,r=1-t,x=r*r*a[0].x+2*r*t*a[1].x+t*t*a[2].x,y=r*r*a[0].y+2*r*t*a[1].y+t*t*a[2].y;
   if(index===1&&S.zoom>=10.48&&boardwalkScale>.46&&y>p.b.y-179*boardwalkScale+2)break;
   if(!scenicLand(x,y)){dry=false;drive.push(null);continue;}
   if(!repairClear(x,y,1))drive.push({x:x,y:y});else drive.push(null);
   if(dry)g.lineTo(x,y);else g.moveTo(x,y);
   dry=true;
  }
  g.strokeStyle='#f2bd88';g.lineWidth=Math.max(6,u*.115);g.stroke();
  g.strokeStyle='#604b62';g.lineWidth=Math.max(4,u*.075);g.stroke();
  g.setLineDash([4,6]);g.strokeStyle='#ffedbd';g.lineWidth=1;g.stroke();g.setLineDash([]);
  if(S.zoom>=7.4&&S.zoom<10.35)townDrive(index===1?'beach':'bay',drive,index===1?2:1);
 });
 g.restore();
 bayVillage(g,p,u,true);
 if(S.zoom>=7.3&&S.zoom<10.1){
  nycRoad(g,[junction,{x:p.m.x-u*.66,y:p.m.y+4}],u*.012,false);
  plantedCircle(g,junction,Math.max(6,u*.129));
 }
 ['e','b','m'].forEach(function(id){var a=p[id],rx=u*(id==='m'?.86:1.02),ry=u*.29;if(a.x<-rx||a.x>W+rx||a.y<-u||a.y>H+u)return;
  if(id==='b'&&S.zoom>=10.6)return;             /* Bruce's house stands straight on the ground among the streets, no forecourt */
  g.save();marylandLandClip(g,{x:a.x-rx-8,y:a.y-u*.35,w:rx*2+16,h:u*.85});
  g.fillStyle='#b7c57d';g.beginPath();g.ellipse(a.x,a.y+3,rx+6,ry+8,0,0,7);g.fill();
  g.fillStyle='#e0d0a3';g.beginPath();g.ellipse(a.x,a.y+4,rx,ry,0,0,7);g.fill();
  g.strokeStyle='#f1dfb3';g.lineWidth=2;g.stroke();
  /* Flower beds edge the curved forecourt, leaving an open entrance. */
  for(var j=0;j<12;j++){var angle=j/12*Math.PI*2;if(Math.sin(angle)>.5&&Math.abs(Math.cos(angle))<.5)continue;var x=a.x+Math.cos(angle)*rx*.91,y=a.y+4+Math.sin(angle)*ry*.94;drawArt(g,'pack-bush',x,y,u*.13,1);drawArt(g,'pack-flowers',x,y-2,u*.12,1);}
  for(var stair=0;stair<3;stair++){scenicMark(g,a.x-u*.15,a.y+ry-3+stair*3,'#b3ab91',u*.3,3);scenicMark(g,a.x-u*.15,a.y+ry-3+stair*3,'#f3e2bd',u*.3,1);}
  g.restore();
 });
}
var MD_GROVES=[[39.35,-77.25,.22],[39.22,-76.83,.18],[39.48,-76.45,.18],[39.16,-76.42,.12],[38.99,-77.32,.15],[38.87,-76.83,.12],[38.68,-77.02,.19],[38.49,-76.75,.17],[38.32,-76.57,.16],[38.85,-75.93,.18],[39.12,-75.8,.16],[38.30,-75.65,.18]];
var MD_TOWNS=[[39.74,-75.55,'Wilmington'],[38.75,-76.55,'Calvert']],MD_TOWNBOXES=[];
function marylandForest(lat,lng){var v=0;MD_GROVES.forEach(function(a){var dx=(lng-a[1])*.78,dy=lat-a[0],d=Math.hypot(dx,dy)/(a[2]*1.65);v=Math.max(v,1-cloudEase(.35,1,d));});return v;}
function marylandVegetation(g){
 var z=S.zoom;if(z<5.8)return;var parks=knownParkAreas(),tl=unproj(-70,-70),br=unproj(W+70,H+70),u=homeArtH(z),items=[];
 var layers=[{cell:.032,a:1},{cell:.008,a:cloudEase(8.5,10.8,z)}];
 layers.forEach(function(l,lv){if(l.a<.01)return;var cell=l.cell,loY=Math.floor(Math.max(37.4,br.lat)/cell),hiY=Math.ceil(Math.min(40.2,tl.lat)/cell),loX=Math.floor(Math.max(-78.3,tl.lng)/cell),hiX=Math.ceil(Math.min(-74.9,br.lng)/cell);
  for(var iy=loY;iy<=hiY;iy++)for(var ix=loX;ix<=hiX;ix++){
   var lat=(iy+.12+terHash(ix,iy,141)*.76)*cell,lng=(ix+.12+terHash(ix,iy,142)*.76)*cell,weight=marylandWeight(lat,lng),rate=scenicCellWeight(ix,iy,cell,z,lv?19:12);if(weight<.2||rate<.01)continue;
   var p=proj(lat,lng),r=terHash(ix,iy,143),forest=marylandForest(lat,lng),grain=terNoise(lng*32,lat*32),h=u*(.28+terHash(ix,iy,144)*.24);
   if(z>11.5&&Math.hypot(lat-38.89,(lng+77.03)*.78)<.033)continue;
   if(parks.some(function(b){return p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h;}))continue;
   if(p.x<-45||p.x>W+45||p.y<-20||p.y>H+60||!scenicLand(p.x,p.y)||scenicAvoid(p.x,p.y,u*.34)||marylandPathNear(p.x,p.y,h*.32+5)||storyRoadNear(p.x,p.y,h*.32+5)||MD_TOWNS.some(function(a){var q=proj(a[0],a[1]);return Math.hypot(p.x-q.x,p.y-q.y)<u*.85;}))continue;
   var a=l.a*rate*weight;
   if(r<forest*.78+(grain>.55?.1:.02))items.push({x:p.x,y:p.y,h:h,a:a,art:terHash(ix,iy,145)<(.18+(1-forest)*.22)?'pack-cherry':r<.23?'garden-oak':'pack-pine'});
   else if(r>.58&&r<.79)items.push({x:p.x,y:p.y,h:u*(.10+terHash(ix,iy,146)*.08),a:a,art:r>.75?'pack-rocks':r>.63?'pack-flowers':'pack-bush'});
  }
 });
 items.sort(function(a,b){return a.y-b.y;}).forEach(function(it){g.save();g.globalAlpha=it.a;drawArt(g,it.art,it.x,it.y,it.h,1);g.restore();});
}
function marylandLamp(g,x,y,h){storyLamp(g,x,y,h);}
// A smaller town square at overview scale. The larger boardwalk takes
// over as the streets separate. Keep the green inside its own dry lot.
function bayCourt(a,b,north,u){
 var z=S.zoom;
 if(z<7.3||z>=10.1||(!north&&z<8.52))return null;
 var size=Math.min(u/58,Math.max(.54,(b.y-a.y)/127));
 var x=Math.min(a.x,b.x)-(north?50:58)*size,y=a.y+(b.y-a.y)*.52;
 return chesapeakeFooting(x,y,24*size)?{x:x,y:y,size:size}:null;
}
function bayVillage(g,p,u,ground){
 var z=S.zoom,alpha=cloudEase(6.58,7.7,z)*(1-cloudEase(9.55,10.25,z));
 if(!alpha||p.m.x<-260||p.m.x>W+300||p.m.y<-310||p.m.y>H+320)return;
 g.save();g.globalAlpha*=alpha;
 function court(a,b,north){
  var plot=bayCourt(a,b,north,u);if(!plot)return;
  var x=plot.x,y=plot.y,size=plot.size;
  function point(dx,dy){return{x:x+dx*size,y:y+dy*size};}

  if(ground){
   var hub=bayJunction(p,u);
   var road=north?
    [{x:a.x-u*.6,y:a.y+5},point(10,-44),point(-26,-34),point(-37,-13),point(-36,12),point(-22,27),hub]:
    [hub,point(-25,-36),point(-38,-15),point(-36,15),point(-15,35),{x:b.x-u*.48,y:b.y+4}];
   var samples=streetSamples(road);
   MD_LANES.push.apply(MD_LANES,samples);
   g.save();marylandLandClip(g,{x:x-52*size,y:a.y-7,w:Math.max(a.x,b.x)-x+60*size,h:b.y-a.y+26});
   nycRoad(g,road,.66*size,true);
   if(z<9.8)townDrive(north?'bay':'beach',samples,north?1:2,function(q){
    return Math.hypot(q.x-hub.x,q.y-hub.y)>u*.18&&q.y>a.y+.32*u&&q.y<b.y-.29*u;
   });
   var entry=samples.reduce(function(best,q){return Math.abs(q.y-y-10*size)<Math.abs(best.y-y-10*size)?q:best;});
   nycRoad(g,[entry,point(-10,10),point(26,9),point(31,6)],size*.65,false);
   storyOval(g,x,y+20*size,19*size,9*size,'#ffdb9d');
   storyOval(g,x,y+20*size,16*size,7*size,'#83aa54');
   g.restore();return;
  }
  function place(name,dx,dy,h){
   var q=point(dx,dy),height=h*size;
   if((h<20&&bayLaneNear(q.x,q.y,height*.46+3))||!chesapeakeFooting(q.x,q.y,height*.52)||REPAIR.boxes.concat(CHESAPEAKE_BOXES.map(function(a){return a.box;})).some(function(box){
    return q.x+height*.8>box.x-2&&q.x-height*.8<box.x+box.w+2&&q.y-height<box.y+box.h+2&&q.y>box.y-2;
   }))return;
   var box=drawArt(g,name,q.x,q.y,height,DPR);
   if(box&&h>17)MD_TOWNBOXES.push(box);
  }
  place(north?'garden-firehouse':'garden-victorian',0,5,27);
  place(north?'garden-bakery':'garden-seaglass',23,5,18);
  place(north?'garden-sakura':'garden-lantern',-18,7,19);
  place('pack-flowers',-11,11,8);place('pack-flowers',13,23,9);
  place(north?'bench':'garden-gazebo',-3,23,north?7:13);
  place('pack-bush',-14,24,7);place('garden-cherry',27,29,17);
  storyLamp(g,x+12*size,y+8*size,11*size);
 }
 court(p.e,p.m,true);court(p.m,p.b,false);
 g.restore();
}
function marylandDetails(g){
 /* Overlapping distant ridges establish a back-to-front relief hierarchy. */
 [[39.40,-77.35,.78],[39.48,-77.53,.62]].forEach(function(a,i){var q=proj(a[0],a[1]),u=homeArtH(S.zoom);if(q.x>-u&&q.x<W+u&&q.y>-u&&q.y<H+u&&scenicLand(q.x,q.y)&&!repairClear(q.x,q.y))drawArt(g,i?'soft-hills':'soft-ridge',q.x,q.y,u*a[2],1);});
 marylandVegetation(g);
 var u=chesapeakeLandmarkH(S.zoom),p=marylandPoints();
 /* Garden framing is authored per landmark, never a random building scatter. */
 ['e','m','b'].forEach(function(id){var a=p[id];if(a.x<-u*2||a.x>W+u*2||a.y<-u||a.y>H+u)return;if(id==='b'&&S.zoom>=10.6)return;
  [-1,1].forEach(function(side){var x=a.x+side*u*(id==='m'?.77:.94),y=a.y+u*.15;if(!bayLaneNear(x,y,9)&&scenicLand(x,y)){marylandLamp(g,x,y,u*.31);drawArt(g,'pack-flowers',x+side*5,y+3,u*.16,1);}});
  var trees=id==='e'?[[-1.02,-.75],[.95,-.65],[-1.12,.2]]:id==='b'?[[-1.12,-.4],[-1.05,.32]]:[[-.97,-.5],[-.98,.22]];
  trees.forEach(function(v,i){var x=a.x+v[0]*u,y=a.y+v[1]*u;if(!bayLaneNear(x,y,u*.31)&&scenicLand(x,y))drawArt(g,i%2?'pack-pine':'pack-cherry',x,y,u*.43,1);});
  if(scenicLand(a.x-u*.50,a.y+u*.23))drawArt(g,'bench',a.x-u*.50,a.y+u*.23,u*.15,1);
 });
 marylandRelief(g,p.n,u);
 MD_TOWNBOXES=[];
 chesapeakeStops(g);
 bayVillage(g,p,u);
 bayBoardwalk(g,p.b,false);
 /* Supporting towns use existing geographic names and never create new taps. */
 MD_TOWNS.forEach(function(a,i){
  var q=proj(a[0],a[1]);if(q.x<-u||q.x>W+u||q.y<-u||q.y>H+u||repairClear(q.x,q.y)||!scenicLand(q.x,q.y))return;
  var scale=u*.52;
  [[-.35,-.13],[.32,-.21],[0,.17]].forEach(function(v,j){
   var x=q.x+v[0]*u,y=q.y+v[1]*u;
   /* Supporting cottages sit beside the roadway rather than over its center. */
   var center=storyRoadOffset(x,y-scale*.4,scale*.62),site={x:center.x,y:center.y+scale*.4};
   if(scenicLand(site.x,site.y)&&!repairClear(site.x,site.y)&&!repairClear(site.x,site.y-scale*.5)){var box=drawArt(g,j===1&&i===0?'city':['garden-federal','garden-seaglass','garden-bakery'][j],site.x,site.y,scale*(j===1?1.15:.9),1);if(box)MD_TOWNBOXES.push(box);}
  });
 });
}
function marylandRelief(g,p,u){
 if(p.x<-u*2||p.x>W+u*2||p.y<-u||p.y>H+u)return;
 /* Foothill grove and a spring-fed cascade beside the existing mountain. */
 var x=p.x-u*.88,y=p.y+u*.15;if(!scenicLand(x,y)||repairClear(x,y))return;
 g.save();marylandLandClip(g,{x:x-u*.38,y:y-u*.4,w:u*.76,h:u*.85});
 g.fillStyle='#8daa71';g.beginPath();g.ellipse(x,y,u*.35,u*.3,0,0,7);g.fill();
 drawArt(g,'soft-waterfall',x+u*.04,y+u*.16,u*.48,1);
 drawArt(g,'pack-rocks',x-u*.13,y+u*.19,u*.18,1);drawArt(g,'pack-bridge',x+u*.03,y+u*.25,u*.21,1);
 drawArt(g,'pack-pine',x-u*.26,y-u*.08,u*.48,1);drawArt(g,'pack-cherry',x+u*.28,y+u*.06,u*.4,1);g.restore();
}
// Dry land anchors keep the waterfront stops connected to the shoreline.
var CHESAPEAKE_STOPS=[
 {id:'baltimore-harbor',name:'Baltimore Harbor',label:'Baltimore',lat:39.283,lng:-76.612,dx:-.18,dy:-1.68,kind:'city',note:'A little waterfront skyline at the head of the bay.'},
 {id:'great-falls',name:'Great Falls',label:'Great Falls',lat:38.9976,lng:-77.253,dx:-.85,dy:-1.29,kind:'falls',note:'Rapids and rocky overlooks on the Potomac.'},
 {id:'old-town-alexandria',name:'Old Town Alexandria',label:'Old Town',lat:38.8048,lng:-77.0469,dx:.18,dy:.98,kind:'row',note:'Brick row houses and a waterfront at the end of King Street.'},
 {id:'annapolis-harbor',name:'Annapolis Harbor',label:'Annapolis',lat:38.9784,lng:-76.4922,dx:-.18,dy:.58,kind:'harbor',note:'A Chesapeake harbor with brick streets and sailboats.'}
],CHESAPEAKE_BOXES=[];
function chesapeakeFooting(x,y,w){
 return scenicLand(x-w,y)&&scenicLand(x,y)&&scenicLand(x+w,y)&&
  scenicLand(x-w,y-3)&&scenicLand(x+w,y-3);
}
function chesapeakeStops(g){
 CHESAPEAKE_BOXES=[];
 var z=S.zoom;if(z<6.76)return;
 var u=Math.min(84,chesapeakeLandmarkH(z)),spread=1-cloudEase(9.1,10.85,z);
 CHESAPEAKE_STOPS.forEach(function(stop){
  var point=proj(stop.lat,stop.lng),scale=u*(stop.kind==='harbor'?.69:.58),site=null,half=scale*.64;
  var x0=point.x+stop.dx*u*spread,y0=point.y+stop.dy*u*spread;
  if(x0<-u||x0>W+u||y0<-u||y0>H+u)return;
  var offsets=[[0,0],[-.26,0],[-.45,.16],[.28,.18],[-.55,.36],[.12,.55],[-.27,.63],[-.57,-.32],[.36,-.24]];
  if(stop.kind==='harbor')offsets.push([-.85,.1],[-1.12,.25],[-1.44,.23],[-.88,-.37],[-1.65,-.23],[.1,1.04]);
  for(var i=0;i<offsets.length&&!site;i++){
   var x=x0+offsets[i][0]*u,y=y0+offsets[i][1]*u;
   var box={x:x-half,y:y-scale,w:half*2,h:scale+5};
   if(!chesapeakeFooting(x,y,half*.9))continue;
   if(REPAIR.boxes.concat(CHESAPEAKE_BOXES.map(function(b){return b.box;})).some(function(a){
    return box.x<a.x+a.w+9&&box.x+box.w+9>a.x&&box.y<a.y+a.h+10&&box.y+box.h+10>a.y;
   }))continue;
   site={x:x,y:y,box:box};
  }
  if(!site)return;
  var x=site.x,y=site.y,artBox=null;
  g.save();
  if(stop.kind==='falls'){
   artBox=drawArt(g,'soft-waterfall',x,y,scale,1);
   if(chesapeakeFooting(x-half,y-3,3))drawArt(g,'pack-pine',x-half,y-3,scale*.63,1);
   if(chesapeakeFooting(x+half*.83,y+2,3))drawArt(g,'pack-rocks',x+half*.83,y+2,scale*.30,1);
  }else{
   var paving=Math.min(half-2,scale*.62);
   g.save();marylandLandClip(g,{x:x-paving-2,y:y-6,w:2*paving+4,h:17});
   g.fillStyle=stop.kind==='row'?'#d2a797':'#dfc59b';
   g.beginPath();g.ellipse(x,y+2,paving,6,0,0,7);g.fill();
   g.restore();
   if(stop.kind==='harbor'||stop.kind==='row'){
    artBox=drawArt(g,'garden-harbor',x,y,scale*1.08,DPR);
    storyLamp(g,x-half*.92,y+2,scale*.41);storyLamp(g,x+half*.92,y+2,scale*.41);
   }else if(stop.kind==='city'){
    artBox=drawArt(g,'city',x,y,scale*.92,1);
   }
   if(chesapeakeFooting(x+half*.86,y+4,5))drawArt(g,stop.kind==='row'?'pack-cherry':'pack-bush',x+half*.86,y+4,scale*.43,1);
   if(stop.kind==='harbor')bayBoardwalk(g,site,true);
   if(stop.kind!=='city')chesapeakeDock(g,site,scale);
  }
  g.restore();
  if(artBox)CHESAPEAKE_BOXES.push({stop:stop,box:artBox});
 });
}
// Trace the mainland bank, excluding narrow coves and creeks.
// The house and the existing harbor remain the only interactive stops.
// The Annapolis market follows the bend in the harbor. Chesapeake Beach
// instead surrounds the home with two little blocks and a village green.
function bayTown(g,p,city,u,bank){
 var plots=[],z=S.zoom;
 function pos(x,y){return {x:p.x+x*u,y:p.y+y*u};}
 function dry(q,r){return chesapeakeFooting(q.x,q.y,r)&&scenicLand(q.x-r*.65,q.y+3*u)&&scenicLand(q.x+r*.65,q.y+3*u);}
 function path(coords,size,ave){
  var points=coords.map(function(a){return pos(a[0],a[1]);});
  nycRoad(g,points,size*u,ave);
  if(ave)MD_LANES.push.apply(MD_LANES,streetSamples(points));
  if(ave&&z>(city?10.35:9.94))avenueDrive(city?"bay":"beach",points,city?1:2);
 }
 function green(x,y,rx,ry){
  var q=pos(x,y);
  storyOval(g,q.x,q.y,(rx+2)*u,(ry+2)*u,'#a47962');
  storyOval(g,q.x,q.y,rx*u,ry*u,'#fed4a2');
  storyOval(g,q.x,q.y,(rx-6)*u,(ry-5)*u,'#85a354');
 }
 function shop(name,x,y,h){
  var q=pos(x,y),art=artLoad('garden-'+name);if(!art.ok)return;
  var r=h*u*art.img.width/art.img.height*.5;
  if(!dry(q,r)||REPAIR.boxes.some(function(b){
   return q.x+r>b.x&&q.x-r<b.x+b.w&&q.y>b.y&&q.y-h*u<b.y+b.h;
  }))return;
  var lot={x:q.x,y:q.y,w:r,h:h*u};plots.push(lot);
  MD_TOWNBOXES.push({x:q.x-r-3,y:q.y-h*u-3,w:2*r+6,h:h*u+6});
  storyOval(g,q.x,q.y+2*u,r+4*u,5*u,'rgba(70,46,53,.36)');
  g.fillStyle='#ba8064';g.fillRect(q.x-r,q.y-2*u,r*2,7*u);
  g.fillStyle='#f6d2a1';g.fillRect(q.x-r,q.y-u,r*2,4*u);
  drawArt(g,'garden-'+name,q.x,q.y,h*u,DPR);
  drawArt(g,'pack-flowers',q.x-r*.84,q.y+4*u,9*u,DPR);
  storyLamp(g,q.x+r*.96,q.y+4*u,13*u);
 }
 // Keep walkways, curb stones and planted lawns within the western shore.
 g.save();
 marylandLandClip(g,{x:p.x-193*u,y:p.y-(city?6:202)*u,w:303*u,h:(city?242:431)*u});
 if(city){
  path([[0,4],[-29,31],[-59,82],[-137,97],[-181,105],[-174,142],[-131,160],[-43,172],[25,148]],.92,true);
  path([[-143,94],[-100,106],[-64,120],[-27,140],[36,139]],.9,false);
  path([[-76,87],[-116,115],[-116,160],[-105,187],[-45,199],[4,181],[32,146]],.83,false);
  path([[-57,75],[-48,26],[-80,10],[-126,16],[-148,39],[-150,76]],.77,false);
  green(-81,127,35,21);
  plantedCircle(g,pos(22,149),9*u);
 }else{
  var bend=-52*cloudEase(10.65,11.23,z);
  var inlet=MD_PATHS[1];
  if(inlet){
   var lo=0,hi=1;
   for(var step=0;step<9;step++){
    var t=(lo+hi)*.5;
    if((1-t)*(1-t)*inlet[0].y+2*t*(1-t)*inlet[1].y+t*t*inlet[2].y<p.y-179*u)lo=t;else hi=t;
   }
   bend=((1-t)*(1-t)*inlet[0].x+2*t*(1-t)*inlet[1].x+t*t*inlet[2].x-p.x)/u;
  }
  path([[bend,-179],[-50,-174],[-99,-152],[-128,-126],[-123,-97],[-78,-87],[8,-93],[34,-85]],.96,true);
  path([[-122,-99],[-128,-36],[-118,19],[-76,51],[-53,97],[-57,152],[-28,178],[36,177]],.86,true);
  path([[-108,31],[-83,9],[-48,4],[9,2],[59,11]],.84,false);
  path([[-15,-160],[-64,-135],[-65,-92]],.74,false);
  path([[-109,27],[-83,94],[-80,135],[-51,156],[25,130],[58,122]],.82,false);
  path([[-60,65],[-1,72],[50,79]],.85,false);
  path([[-114,-107],[-101,-133],[-69,-128],[-24,-132],[-10,-140]],.62,false);
  green(-9,104,38,25);
  plantedCircle(g,pos(bend,-179),8*u);
 }
 g.restore();
 if(city){
  shop('hall',-105,76,60);
  shop('block',-60,59,27);
  shop('gables',-152,87,35);
  shop('shops',-145,145,39);
  shop('gazebo',-80,129,33);
  shop('boathouse',-27,183,30);
 }else{
  shop('gables',-41,-137,39);
  shop('shops',-79,-94,41);
  shop('boathouse',-105,-58,24);
  shop('gazebo',-9,104,32);
  shop('beacon',40,177,52);
  shop('row',-89,116,27);
 }
 var details=city?[[-142,37],[-129,24],[-110,16],[-62,17],[-29,14],[-76,41],[-157,18],[-151,190],[-108,208],[-10,115],[7,106],[-172,91],[-90,154],[-65,81],[-119,147],[-132,177],[-94,184],[-67,193],[-49,124],[-70,108],[-42,164],[-166,119],[-115,104],[-155,60]]:
  [[-92,-174],[-66,-161],[-24,-101],[-111,-150],[-123,-165],[-52,-161],[-116,-139],[-116,-113],[-47,-96],[-111,-49],[-84,-42],[-98,13],[-114,58],[-85,71],[-78,112],[-35,102],[18,104],[-27,129],[4,146],[14,170],[49,194],[-20,190],[-124,-69],[-106,124]];
 details.forEach(function(a,i){
  var q=pos(a[0],a[1]);
  if(!dry(q,5*u)||bayLaneNear(q.x,q.y,9*u)||plots.some(function(b){return Math.abs(q.x-b.x)<b.w+3*u&&q.y>b.y-b.h&&q.y<b.y+14*u;}))return;
  if(i%4===0)storyLamp(g,q.x,q.y,18*u);
  else drawArt(g,i%3?'garden-oak':'garden-cherry',q.x,q.y,(18+i%5*2)*u,DPR);
  drawArt(g,'pack-flowers',q.x-5*u,q.y+2*u,9*u,DPR);
 });
 // Soft flower beds frame the walk without filling the central lawn.
 var edge=city?[-81,127,31,18]:[-9,104,33,20];
 for(var j=0;j<14;j++){
  var a=Math.PI*(j+.4)/7;
  if(Math.abs(Math.sin(a))>.88)continue;
  var q=pos(edge[0]+Math.cos(a)*edge[2],edge[1]+Math.sin(a)*edge[3]);
  if(!dry(q,4*u))continue;
  drawArt(g,j%3?'pack-flowers':'pack-bush',q.x,q.y,10*u,DPR);
  if(j%4===0)storyLamp(g,q.x+3*u,q.y,13*u);
 }
 if(city){
  var turn=pos(-6,113);
  if(dry(turn,17*u)){
   storyOval(g,turn.x,turn.y,18*u,9*u,'#ebc998');
   storyOval(g,turn.x,turn.y,15*u,7*u,'#4fb4bf');
   storyOval(g,turn.x,turn.y,9*u,4*u,'#66dbcd');
   scenicMark(g,turn.x-u,turn.y-12*u,'#fff8df',2*u,13*u);
   scenicMark(g,turn.x-3*u,turn.y-10*u,'#d0f5ec',6*u,2*u);
   drawArt(g,'pack-flowers',turn.x-16*u,turn.y+4*u,10*u,DPR);
   drawArt(g,'garden-cherry',turn.x+17*u,turn.y+7*u,18*u,DPR);
  }
 }
 // The marina is aligned to a real landing, with a walk back to the green.
 var end=bank.find(function(a){return a.j>=(city?144:123);});
 if(end&&end.x>p.x){
  var q=pos(city?22:26,city?149:123);
  if(dry(q,3))nycRoad(g,[q,{x:end.x-9*u,y:end.y}],.81*u,false);
 }
 return plots;
}
function bayBoardwalk(g,p,city){
 var z=S.zoom,unit=Math.min(1.42,Math.pow(2,(z-(city?11.35:10.65))*.44));
 if(z<(city?9.6:9.15)||p.x<-290||p.x>W+185||p.y<-235||p.y>H+210)return;
 // At regional scale the post office lies between the two scenes. Keep
 // both miniature streets below the free distance to its front steps.
 var mail=repairBox('mail');
 var free=city?mail.y-p.y-12:p.y-mail.y-mail.h-35;
 unit=Math.min(unit,free/(city?204:186));
 if(unit<.33)return;
 var min=city?24:-151,max=city?164:152,bank=[];
 for(var j=min;j<=max;j+=3){
  var y=p.y+j*unit;
  if(y<0||y>=H)continue;
  for(var dx=-40;dx<=161;dx+=2){
   var x=p.x+dx*unit;
   if(!scenicLand(x-3,y)||!scenicLand(x-14*unit,y)||terrainAt(x+2,y)!=='water'||terrainAt(x+16*unit,y)!=='water')continue;
   bank.push({x:x,y:y,j:j});break;
  }
 }
 if(bank.length<3)return;
 g.save();g.globalAlpha*=cloudEase(city?9.6:9.15,city?10.85:10.42,z)*cloudEase(.33,.46,unit);
 var path=[],last=null;
 bank.forEach(function(a){
  var w=(city?9:14+6*Math.cos(a.j*.055))*unit;
  if(!city&&Math.abs(a.j)<34)w=8*unit;
  if(scenicLand(a.x-w,a.y)){
   scenicMark(g,a.x-w,a.y,city?'#ce9f7c':'#f3ce93',w,3*unit+1);
   scenicMark(g,a.x-4*unit,a.y,'#ffe6b0',4*unit,3*unit+1);
   if(a.j%4===0)scenicMark(g,a.x,a.y,'#c2f0e4',5*unit,1.6*unit);
  }
  if(!city&&Math.abs(a.j)<29)return;
  var x=a.x-w-5*unit;
  if(!last||a.j-last.j>4||Math.abs(x-last.x)>20*unit)path.push([]);
  last={x:x,y:a.y,j:a.j};path[path.length-1].push(last);
 });
 path.forEach(function(points){if(points.length>1)nycRoad(g,points,unit*.92,false);});
 function at(j){return bank.find(function(a){return a.j>=j&&a.j<j+11;});}
 var shopFronts=bayTown(g,p,city,unit,bank);
 function row(j,id,h){
  var a=at(j);if(!a)return;
  var img=artLoad(id);if(!img.ok)return;
  var r=h*unit*img.img.width/img.img.height*.5,x=a.x-24*unit-r,y=a.y;
  if(!city&&j<0){
   // Find a dry frontage between the cottage lane and the shore.
   for(var k=-133;k<=-96;k+=4){
    var front=at(k);if(!front)continue;
    var plot=front.x-19*unit-r;
    if(!chesapeakeFooting(plot,front.y,r)||repairClear(plot,front.y)||
       marylandPathNear(plot,front.y,r+3)||marylandPathNear(plot,front.y-h*unit*.55,r+3))continue;
    a=front;x=plot;y=front.y;break;
   }
   if(marylandPathNear(x,y,r+2))return;
  }
  if(city&&j===81){
   // Fit the market between the clock tower block and the sailboat quay.
   var left=p.x-38*unit,right=a.x-16*unit;
   if(right-left<36*unit)return;
   h=Math.min(h,(right-left)*img.img.height/(unit*img.img.width));
   r=h*unit*img.img.width/img.img.height*.5;x=right-r;
  }
  if(!chesapeakeFooting(x,y,r)||repairClear(x,y)||shopFronts.some(function(b){
   return Math.abs(x-b.x)<b.w+r+2&&y>b.y-b.h-2&&y-h*unit<b.y+2;
  }))return;
  shopFronts.push({x:x,y:y,w:r,h:h*unit});
  MD_TOWNBOXES.push({x:x-r,y:y-h*unit,w:r*2,h:h*unit});
  nycRoad(g,[{x:x-r,y:y+3},{x:x+r*.8,y:y+4},{x:a.x-13*unit,y:a.y}],unit*.75,false);
  storyOval(g,x,y,r+3,4*unit,'rgba(68,31,59,.3)');
  drawArt(g,id,x,y,h*unit,DPR);
  storyLamp(g,x-r+3,y+3,16*unit);storyLamp(g,x+r-4,y+3,14*unit);
  drawArt(g,'garden-cherry',x-r,y+5,21*unit,DPR);
 }
 row(city?81:-111,'garden-cafe',city?35:21);
 if(city)row(135,'garden-row',26);
 var dock=at(city?88:-76);
 if(dock){
  var length=0;
  // Keep the full mooring when a boat is just beyond the viewport.
  while(length<99){
   var sx=dock.x+(length+3)*unit;
   if(sx<W&&terrainAt(sx,dock.y)!=='water')break;
   length+=2;
  }
  if(length>=38){
   var w=length*unit;
   drawArt(g,'garden-marina',dock.x+w*.48-3,dock.y+4,w*.38,DPR);
   for(var k=1;k<=4;k++)storyGlints(g,dock.x+.19*w*k,dock.y+6,7*unit,23*unit,k);
  }
 }
 for(var i=min+8;i<max;i+=23){
  if(!city&&(Math.abs(i)<40||i<-94))continue;
  var a=at(i);if(!a)continue;
  var x=a.x-23*unit,y=a.y;
  if(!chesapeakeFooting(x,y,6))continue;
  if(!city&&(i>38&&i<62||i>117))continue;
  if(shopFronts.some(function(b){return Math.abs(x-b.x)<b.w+6*unit&&y>b.y-b.h&&y<b.y+18*unit;}))continue;
  if(i%2)storyLamp(g,x,y,16*unit);
  else drawArt(g,i%3?'garden-oak':'garden-cherry',x,y,21*unit,DPR);
  drawArt(g,'pack-flowers',x+6,y+2,8*unit,DPR);
 }
 if(!city){
  [[-48,-119,27],[-41,-91,21],[-34,-84,22],[-47,-81,17],[28,-118,21],[19,-145,22],[51,-139,16],[26,-160,26],[-27,-155,24],[-48,-170,32],[39,97,18],[-31,123,23]].forEach(function(v,i){
   var x=p.x+v[0]*unit,y=p.y+v[1]*unit;
   if(shopFronts.some(function(b){return Math.abs(x-b.x)<b.w+7&&y>b.y-b.h&&y<b.y+v[2]*unit;}))return;
   if(chesapeakeFooting(x,y,7)&&!marylandPathNear(x,y,8)){
    drawArt(g,i%3?'garden-oak':'garden-cherry',x,y,v[2]*unit,DPR);
    drawArt(g,'pack-flowers',x-4*unit,y+3*unit,8*unit,DPR);
   }
  });
  [67,99].forEach(function(j){
   var a=at(j);if(a&&chesapeakeFooting(a.x-11*unit,a.y,8*unit))drawArt(g,'fl-prop-beach-umbrella-chairs',a.x-12*unit,a.y,18*unit,DPR);
  });
  var sail=at(120);
  if(sail&&terrainAt(sail.x+81*unit,sail.y)==='water'){
   drawArt(g,'fl-prop-sailboat',sail.x+81*unit,sail.y,30*unit,DPR);
   storyGlints(g,sail.x+81*unit,sail.y+2,8*unit,22*unit,14);
  }
 }
 g.restore();
}
function chesapeakeDock(g,p,scale){
 if(S.zoom<7.8)return;
 var length=Math.max(10,scale*.86);
 for(var dx=-scale*.66;dx<=scale*2.3;dx+=2){
  var x=p.x+dx,y=p.y+5;
  if(!scenicLand(x-3,y)||terrainAt(x+3,y)!=='water'||terrainAt(x+length,y)!=='water')continue;
  if(x>p.x+10){
   nycRoad(g,[{x:p.x,y:y},{x:p.x+18,y:y+10},{x:x-12,y:y+9},{x:x,y:y}],.84,false);
   if(scenicLand(x-8,y+6))storyLamp(g,x-8,y+6,15);
  }
  scenicMark(g,x-3,y-2,'#896b59',length+3,5);
  scenicMark(g,x-3,y-3,'#e5be91',length+3,2);
  for(var post=1;post<length;post+=6)scenicMark(g,x+post,y,'#72574d',2,5);
  storyLamp(g,x+length-2,y,13);storyGlints(g,x+length-2,y+3,6,17,6);
  if(terrainAt(x+length*.85,y+12)==='water')drawArt(g,'fl-prop-sailboat',x+length*.85,y+14,scale*.48,DPR);
  break;
 }
}
function chesapeakeOpenStop(id){
 var stop=CHESAPEAKE_STOPS.find(function(place){return place.id===id;});if(!stop)return;
 openSheet(head(stop.name,'Chesapeake & Potomac')+'<p class="note">'+esc(stop.note)+'</p>'+
  '<div class="sheet-actions"><button class="pxbtn primary" type="button" data-act="goto" data-lat="'+stop.lat+'" data-lng="'+stop.lng+'" data-z="10.6">Zoom to place</button>'+
  '<button class="pxbtn" type="button" data-act="close">Close</button></div>');
}
HOOKS.beforePins.push(function(){
 if(S.mode!=='map')return;
 CHESAPEAKE_BOXES.forEach(function(item){
  var b=item.box;
  addHit({x:b.x-5,y:b.y-8,w:b.w+10,h:b.h+14},{kind:'chesapeake-stop',id:item.stop.id});
  if(S.zoom>=7.9){
   var x=b.x+b.w*.5;
   var y=b.y-6,after=b.y+b.h+29;
   var labelBeds=[[x,y],[x,after],[x+21,y],[x-28,y],[x-25,after],[x-6,after+16]];
   labelBeds.some(function(a){return a[0]>48&&a[0]<W-48&&storyPlaque(item.stop.label,a[0],a[1],12);});
  }
  labelBoxes.push(b);
 });
});

function knownParkAreas(){
 if(S.zoom<10.6||!TER.on)return [];
 return PARKS.filter(function(a){
  return ['Quiet Waters Park','Sandy Point State Park','Rock Creek Park'].indexOf(a[0])>=0&&isRevealed(a[1],a[2]);
 }).map(function(a){
  var p=proj(a[1],a[2]);
  return {x:p.x-58,y:p.y-57,w:116,h:88};
 });
}
// Upgrade only the named, already-revealed icons in the existing PARKS list.
// Keep the original marker if roads, memories or an occupied shore leave no room.
function drawKnownPark(park,p,z){
 var name=park[0],creek=name==='Rock Creek Park',beach=name==='Sandy Point State Park';
 if(!creek&&!beach&&name!=='Quiet Waters Park')return false;
 if(!TER.on||z<10.6)return false;
 var u=.48+.58*cloudEase(10.6,12.7,z),x=p.x,y=p.y;
 // Coastal marker coordinates can fall just outside the simplified shoreline.
 function fits(cx,cy){return [-34,0,34].every(function(dx){
  return scenicLand(cx+dx*u,cy)&&scenicLand(cx+dx*u,cy+10*u)&&scenicLand(cx+dx*u,cy-11*u);
 });}
 if(!fits(x,y)){
  var offsets=[[-17,0],[-33,0],[-45,-10],[-60,7],[-64,27],[20,0],[38,-4]];
  var dry=offsets.find(function(d){return fits(x+d[0]*u,y+d[1]*u);});
  if(!dry)return !scenicLand(x,y);
  x+=dry[0]*u;y+=dry[1]*u;
 }
 var box={x:x-44*u,y:y-44*u,w:88*u,h:64*u};
 if(!labelFree(box))return !scenicLand(p.x,p.y);

 var g=ctx;
 function art(id,dx,dy,h){drawArt(g,id,x+dx*u,y+dy*u,h*u,DPR);}
 g.save();g.translate(x,y);g.scale(u,u);
 g.fillStyle=beach?'#ecd59c':'#9bbc6d';g.beginPath();g.ellipse(0,0,39,16,-.08,0,7);g.fill();
 g.lineCap='round';g.strokeStyle='#eed2a3';g.lineWidth=4;
 g.beginPath();g.moveTo(-34,5);g.bezierCurveTo(-9,-10,15,15,34,2);g.stroke();
 if(creek){
  g.beginPath();g.moveTo(6,-12);g.bezierCurveTo(-16,-6,16,6,-9,12);
  g.lineWidth=8;g.strokeStyle='#78c8c4';g.stroke();g.lineWidth=5;g.strokeStyle='#378fb9';g.stroke();
 }else if(!beach){
  g.fillStyle='#5ab6c3';g.beginPath();g.ellipse(-13,0,15,8,-.16,0,7);g.fill();
 }
 g.restore();
 art('pack-oak',-26,-3,25);art('pack-cherry',24,0,31);
 art('pack-pine',-16,-8,29);art(creek?'pack-bridge':'bench',1,8,creek?16:12);
 art('pack-flowers',-24,12,10);art('pack-bush',29,10,12);art('pack-flowers',20,13,9);
 labelBoxes.push(box);
 if(z>11.45&&x>62&&x<W-62)mapPlaceLabel(name,x,box.y-5,13);
 return true;
}
