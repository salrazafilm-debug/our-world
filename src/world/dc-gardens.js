/* An authored civic garden around the existing DC display anchor.
   Decorative only: all map coordinates, memories and city actions are intact. */
function drawMallWalk(g){
 var t=cloudEase(11.35,12.25,S.zoom);if(!t)return;
 var west=proj(38.8893,-77.0502),east=proj(38.8895,-77.0353);
 if(east.x<-50||west.x>W+50||west.y<-80||west.y>H+80)return;
 var left=west.x+Math.max(14,30*mallSize()),right=east.x-14,w=right-left,y=Math.round(west.y);
 if(w<9)return;
 g.save();g.globalAlpha*=t;
 var h=Math.min(14,4+w*.055);
 g.fillStyle='#ebd6a8';g.fillRect(left-2,y-h/2-2,w+4,h+4);
 g.fillStyle='#1966a1';g.fillRect(left,y-h/2,w,h);
 g.fillStyle='#c5ece5';g.fillRect(left+2,y-h/2+1,w*.54,1);
 for(var k=0;k<14;k++)scenicMark(g,left+terHash(k,2,3)*(w-5),y+(terHash(k,2,7)-.5)*h,'#ffdf90',4,1);
 for(var i=0;i<5;i++){
  var x=left+w*(.1+i*.2);
  if(w<65&&i%2===1)continue;
  if(scenicLand(x,y-9))drawArt(g,i%2?'pack-oak':'pack-cherry',x,y-h/2-4,Math.min(w*.34,23),DPR);
  if(i%2===0)storyLamp(g,x,y+9,12*mallSize());
  if(scenicLand(x,y+10))drawArt(g,i%2?'bench':'pack-flowers',x,y+h/2+12,11,DPR);
 }
 g.restore();
}
function drawDCGardens(g){
 mallDistrict(g);drawMallWalk(g);
 var p=repairPoint('dc'),u=chesapeakeLandmarkH(S.zoom);if(S.zoom>=11.85)return;          /* up close the real streets show around the monument, no lawn over them */
 if(!p||p.x<-u*2||p.x>W+u*2||p.y<-u*2||p.y>H+u)return;
 g.save();g.globalAlpha*=1-cloudEase(10.45,11.85,S.zoom);g.beginPath();
 for(var y=p.y-u*1.5;y<p.y+u*.36;y+=5)for(var x=p.x-u*1.4;x<p.x+u*1.2;x+=5)if(terrainAt(x,y)==='land')g.rect(x,y,5,5);
 g.clip();
 g.fillStyle='#90ae67';g.beginPath();g.ellipse(p.x-u*.1,p.y-u*.35,u*1.28,u*.65,0,0,7);g.fill();
 /* A quiet town edge behind the civic grounds, below the Capitol silhouette. */
 drawArt(g,'garden-library',p.x+u*.59,p.y-u*.55,u*.52,DPR);
 drawArt(g,'garden-federal',p.x+u*.95,p.y-u*.46,u*.42,DPR);
 drawArt(g,'garden-mansion',p.x-u*.42,p.y-u*.77,u*.48,DPR);
 /* Rounded stone promenade surrounding an open central lawn. */
 g.strokeStyle='#9c916e';g.lineWidth=8;g.beginPath();g.ellipse(p.x-u*.1,p.y-u*.03,u*1.13,u*.28,0,0,7);g.stroke();
 g.strokeStyle='#e4d2a5';g.lineWidth=5;g.stroke();
 g.fillStyle='#b4c57d';g.beginPath();g.ellipse(p.x-u*.1,p.y-u*.03,u*.93,u*.16,0,0,7);g.fill();
 /* Small formal reflecting pool, gardens and benches in the forecourt. */
 var pool={x:p.x-u*.65,y:p.y+u*.02,w:u*.45,h:u*.12};
 scenicMark(g,pool.x-2,pool.y-2,'#dfd2b1',pool.w+4,pool.h+4);scenicMark(g,pool.x,pool.y,'#559fae',pool.w,pool.h);scenicMark(g,pool.x+3,pool.y+2,'#b0ddda',pool.w*.55,2);
 [[-.95,-.22],[.68,-.18],[-.9,.20],[.57,.20]].forEach(function(a,i){var x=p.x+a[0]*u,y=p.y+a[1]*u;drawArt(g,'pack-flowers',x,y,u*.20,1);
  if(i<2){scenicMark(g,x-5,y+6,'#705345',12,3);scenicMark(g,x-4,y+9,'#4d493c',2,4);scenicMark(g,x+4,y+9,'#4d493c',2,4);}
 });
 var trees=[[-1.18,-.18],[-1.12,-.72],[-.85,-1.02],[.82,-.3],[.9,-.74],[.5,-1.05],[-1.06,.30],[.87,.30]];
 trees.map(function(a,i){return{x:p.x+a[0]*u,y:p.y+a[1]*u,h:u*(i%3?.42:.5),name:i%3?'garden-sakura':'garden-grove'};}).sort(function(a,b){return a.y-b.y;}).forEach(function(t){drawArt(g,t.name,t.x,t.y,t.h,1);});
 g.restore();
}
