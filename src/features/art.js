/* The art pack: sprites cut from the new texture sheet (art/*.png). Each is
   shrunk once to the exact pixel height it is drawn at, so it stays sharp at
   every zoom, and keeps its proportions. */

/* Shared soft map art keeps antialiased edges. Major architecture, clouds,
   UI and canonical avatars retain their existing rendering. */
var SOFT_FOLIAGE={};
['miami','orlando','tampa','st-petersburg','cape-canaveral','west-palm-beach','sarasota','fort-myers','jacksonville','key-west'].forEach(function(n){SOFT_FOLIAGE['fl-city-'+n]='art/world/florida/cities/'+n+'.png';});
['palm-tall','palm-small','palm-bent','mangrove','reeds','lily-pond','pink-blossom-tree','green-bush'].forEach(function(n){SOFT_FOLIAGE['fl-nature-'+n]='art/world/florida/nature/'+n+'.png';});
['lifeguard-hut','beach-umbrella-chairs','yacht','sailboat','flamingo','alligator','manatee'].forEach(function(n){SOFT_FOLIAGE['fl-prop-'+n]='art/world/florida/props/'+n+'.png';});
SOFT_FOLIAGE['fl-florida-sign']='art/world/florida/ui/florida-sign.png';
SOFT_FOLIAGE['fl-heart-pin']='art/world/florida/ui/heart-pin.png';
['miami-sunlit-towers','miami-art-deco-row','south-beach-hotel','orlando-gardens','tampa-harbor','key-west-harbor'].forEach(function(name){
 SOFT_FOLIAGE['fl-'+name]='art/world/florida/cities/'+name+'.png';
});
['streetlight','gazebo','beach-umbrella'].forEach(function(name){
 SOFT_FOLIAGE['fl-prop-'+name]='art/world/florida/props/'+name+'.png';
});
SOFT_FOLIAGE['fl-arched-bridge']='art/world/florida/roads-bridges/arched-bridge.png';
[['pine',['pack-pine','tree-pine','story-pine']],['pine-tall',['pack-pine-tall']],['oak',['pack-oak','tree-oak','story-oak']],['cherry',['pack-cherry','tree-cherry','story-cherry']],['crimson',['pack-crimson']],['bush',['pack-bush','bush','bush-pink']],['flowers',['pack-flowers','flowers','flowers2','flowers3','flowers4']],['rocks',['pack-rocks','rock']],['grass',['pack-grass']]].forEach(function(group){group[1].forEach(function(name){SOFT_FOLIAGE[name]='art/world/soft/'+group[0]+'.png';});});
[['ridge',['soft-ridge']],['hills',['soft-hills']],['waterfall',['soft-waterfall']],['bridge',['pack-bridge','story-bridge']],['dock',['pack-dock','story-pier']],['bench',['bench']],['lamp',['lamp']],['boat',['pack-boat','boat']],['cottage',['story-cottage']]].forEach(function(group){group[1].forEach(function(name){SOFT_FOLIAGE[name]='art/world/soft-scenery/'+group[0]+'.png';});});
[['castle',['story-castle','castle-pink']],['blue-home',['blue-cottage-map','cottage']],['post-office',['civic-post-office','story-post-office']],['capitol',['pack-capitol']],['monument',['pack-monument']],['lighthouse',['story-lighthouse','lighthouse']]].forEach(function(group){group[1].forEach(function(name){SOFT_FOLIAGE[name]='art/world/soft-buildings/'+group[0]+'.png';});});
var CARTOON_CLOUDS=[0,1,2,3,4,5].map(function(i){var name='soft-cloud-'+i;SOFT_FOLIAGE[name]='art/world/soft-clouds/cloud-'+i+'.png';return name;});
function cartoonCloudReady(){return CARTOON_CLOUDS.every(function(name){return artLoad(name).ok;});}
var SOFT_ASPECT_LIMIT={'story-castle':.8,'castle-pink':.8,'blue-cottage-map':1.6,'civic-post-office':1.35};
['federal','seaglass','victorian','library','corner','firehouse','bakery','tenement','villa','mansion','dome','fountain','sakura','needle','museum','grove','lantern','beacon','shops','hall','gables','gazebo','boathouse','coral','crown','lilac','flats','midtown','marina','cafe','deco','rescue','pier','airport','row','ferry','whitehouse','capitol','lincoln','jefferson','smithsonian','harbor','block','oak','cherry'].forEach(function(k){SOFT_FOLIAGE['garden-'+k]='art/garden-'+k+'.png';});
['oak','cherry'].forEach(function(k){SOFT_FOLIAGE['pack-'+k]=SOFT_FOLIAGE['garden-'+k];});
var ART = {}, ARTSIZED = {}, SOFT_SOURCES = {};
function artLoad(name) {
  if (ART[name]) return ART[name];
  if(SOFT_FOLIAGE[name]&&SOFT_SOURCES[SOFT_FOLIAGE[name]])return ART[name]=SOFT_SOURCES[SOFT_FOLIAGE[name]];
  var e = ART[name] = { ok: false, soft:!!SOFT_FOLIAGE[name]&&name.indexOf('fl-')!==0 }, im = new Image();
  if(e.soft)SOFT_SOURCES[SOFT_FOLIAGE[name]]=e;
  im.onload = function () { e.img = im; e.ok = true; if (typeof baseDirty !== 'undefined') baseDirty = true; if(typeof requestMapDraw==='function'&&W)requestMapDraw(); };
  im.onerror = function () { e.bad = true; };
  im.src = SOFT_FOLIAGE[name] || ((typeof WORLD_ASSETS!=='undefined'&&WORLD_ASSETS[name])?WORLD_ASSETS[name].path:'art/' + name + '.png');
  return e;
}
['castle-pink', 'cottage', 'mountain', 'lighthouse', 'city', 'tree-cherry', 'tree-pine', 'tree-oak', 'bush-pink', 'boat', 'rock', 'flowers', 'sign']
  .forEach(artLoad);
['city-ghost', 'blossom', 'cloud1', 'cloud2'].forEach(artLoad);
artLoad('story-cloud');
CARTOON_CLOUDS.forEach(artLoad);
artLoad('story-nyc');
artLoad('map-airplane');
artLoad('blue-cottage-map');
artLoad('pack-capitol');
artLoad('pack-monument');
artLoad('civic-post-office');
['pack-rocks','pack-dock','pack-boat','lamp','bench'].forEach(artLoad);
['soft-ridge','soft-hills','soft-waterfall'].forEach(artLoad);
['pack-pine','pack-pine-tall','pack-oak','pack-cherry','pack-crimson','pack-bush','pack-flowers','pack-grass-medium','pack-forest-floor'].forEach(artLoad);
['story-cottage', 'story-castle', 'story-lighthouse', 'story-post-office', 'story-cherry', 'story-pine', 'story-oak', 'story-mountain', 'story-bridge', 'story-pier'].forEach(artLoad);

function artSized(name, h, res) {
  var e = artLoad(name);
  if (!e.ok) return null;
  var px = Math.max(8, Math.round(h * (res || 1))), key = name + '@' + px;
  if (ARTSIZED[key]) return ARTSIZED[key];
  var pw = Math.max(4, Math.round(e.img.width * px / e.img.height));
  var c = document.createElement('canvas'); c.width = pw; c.height = px;
  var g = c.getContext('2d'); g.imageSmoothingEnabled = e.soft;
  if(e.soft)g.imageSmoothingQuality='high';
  g.drawImage(e.img, 0, 0, pw, px);
  if(!e.soft){var id = g.getImageData(0, 0, pw, px);
    for (var k = 3; k < id.data.length; k += 4) id.data[k] = id.data[k] > 100 ? 255 : 0;
    g.putImageData(id, 0, 0);
  }
  return (ARTSIZED[key] = c);
}
/* stands on (x, y), h tall (css px); returns its box, or null while the art loads */
function drawArt(g, name, x, y, h, res) {
  var asset=artLoad(name),limit=SOFT_ASPECT_LIMIT[name];
  if(limit&&asset.ok)h=Math.min(h,h*limit*asset.img.height/asset.img.width);
  /* Large close-zoom clouds reuse their source, not giant per-height canvases. */
  if(name.indexOf('soft-cloud-')===0&&asset.ok){var cw=h*asset.img.width/asset.img.height;g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(asset.img,x-cw/2,y-h,cw,h);g.restore();return{x:x-cw/2,y:y-h,w:cw,h:h};}
  if(asset.soft)res=Math.max(2,res||1);
  var c = artSized(name, h, res);
  if (!c) return null;
  var w = c.width / (res || 1), hh = c.height / (res || 1), pad = (c.pad || 0) / (res || 1);
  g.save(); g.imageSmoothingEnabled = asset.soft;
  if(asset.soft)g.imageSmoothingQuality='high';
  g.drawImage(c, Math.round(x - w / 2), Math.round(y - hh + pad), w, hh);
  if(g===scenicCtx&&S.zoom>=6.2&&hh>=11&&g.globalAlpha>.6&&
    /^(garden-|pack-(pine|oak|cherry)|fl-nature-palm|story-cottage|soft-ridge)/.test(name))
   townOccluders.push({c:c,x:Math.round(x-w/2),y:Math.round(y-hh+pad),w:w,h:hh});
  g.restore();
  return { x: x - w / 2, y: y - hh, w: w, h: hh };
}
var FLIGHT_HEADING=null;
function drawFlightAircraft(p){
  var sprite=artSized('map-airplane',Math.round(17+23*cloudEase(4.5,9,S.zoom)),DPR);
  if(!sprite){drawSprite(ctx,SP.plane,PAL.plane,p.x,p.y+SP.plane.length*p.scale/2,p.scale,'#6E2549');return;}
  var target=p.heading;
  if(FLIGHT_HEADING===null||reduceMotion)FLIGHT_HEADING=target;
  else FLIGHT_HEADING+=Math.atan2(Math.sin(target-FLIGHT_HEADING),Math.cos(target-FLIGHT_HEADING))*.18;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(FLIGHT_HEADING+Math.PI/2);ctx.imageSmoothingEnabled=false;
  ctx.drawImage(sprite,-sprite.width/DPR/2,-sprite.height/DPR/2,sprite.width/DPR,sprite.height/DPR);ctx.restore();
}
