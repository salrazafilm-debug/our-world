/* Permanent late-afternoon palette. All decoration is on the existing
   scenic cache. No change to map projection or discovery records. */
function storyLamp(g,x,y,h){
 var u=h/14;
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(u,u);
 g.fillStyle='#543443';g.fillRect(-1,-11,2,11);g.fillRect(-2,-2,4,2);g.fillRect(-3,-13,6,4);
 var shine=g.createRadialGradient(0,-11,0,0,-11,11);
 shine.addColorStop(0,'rgba(255,249,174,.98)');shine.addColorStop(.34,'rgba(255,154,42,.55)');shine.addColorStop(1,'rgba(255,152,33,0)');
 g.fillStyle=shine;g.fillRect(-11,-22,22,22);
 g.fillStyle='#ffed95';g.fillRect(-2,-13,4,4);g.fillStyle='#fffced';g.fillRect(-1,-14,2,5);
 g.restore();
}
function storyGlints(g,x,y,w,h,seed){
 for(var i=0;i<13;i++){
  var px=x+(terHash(i,seed,612)-.5)*w,py=y+h*i/13;
  if(terrainAt(px,py)==='water')scenicMark(g,px,py,i%3?'#edaf61':'#fff1a3',2+terHash(seed,i,311)*w*.55,1.3);
 }
}
function storyOval(g,x,y,rx,ry,color){
 g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();
}
function storyPlaque(text,x,y,size){
 if(window.OW_FLORIDA_ART_REVIEW)return false;
 ctx.save();
 ctx.font='bold '+size+'px Georgia,serif';
 var w=Math.ceil(ctx.measureText(text).width)+22,h=size+9;
 var b={x:Math.max(4,Math.min(W-w-4,Math.round(x-w/2))),y:Math.round(y-h),w:w,h:h};
 if(b.x<3||b.x+w>W-3||b.y<3||y>H||!labelFree(b)){ctx.restore();return false;}
 labelBoxes.push(b);
 ctx.translate(b.x,b.y);
 function panel(shrink,dy,color){
  var a=shrink,d=w-shrink,k=h-shrink;
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(a+6,a+dy);ctx.lineTo(d-6,a+dy);
  ctx.lineTo(d,a+6+dy);ctx.lineTo(d,k-6+dy);ctx.lineTo(d-6,k+dy);
  ctx.lineTo(a+6,k+dy);ctx.lineTo(a,k-6+dy);ctx.lineTo(a,a+6+dy);ctx.closePath();ctx.fill();
 }
 panel(0,2,'#563240');panel(0,0,'#482333');panel(1,0,'#ffda8b');panel(2.4,0,'#391e2a');
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff3db';
 ctx.fillText(text,w/2,h/2+.8);ctx.restore();return true;
}
function mallSize(){return Math.min(1.63,Math.pow(2,(S.zoom-13.36)*.76));}
function civicPlot(it){
 var p=proj(it[2],it[3]),s=mallSize(),id=it[0];
 var h={whitehouse:68,lincoln:47,smithsonian:48,jefferson:46}[id]*s;
 if(id==='whitehouse'){p.y-=14*s;p.x-=12*s;}
 if(id==='smithsonian')p.y+=15*s;
 if(id==='jefferson')p.y+=9*s;
 return {x:p.x,y:p.y,h:h,id:id};
}
function civicBase(g,p){
 var s=p.h/42,w=s*30;
 storyOval(g,p.x,p.y+3*s,w+5*s,5*s,'rgba(48,40,57,.35)');
 g.fillStyle='#9d7659';g.fillRect(p.x-w*.64,p.y-3*s,w*1.28,8*s);
 g.fillStyle='#f6d9a6';g.fillRect(p.x-w*.64,p.y-3*s,w*1.28,6*s);
 for(var i=0;i<3;i++){
  g.fillStyle=i%2?'#bf9174':'#ffdcaf';g.fillRect(p.x-w*.33,p.y+(3+i)*s,w*.66,s);
 }
 [-1,1].forEach(function(side){
  drawArt(g,'garden-oak',p.x+side*w,p.y,18*s,DPR);
  drawArt(g,'garden-cherry',p.x+side*w*1.22,p.y+4*s,13*s,DPR);
  drawArt(g,'garden-oak',p.x+side*w*.6,p.y+5*s,9*s,DPR);
  drawArt(g,'pack-flowers',p.x+side*w,p.y+3*s,7*s,DPR);
  storyLamp(g,p.x+side*w*.82,p.y+3*s,11*s);
 });
}
// Lay a path from the steps to a painted street in front of the building.
// Project onto each candidate segment and stop at the near curb.
function civicWalk(g,lot,s){
 var x=lot.x,y=lot.y,limit=39*s,best=limit,gate;
 if(!scenicLand(x,y)||x<-55||x>W+55||y<-48||y>H+35)return;
 civicCurbs.forEach(function(road){
  var a=road.a,b=road.b,dx=b.x-a.x,dy=b.y-a.y;
  var t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1)));
  var vx=a.x+t*dx-x,vy=a.y+t*dy-y,d=Math.hypot(vx,vy);
  if(vy<8*s||Math.abs(vx)>vy*.85||d>=best)return;
  var f=1-road.w*.42/d;
  for(var k=0;k<=4;k++)if(!chesapeakeFooting(x+vx*f*k/4,y+vy*f*k/4,3*s))return;
  best=d;gate={x:x+vx*f,y:y+vy*f};
 });
 if(!gate)return;
 var wide=lot.id==='capitol'||lot.id==='whitehouse';
 nycRoad(g,[lot,{x:x,y:y+best*.4},{x:gate.x,y:gate.y-4*s},gate],s*(wide?1.26:.79),false);
 if(best>17*s){
  [-1,1].forEach(function(side){
   var px=gate.x+side*(wide?8:6)*s,py=gate.y-4*s;
   if(chesapeakeFooting(px,py,2*s))storyLamp(g,px,py,10*s);
  });
 }
}
function mallDistrict(g){
 var z=S.zoom;if(z<11.3)return;
 var focus=proj(38.89,-77.03),s=mallSize(),r=kmToPx(6);
 if(focus.x<-r||focus.x>W+r||focus.y<-r||focus.y>H+r)return;
 var plots=POIS.filter(function(it){return it[5]>=11.9;}).map(civicPlot);
 var a=proj(38.8895,-77.0353),b=proj(38.8899,-77.0091);
 plots.push({x:a.x,y:a.y,h:77*s,id:'needle'},{x:b.x,y:b.y,h:73*s,id:'capitol'});
 // Cabinet of little garden squares on either side of the civic axis.
 var courts=[[38.907,-77.018,'museum',46],[38.885,-77.018,'fountain',28],
  [38.902,-77.044,'library',33],[38.897,-77.011,'grove',30],
  [38.884,-77.046,'sakura',28],[38.9005,-77.028,'sakura',24]];
 var parks=courts.map(function(c){
  var q=proj(c[0],c[1]);q.h=c[3]*s;q.art='garden-'+c[2];return q;
 }).filter(function(p){return chesapeakeFooting(p.x,p.y,p.h*.48);});
 var tl=unproj(-42,-42),br=unproj(W+42,H+42);
 var step=.00262,items=[],lots=new Map();
 g.save();g.globalAlpha*=cloudEase(11.3,12.45,z);
 plots.concat(parks).forEach(function(p){if(p.id!=='needle')civicWalk(g,p,s);});
 // Static lots staggered inside street blocks. Road and river tests use
 // the same data as street rendering, even when only a block edge is visible.
 for(var i=Math.floor(Math.max(38.853,br.lat)/step);i<Math.ceil(Math.min(38.933,tl.lat)/step);i++){
  for(var j=Math.floor(Math.max(-77.079,tl.lng)/step);j<Math.ceil(Math.min(-76.982,br.lng)/step);j++){
   var lat=step*(i+.25+.45*terHash(i,j,7)),lng=step*(j+.25+.45*terHash(i,j,19)),p=proj(lat,lng);
   var x=p.x,y=p.y,t=terHash(i,j,83);
   if(!scenicLand(x,y)||!scenicLand(x-6*s,y)||!scenicLand(x+6*s,y))continue;
   if(y>a.y-106*s&&y<a.y+24*s&&Math.abs(x-a.x)<32*s)continue;
   if(y>a.y-22*s&&y<a.y+21*s&&x>a.x-(a.x-proj(38.8893,-77.0502).x)&&x<b.x)continue;
   if(plots.some(function(k){return Math.abs(k.x-x)<(k.id==='needle'?15*s:k.h*.83)&&y>k.y-k.h-8*s&&y<k.y+30*s;}))continue;
   if(osmRoadNearXY(x,y,-2)||parks.some(function(p){return Math.abs(x-p.x)<p.h*.76&&y>p.y-p.h-4&&y<p.y+14*s;}))continue;
   var district=lat>38.893||lng>-77.006||lng<-77.057||lat<38.88;
   var block=district&&t<.35&&lat>38.878&&scenicLand(x+10*s,y+3)&&scenicLand(x-10*s,y+3);
   if(!block&&t<.24)continue;
   var h=(block?18+t*34:13+terHash(i,j,18)*13)*s;
   if(block&&(osmRoadNearXY(x,y-h*.4,-2)||osmRoadNearXY(x-h*.29,y,0)||osmRoadNearXY(x+h*.29,y,0))){
    block=false;h*=.68;
   }
   var occupied=false;
   for(var row=i-1;row<=i;row++)for(var col=j-1;col<=j+1;col++){
    var other=lots.get(row+','+col);
    if(other&&Math.abs(x-other.x)<(h+other.h)*.37&&Math.abs(y-other.y)<h*.6)occupied=true;
   }
   if(occupied)continue;
   lots.set(i+','+j,{x:x,y:y,h:h});
   var facades=['federal','corner','firehouse','library','victorian','bakery','block','row'];
   var planting=['lantern','sakura','grove','oak','lantern','cherry'];
   var palette=block?facades:planting;
   var name='garden-'+palette[Math.floor(terHash(i,j,671)*palette.length)];
   items.push({x:x,y:y,h:h,name:name,accent:terHash(j,i,36)});
  }
 }
 items.sort(function(u,v){return u.y-v.y;}).forEach(function(it){
  var h=it.h,x=it.x,y=it.y;
  storyOval(g,x+2*s,y,h*.53,h*.15,'rgba(42,32,49,.37)');
  drawArt(g,it.name,x,y,h,DPR);
  if(it.accent<.36)storyLamp(g,x+h*.42,y+2*s,11*s);
  else if(it.accent>.68)drawArt(g,'pack-flowers',x-h*.39,y+2*s,h*.4,DPR);
 });
 parks.forEach(function(p){
  var r=p.h*.65;
  storyOval(g,p.x,p.y+1,r,r*.31,'#dbab6c');
  storyOval(g,p.x,p.y,r-2,r*.24,'#547435');
  drawArt(g,p.art,p.x,p.y,p.h,DPR);
  drawArt(g,'pack-flowers',p.x-r*.7,p.y+4*s,9*s,DPR);
  storyLamp(g,p.x+r*.8,p.y+2*s,13*s);
 });
 // Plant the two flanks of the Mall, kept clear of the main facades.
 var west=proj(38.8893,-77.0502);
 for(var k=0;k<26;k++){
  var xx=west.x+(b.x-west.x)*(k+.35)/26;
  [-1,1].forEach(function(side){
   var yy=a.y+side*(side>0?32:45)*s;
   if(!scenicLand(xx,yy)||plots.some(function(c){return Math.abs(c.x-xx)<c.h*.68&&Math.abs(c.y-yy)<c.h;}))return;
   if(k%4===0)storyLamp(g,xx,yy,15*s);
   else drawArt(g,k%3===0?'garden-sakura':k%2?'garden-lantern':'garden-grove',xx,yy,(16+k%4*2)*s,DPR);
  });
 }
 // Boats only on uninterrupted strips of the Potomac.
 [[38.8785,-77.0407],[38.866,-77.034],[38.895,-77.0607]].forEach(function(pos,i){
  var p=proj(pos[0],pos[1]),h=(i?14:19)*s;
  for(var k=0;k<13;k++){
   var x=p.x+(k%2?-1:1)*Math.ceil(k/2)*h*.43;
   if(![-1,0,1].every(function(d){return terrainAt(x+d*h,p.y)==='water'&&terrainAt(x+d*h,p.y-h*.48)==='water';}))continue;
   drawArt(g,i===1?'fl-prop-sailboat':'garden-ferry',x,p.y,h,DPR);
   storyGlints(g,x,p.y+2,h*.8,h*1.4,i);break;
  }
 });
 // Sunlight near bridge piers and along the waterfront.
 for(var m=0;m<14;m++){
  var bank=proj(38.873+m*.0023,-77.043);
  for(var dx=-1;dx<1;dx+=.04){
   var sx=bank.x+dx*kmToPx(1.75);
   if(sx<0||sx>W||bank.y<0||bank.y>H)continue;
   if(scenicLand(sx,bank.y)&&terrainAt(sx+6*s,bank.y)==='water'){
    storyLamp(g,sx,bank.y,12*s);storyGlints(g,sx+9*s,bank.y+3*s,8*s,23*s,m);break;
   }
  }
 }
 g.restore();
}
