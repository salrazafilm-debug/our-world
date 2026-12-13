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
var MD_PATHS=[];
function marylandPathNear(x,y,margin){return MD_PATHS.some(function(p){for(var i=0;i<=20;i++){var t=i/20,u=1-t,px=u*u*p[0].x+2*u*t*p[1].x+t*t*p[2].x,py=u*u*p[0].y+2*u*t*p[1].y+t*t*p[2].y;if(Math.hypot(x-px,y-py)<margin)return true;}return false;});}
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

 MD_PATHS=S.zoom>=11?[]:marylandPathPoints();
 MD_PATHS.forEach(function(a){
  var steps=Math.max(4,Math.min(160,Math.ceil(Math.hypot(a[2].x-a[0].x,a[2].y-a[0].y)/3)));
  var dry=false;
  g.beginPath();
  for(var i=0;i<=steps;i++){
   var t=i/steps,r=1-t,x=r*r*a[0].x+2*r*t*a[1].x+t*t*a[2].x,y=r*r*a[0].y+2*r*t*a[1].y+t*t*a[2].y;
   if(!scenicLand(x,y)){dry=false;continue;}
   if(dry)g.lineTo(x,y);else g.moveTo(x,y);
   dry=true;
  }
  g.strokeStyle='#f2bd88';g.lineWidth=Math.max(6,u*.115);g.stroke();
  g.strokeStyle='#675364';g.lineWidth=Math.max(4,u*.075);g.stroke();
 });
 g.restore();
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
function marylandDetails(g){
 /* Overlapping distant ridges establish a back-to-front relief hierarchy. */
 [[39.40,-77.35,.78],[39.48,-77.53,.62]].forEach(function(a,i){var q=proj(a[0],a[1]),u=homeArtH(S.zoom);if(q.x>-u&&q.x<W+u&&q.y>-u&&q.y<H+u&&scenicLand(q.x,q.y)&&!repairClear(q.x,q.y))drawArt(g,i?'soft-hills':'soft-ridge',q.x,q.y,u*a[2],1);});
 marylandVegetation(g);
 var u=chesapeakeLandmarkH(S.zoom),p=marylandPoints();
 /* Garden framing is authored per landmark, never a random building scatter. */
 ['e','m','b'].forEach(function(id){var a=p[id];if(a.x<-u*2||a.x>W+u*2||a.y<-u||a.y>H+u)return;if(id==='b'&&S.zoom>=10.6)return;
  [-1,1].forEach(function(side){var x=a.x+side*u*(id==='m'?.77:.94),y=a.y+u*.15;if(scenicLand(x,y)){marylandLamp(g,x,y,u*.31);drawArt(g,'pack-flowers',x+side*5,y+3,u*.16,1);}});
  var trees=id==='e'?[[-1.02,-.75],[.95,-.65],[-1.12,.2]]:id==='b'?[[-1.12,-.4],[-1.05,.32]]:[[-.97,-.5],[-.98,.22]];
  trees.forEach(function(v,i){var x=a.x+v[0]*u,y=a.y+v[1]*u;if(scenicLand(x,y))drawArt(g,i%2?'pack-pine':'pack-cherry',x,y,u*.43,1);});
  if(scenicLand(a.x-u*.50,a.y+u*.23))drawArt(g,'bench',a.x-u*.50,a.y+u*.23,u*.15,1);
 });
 marylandRelief(g,p.n,u);
 chesapeakeStops(g);
 /* Supporting towns use existing geographic names and never create new taps. */
 MD_TOWNBOXES=[];MD_TOWNS.forEach(function(a,i){
  var q=proj(a[0],a[1]);if(q.x<-u||q.x>W+u||q.y<-u||q.y>H+u||repairClear(q.x,q.y)||!scenicLand(q.x,q.y))return;
  var scale=u*.52;
  [[-.35,-.13],[.32,-.21],[0,.17]].forEach(function(v,j){
   var x=q.x+v[0]*u,y=q.y+v[1]*u;
   /* Supporting cottages sit beside the roadway rather than over its center. */
   var center=storyRoadOffset(x,y-scale*.4,scale*.62),site={x:center.x,y:center.y+scale*.4};
   if(scenicLand(site.x,site.y)&&!repairClear(site.x,site.y)&&!repairClear(site.x,site.y-scale*.5)){var box=drawArt(g,j===1&&i===0?'city':'story-cottage',site.x,site.y,scale*(j===1?1.15:.9),1);if(box)MD_TOWNBOXES.push(box);}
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
 var z=S.zoom;if(z<7.22)return;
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
   if(stop.kind!=='city')chesapeakeDock(g,site,scale);
  }
  g.restore();
  if(artBox)CHESAPEAKE_BOXES.push({stop:stop,box:artBox});
 });
}
function chesapeakeDock(g,p,scale){
 if(S.zoom<7.8)return;
 var length=Math.max(10,scale*.86);
 for(var dx=-scale*.66;dx<=scale*2.3;dx+=2){
  var x=p.x+dx,y=p.y+5;
  if(!scenicLand(x-3,y)||terrainAt(x+3,y)!=='water'||terrainAt(x+length,y)!=='water')continue;
  scenicMark(g,p.x,y-2,'#c09b73',Math.max(1,x-p.x),3);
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
