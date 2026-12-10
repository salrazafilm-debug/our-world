/* Artwork is a stylized interpretation. Named tie points explicitly calibrate
   the illustration; this is not an aerial-image/navigation overlay. */
var SPECIAL_REGIONS = {
  'nyc-area': {
    id:'nyc-area',city:'nyc',name:'New York City',level:'area',asset:'nyc-area',worldIcon:'story-nyc',
    anchor:{lat:40.7580,lng:-73.9855},worldZoom:10.6,zoomRange:[1,3],focus:{u:.5,v:.5},
    points:[
      {id:'empire',name:'Empire State Building',lat:40.7484,lng:-73.9857,u:.77,v:.43},
      {id:'liberty',name:'Statue of Liberty',lat:40.6892,lng:-74.0445,u:.81,v:.555},
      {id:'waterfront',name:'NYC waterfront',lat:40.7061,lng:-73.9969,u:.63,v:.49}
    ],
    portals:[{point:'waterfront',target:'nyc-waterfront',label:'Explore the waterfront'}],
    ripples:[{u:.87,v:.68},{u:.73,v:.80}],waterfall:{u:.23,v:.65}
  },
  'nyc-waterfront': {
    id:'nyc-waterfront',city:'nyc',name:'NYC waterfront',level:'closeup',asset:'nyc-waterfront',
    anchor:{lat:40.7061,lng:-73.9969},worldZoom:11.3,zoomRange:[1,3],focus:{u:.5,v:.5},
    points:[
      {id:'empire',name:'Empire State Building',lat:40.7484,lng:-73.9857,u:.59,v:.32},
      {id:'liberty',name:'Statue of Liberty',lat:40.6892,lng:-74.0445,u:.87,v:.30},
      {id:'bridge',name:'Brooklyn Bridge',lat:40.7061,lng:-73.9969,u:.79,v:.46}
    ],portals:[],ripples:[{u:.83,v:.62},{u:.76,v:.76}],waterfall:{u:.12,v:.66}
  },
  'dc-area': {
    id:'dc-area',city:'dc',name:'Washington, DC',level:'area',asset:'dc-area',worldIcon:'pack-capitol',
    anchor:{lat:38.8895,lng:-77.0353},worldZoom:10.6,zoomRange:[1,3],focus:{u:.5,v:.5},
    points:[
      {id:'capitol',name:'US Capitol',lat:38.8899,lng:-77.0091,u:.65,v:.34},
      {id:'monument',name:'Washington Monument',lat:38.8895,lng:-77.0353,u:.18,v:.31},
      {id:'jefferson',name:'Jefferson Memorial',lat:38.8814,lng:-77.0365,u:.90,v:.445}
    ],portals:[],ripples:[{u:.86,v:.70},{u:.75,v:.76}],waterfall:{u:.15,v:.69}
  },
  'florida-area': {
    id:'florida-area',city:'miami',name:'Miami',level:'area',asset:'florida-area',worldIcon:'miami-art-deco',
    anchor:{lat:25.7617,lng:-80.1918},worldZoom:8.2,zoomRange:[1,3],focus:{u:.68,v:.60},
    points:[
      {id:'jacksonville',name:'Jacksonville',lat:30.3322,lng:-81.6557,u:.58,v:.11},
      {id:'orlando',name:'Orlando',lat:28.5383,lng:-81.3792,u:.475,v:.28},
      {id:'miami',name:'Miami',lat:25.7617,lng:-80.1918,u:.75,v:.55}
    ],
    /* The painting is intentionally stylized, so labels use authored positions. */
    stops:[
      {id:'jacksonville',name:'Jacksonville',u:.64,v:.12,note:'The Atlantic welcomes us to Florida.'},
      {id:'orlando',name:'Orlando',u:.49,v:.255,note:'A little magic in the middle of the journey.'},
      {id:'tampa',name:'Tampa',u:.30,v:.31,note:'Palm trees and warm water on the Gulf side.'},
      {id:'miami',name:'Miami',u:.77,v:.48,note:'Our next trip: pastel streets, palms, warm sand and the ocean beside us.'}
    ],portals:[],ripples:[{u:.85,v:.73},{u:.88,v:.79}],visitors:{u:.65,v:.72}
  }
};
/* One approved close-up per city. No nested destinations after entry. */
var nycCloseup=SPECIAL_REGIONS['nyc-waterfront'];
['asset','points','ripples','waterfall'].forEach(function(key){SPECIAL_REGIONS['nyc-area'][key]=nycCloseup[key];});
SPECIAL_REGIONS['nyc-area'].portals=[];
delete SPECIAL_REGIONS['nyc-waterfront'];
SPECIAL_REGIONS['nyc-area'].visitors={u:.40,v:.59};
SPECIAL_REGIONS['dc-area'].visitors={u:.44,v:.59};
Object.keys(SPECIAL_REGIONS).forEach(function(id){
  SPECIAL_REGIONS[id].artworkBounds={u0:0,v0:0,u1:1,v1:1};
  SPECIAL_REGIONS[id].projection='affine-mercator';
  SPECIAL_REGIONS[id].transition={cameraMs:650,blendMs:350,returnMs:900};
});
