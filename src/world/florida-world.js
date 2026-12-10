/* Florida lives on the ordinary Mercator map. The city art and terrain are
   independent, geographic decorations; the Miami card enters its close-up. */
var MIAMI_WORLD={visible:false,ready:false,box:null,anchor:null,scale:1};
function miamiPrepare(){
  var p=proj(25.7617,-80.1918),s=Math.max(.28,Math.min(2.2,Math.pow(2,(S.zoom-7.8)*.52)));
  var h=108*s,w=174*s,box={x:p.x-w*.82,y:p.y-h*.96,w:w,h:h};
  var visible=S.mode==='map'&&box.x<W+80&&box.y<H+80&&box.x+box.w>-80&&box.y+box.h>-80;
  MIAMI_WORLD={visible:visible,ready:visible&&artLoad('miami-art-deco').ok,box:box,anchor:p,scale:s};
}
function miamiAvoid(x,y,pad){var b=MIAMI_WORLD.box;return MIAMI_WORLD.visible&&b&&x>b.x-pad&&x<b.x+b.w+pad&&y>b.y-pad&&y<b.y+b.h+pad;}
function floridaPalm(g,x,y,h){
  if(drawArt(g,'florida-palm',x,y,h,1))return;
  var u=Math.max(1,h/18);g.save();g.lineCap='round';
  g.strokeStyle='#704b35';g.lineWidth=Math.max(2,u*1.5);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+u*2,y-h*.48,x,y-h*.78);g.stroke();
  g.strokeStyle='#a87549';g.lineWidth=Math.max(1,u*.55);g.beginPath();g.moveTo(x+u,y-1);g.quadraticCurveTo(x+u*2,y-h*.48,x+u*.4,y-h*.78);g.stroke();
  for(var i=0;i<7;i++){var a=-Math.PI+i*Math.PI/6,dx=Math.cos(a)*h*.38,dy=Math.sin(a)*h*.18;
    g.strokeStyle=i%2?'#367c59':'#66a660';g.lineWidth=Math.max(2,u*2.2);
    g.beginPath();g.moveTo(x,y-h*.78);g.quadraticCurveTo(x+dx*.8,y-h*.94+dy,x+dx,y-h*.67+dy);g.stroke();}
  g.restore();
}
function floridaStateLabel(){
  if(S.zoom<5.6||S.zoom>8.2)return;
  var p=proj(27.9,-82.0);
  if(p.x<45||p.y<85||p.x>W-45||p.y>H-80)return;
  tryLabel(p.x,p.y,'FLORIDA',{size:17,fg:'#5E2238',bg:'rgba(255,242,223,.9)',border:'#8E3A57'});
}
function floridaScenery(g){
  var z=S.zoom;if(z<5.5)return;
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
    if(z>6.6&&r<.37&&!miamiAvoid(p.x,p.y,18)&&!scenicAvoid(p.x,p.y,16))palms.push({x:p.x,y:p.y,h:Math.min(29,11+z*1.5)});
    if(lat<26.2&&lng< -80.35&&r>.68){g.fillStyle='rgba(91,151,89,.32)';g.fillRect(p.x-5,p.y-2,11,5);}
  }
  palms.sort(function(a,b){return a.y-b.y;}).forEach(function(p){floridaPalm(g,p.x,p.y,p.h);});
  if(!MIAMI_WORLD.visible)return;
  var a=MIAMI_WORLD.anchor,s=MIAMI_WORLD.scale;
  /* Miami's beach and promenade stay on the real shore beneath the city. */
  for(var yy=-28;yy<42;yy+=5)for(var xx=-95;xx<100;xx+=5){var x=a.x+xx*s,y=a.y+yy*s;if(terrainAt(x,y)!=='land')continue;
    var shore=terrainAt(x+12*s,y)==='water';
    if(shore){g.fillStyle='rgba(244,220,165,.75)';g.fillRect(x,y,6*s,5*s);}
    else if(terHash(Math.round(xx),Math.round(yy),903)<.18){g.fillStyle='rgba(123,181,100,.3)';g.fillRect(x,y,5*s,4*s);}}
  [[-87,-22],[-76,13],[82,-16],[91,17],[-49,34],[62,35]].forEach(function(q,i){var x=a.x+q[0]*s,y=a.y+q[1]*s;if(terrainAt(x,y)==='land')floridaPalm(g,x,y,(26+i%3*4)*s);});
  if(MIAMI_WORLD.ready){var im=artLoad('miami-art-deco').img,b=MIAMI_WORLD.box;
    g.save();g.imageSmoothingEnabled=false;g.drawImage(im,b.x,b.y,b.w,b.h);g.restore();}
}
function miamiWorldLandmark(lm){
  if(!MIAMI_WORLD.visible||!MIAMI_WORLD.ready)return false;
  var b=MIAMI_WORLD.box,p=MIAMI_WORLD.anchor;
  addHit({x:b.x-7,y:b.y-7,w:b.w+14,h:b.h+14},{kind:'landmark',id:lm[0]});
  if(S.zoom>6.3)tryLabel(p.x,Math.max(27,b.y-5),'MIAMI · NEXT TRIP',{size:14,fg:'#5E2238',bg:'#FFF2DF',border:'#8E3A57'});
  return true;
}
