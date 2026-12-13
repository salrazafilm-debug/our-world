# Our World environment notes

## Sunny Florida art pass

The attached Whimsical Pixel-Art Map of Florida is the composition and lighting reference. The live map preserves geographic positioning, so the peninsula and barrier islands remain narrower in places than in the illustration.

The grass uses a fine Mercator-aligned raster with coarse meadow color, irregular patches and fine grain. Distance to the land mask controls sand, wet sand, clear shallows and broken foam. Authored groves, ground shadows, lake reeds, and small flower marks layer over that surface. Florida's own planting takes over from the generic scenery as the regional layer becomes visible.

Florida's downtown towers, storefront row, and beach hotel are separate transparent sprites in `art/world/florida/cities`. The built-in image generator used the reference for sunny miniature pixel-art style and was prompted for two isolated rows, one with detailed pink, seafoam and cream Brickell towers and one with low-rise Art Deco hotels, café awnings, balconies, warm windows and no baked terrain or labels. The rows and rightmost hotel were cropped and cleaned before integration.

At street scale the validated Miami footprint caps the art size. South Beach is on a narrow barrier island with its own boardwalk, hotel and beach props. Major-city scaling is checked against both dry land and nearby city silhouettes. The normal map keeps its clouds, and the local art mode removes the atmosphere and Florida labels for review.

The Chesapeake reference renders homes and public buildings as large, readable silhouettes at the same scale where most trees are secondary. Roads are below scenery and are wider in neighborhood views. Clearings have warm tan centers and shaded edges. Bridges begin at road approaches. The city images stand at their bottom contact, with labels and hearts drawn separately.

Florida adopts that hierarchy. Miami uses a warm pink, cream, peach and seafoam palette with lavender side shadows. Jacksonville, Orlando, and Tampa are the next most prominent silhouettes. Boats, beach props, and the smallest towns appear at closer scales. Space between groves forms quiet corridors. Land takes a muted green wash, wetland areas shift toward blue green, and wider turquoise shallows trace the shoreline.

Road paths use geographic control points and gentle curves. Painted road decks, bridge rails, and posts share a subdued warm palette. Coordinates are diagrammatic, especially the barrier islands, the Keys, and small lakes. This is scenery for exploration rather than a road atlas.

Artwork draws in depth order beneath atmosphere. Major footprints make room in the existing cloud placement. Florida's close views reduce decorative cloud opacity without updating exploration data. The normal map uses cream lettering with a narrow dark outline, and Miami keeps the trip heart. The local review server supports Florida, Miami, Orlando, Keys, Chesapeake, and East Coast camera presets. An optional art review removes Florida labels, trip markers and fog on that local server.

Avoid the previous build's repeated palm grid, baked ground platforms, equal-sized props, boxed labels, and coast-spanning skyline bases. Source images are trimmed at the base in the renderer, the wetland reeds are redrawn to avoid a rectangular fringe, and Miami's buildings are independently drawn and grounded.


## Florida district pass

At the statewide phone scale, Orlando reads as a castle and Ferris wheel, Tampa as a skyline with market awnings, and the Keys as a lighthouse connected to the Florida peninsula. At district scale, use land-checked garden paths, plazas, and planted waterfronts to give the landmarks a place to stand. Let the Keys grow more slowly where island width constrains the building footprints. Keep Miami's larger metropolitan composition as the trip focus.

The image generator used the attached Florida illustration as the lighting and pixel-art reference. The brief called for three isolated transparent rows with no terrain, text, or UI. Orlando has a cream and peach castle with blue roofs, a rose-gold Ferris wheel, and flower gardens. Tampa has pastel towers behind a low market pavilion with colorful awnings. Key West has a coral-striped lighthouse and a row of colorful conch cottages. Each row was cropped and cleaned for use as a separate sprite.

## Miami neighborhood pass

Miami's downtown silhouette has room to grow at the statewide zoom. At district zoom the view frames the skyline, the palm garden and arts block on the inland approach, the cottages south of the plaza, and the bayfront. Residential streets follow the coast-facing routes and lead back to the main waterfront. Land checks apply to the building bases and paving. The marina decks stop in water and join only dry shoreline approaches.

## South Beach and statewide scale

Miami uses a larger inland plot at statewide zoom so the full skyline fits above the coast. It returns to the district layout as the view closes in. On the Atlantic side of South Beach, sand widens toward the surf. The land mask also sets the side-to-side position of the boardwalk, hotel plots, palms, and beach furniture, so each can follow the island through a zoom.
