/* Places with their own little pixel icons: Annapolis Mall, the airports, and the DC buildings that appear as
   you zoom into the city. Each shows from its own zoom level, so the zoomed-out map keeps its simple look
   (the DC monument and capitol picture), and zooming in reveals more buildings at their real places.
   Tap one for its name. Style rules: STYLE.md. */
var POI_SP = {
  mall: [
    '..........oooooo..........',
    '.........obbwbbbo.........',
    '........obwbbwbbbo........',
    '.......obbbbbbwbbbo.......',
    'oooooooooooooooooooooooooo',
    'oPPPPPPPPPPPPPPPPPPPPPPPPo',
    'oPppSSSSSSSSSSSSSSSSSSppPo',
    'oPppSPPPPPPPPPPPPPPPPSppPo',
    'oPppSSSSSSSSSSSSSSSSSSppPo',
    'oooooooooooooooooooooooooo',
    'opwpwpwpwpwpwpwpwpwpwpwpwo',
    'oooooooooooooooooooooooooo',
    'owwwwwwwwwwwwwwwwwwwwwwwwo',
    'owbbwwbbwwbbbbbbwwbbwwbbwo',
    'owbbwwbbwwbwwwwbwwbbwwbbwo',
    'owwwwwwwwwbwwwwbwwwwwwwwwo',
    'owbbwwbbwwbbbbbbwwbbwwbbwo',
    'owbbwwbbwwddddddwwbbwwbbwo',
    'owwwwwwwwwddddddwwwwwwwwwo',
    'oooooooooooooooooooooooooo'],
  gym: [
    'oooooooooooooooooooooo',
    'oYYYYYYYYYYYYYYYYYYYYo',
    'oYvvvvvvvvvvvvvvvvvvYo',
    'oYvYYvYYYYYYYYYYvYYvYo',
    'oYvvvvvvvvvvvvvvvvvvYo',
    'oYYYYYYYYYYYYYYYYYYYYo',
    'oooooooooooooooooooooo',
    'ovvvvvvvvvvvvvvvvvvvvo',
    'ovbbvvbbvvbbbbvvbbvbbo',
    'ovbbvvbbvvbbbbvvbbvbbo',
    'ovvvvvvvvvddddvvvvvvvo',
    'ovbbvvbbvvddddvvbbvbbo',
    'ovvvvvvvvvddddvvvvvvvo',
    'oooooooooooooooooooooo'],
  airport: [
    '.......oo.......',
    '......owwo......',
    '.....owbbwo.....',
    '.....owbbwo.....',
    '......owwo......',
    '......owwo......',
    '...o..owwo......',
    '..owooowwoooooo.',
    '.owwwwwwwwwwwwwo',
    '..owooowwoooooo.',
    '...o..owwo......',
    '.....owwwwo.....',
    '....owwwwwwo....',
    '....oooooooo....'],
  whitehouse: [
    '.......oo.......',
    '......owwo......',
    '...oooooooooo...',
    '..owwwwwwwwwwo..',
    'oooooooooooooooo',
    'owwwwcwcwcwwwwwo',
    'owbwwcwcwcwwbwwo',
    'owwwwcwcwcwwwwwo',
    'owbwwcwcwcwwbwwo',
    'owwwwwwddwwwwwwo',
    'oooooooooooooooo'],
  temple: [
    '.....oooooo.....',
    '...oowwwwwwoo...',
    '.oowwwwwwwwwwoo.',
    'oooooooooooooooo',
    'owcwcwcwcwcwcwco',
    'owcwcwcwcwcwcwco',
    'owcwcwcwcwcwcwco',
    'owcwcwcwcwcwcwco',
    'oooooooooooooooo',
    'owwwwwwwwwwwwwwo',
    'oooooooooooooooo'],
  dome: [
    '.......oo.......',
    '......owwo......',
    '.....owwwwo.....',
    '....owwwwwwo....',
    '...owwwwwwwwo...',
    '...occcccccco...',
    'oooooooooooooooo',
    'owcwcwcwcwcwcwco',
    'owcwcwcwcwcwcwco',
    'oooooooooooooooo'],
  castle: [
    'o.o.........o.o.',
    'ooo.........ooo.',
    'oro.oo.oo.oo.oro',
    'orooroorooroorro',
    'orrrrrrrrrrrrrro',
    'orbrrrrddrrrrbro',
    'orrrrrrddrrrrrro',
    'oooooooooooooooo']
};
var POI_PAL = {
  mall: { o: '#5E2238', p: '#D9879F', P: '#8E3A57', S: '#FFE2A1', w: '#FFF2DF', b: '#7FC3DF', d: '#8A5638' },
  gym: { o: '#2E1F4A', Y: '#F5C518', v: '#5B2D8E', b: '#C9B6F2', d: '#2E1F4A' },
  airport: { o: '#3D4B5C', w: '#EEF2F5', b: '#7FC3DF' },
  whitehouse: { o: '#6B6F7A', w: '#FFFFFF', c: '#D7DBE0', b: '#7FC3DF', d: '#8A5638' },
  temple: { o: '#7A7064', w: '#F4EFE6', c: '#D2C8B8' },
  dome: { o: '#7A7064', w: '#F7F3EA', c: '#D7CEBE' },
  castle: { o: '#5A2A2A', r: '#B5553F', b: '#7FC3DF', d: '#3D2A20' }
};
/* id, name, lat, lng, icon, shows from zoom, note */
var POIS = [
  ['annapolis-mall', 'Annapolis Mall', 38.9875, -76.5446, 'art:poi-mall', 10.0, 'Westfield Annapolis Mall and the AMC theatre, off Jennifer Road by the US-50 and Route 2 junction.'],
  ['planet-fitness', 'Planet Fitness', 39.1246, -76.5836, 'gym', 10.4, 'Planet Fitness on Ritchie Highway, Severna Park and Pasadena.'],
  ['dca', 'Reagan National Airport', 38.8512, -77.0402, 'airport', 8.6, 'Ronald Reagan Washington National (DCA), right on the Potomac.'],
  ['bwi', 'BWI Airport', 39.1774, -76.6684, 'airport', 8.6, 'Baltimore/Washington International Thurgood Marshall (BWI).'],
  ['iad', 'Dulles Airport', 38.9531, -77.4565, 'airport', 8.6, 'Washington Dulles International (IAD).'],
  ['whitehouse', 'The White House', 38.8977, -77.0365, 'whitehouse', 11.95, '1600 Pennsylvania Avenue.'],
  ['lincoln', 'Lincoln Memorial', 38.8893, -77.0502, 'temple', 11.95, 'At the west end of the National Mall, facing the Reflecting Pool.'],
  ['jefferson', 'Jefferson Memorial', 38.8814, -77.0365, 'dome', 11.95, 'On the Tidal Basin, ringed by cherry trees.'],
  ['smithsonian', 'Smithsonian Castle', 38.8888, -77.0260, 'castle', 12.25, 'The red sandstone castle on the Mall.']
];
function poiScale(z, from) { return Math.max(2, Math.min(5, Math.round(2 + (z - from) * 0.9))); }
HOOKS.beforePins.push(function () {
  if (S.mode !== 'map') return;
  var z = S.zoom;
  POIS.forEach(function (it) {
    if (z < it[5]) return;
    var p = proj(it[2], it[3]); if (p.x < -40 || p.y < -50 || p.x > W + 40 || p.y > H + 30) return;
    var civic=it[5]>=11.9, airport=it[4]==='airport';
    // Airports yield to town artwork until the two have separated.
    if(airport&&!labelFree({x:p.x-17,y:p.y-31,w:34,h:35}))return;
    var s = airport?2:civic?Math.min(3,1.5+Math.max(0,z-12.8)*.4):poiScale(z,it[5]);
    var a = Math.min(1, (z - it[5]) / 0.5 + 0.35), b;
    if(civic)p=civicPlot(it);
    if(it[0]==='annapolis-mall'){
      // Keep the mall west of the castle until the real blocks separate.
      var castle=repairBox('elena'),ph=homeArtH(z)*.65;
      if(p.y-ph<castle.y+castle.h+44&&p.y>castle.y-8)
        p.x=Math.min(p.x,castle.x-ph*.96-10);
      if(!chesapeakeFooting(p.x,p.y,.55*ph))return;
    }
    ctx.save(); ctx.globalAlpha = a;
    if(civic){
      civicBase(ctx,p);
      b=drawArt(ctx,it[0]==='whitehouse'?'garden-mansion':'garden-'+it[0],p.x,p.y,p.h,DPR);
    }else if(airport&&scenicLand(p.x,p.y)){
      var ah=Math.min(43,21+Math.max(0,z-10)*6);
      while(ah>13&&(!scenicLand(p.x-ah*.7,p.y)||!scenicLand(p.x+ah*.7,p.y)))ah-=3;
      b=drawArt(ctx,'garden-airport',p.x,p.y,ah,DPR);
    }else if (/^art:/.test(it[4])) {
      /* a painted picture, kept well under the castle's size: about 40% of a home's height, growing gently with zoom */
      var ph = homeArtH(z) * (it[0]==='annapolis-mall'?.65:.82);                                   /* the same height as the post office */
      ctx.fillStyle = 'rgba(60,40,50,.2)'; ctx.beginPath(); ctx.ellipse(p.x, p.y - 2, ph * 0.5, ph * 0.1, 0, 0, 7); ctx.fill();
      b = drawArt(ctx, it[4].slice(4), p.x, p.y, ph, DPR);
    } else {
      ctx.fillStyle = 'rgba(60,40,50,.22)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, s * POI_SP[it[4]][0].length * 0.46, s * 2, 0, 0, 7); ctx.fill();
      b = drawSprite(ctx, POI_SP[it[4]], POI_PAL[it[4]], p.x, p.y, s, '#FFFFFF');
    }
    ctx.restore();
    if (!b) return;
    addHit({ x: b.x - 6, y: b.y - 6, w: b.w + 12, h: b.h + 12 }, { kind: 'poi', id: it[0] });
    if(civic&&z>=12.8){
      var label=it[1].replace(/^The /,'');
      if(it[0]==='lincoln'&&W<510)label='Lincoln';
      if(!storyPlaque(label,p.x,b.y-5,12)){
       if(it[0]==='smithsonian')storyPlaque('Smithsonian',p.x+16,b.y-29,12);
       else if(it[0]==='jefferson')storyPlaque(label,p.x,p.y+35,12);
       else if(z>13)storyPlaque(label,p.x,b.y-28,12);
      }
    }else if(!civic&&z>it[5]+.6&&!/^art:/.test(it[4]))mapPlaceLabel(it[1],p.x,b.y-5,12);      /* a painted picture speaks for itself */
    labelBoxes.push({ x: b.x - 3, y: b.y - 3, w: b.w + 6, h: b.h + 6 });
  });
});
function poiOpen(id) {
  var it = null; POIS.forEach(function (x) { if (x[0] === id) it = x; }); if (!it) return;
  openSheet(head(it[1], nearestTown(it[2], it[3]).name) + '<p class="note">' + esc(it[6]) + '</p>' +
    '<div class="sheet-actions"><button class="pxbtn" type="button" data-act="close">Close</button></div>');
}
