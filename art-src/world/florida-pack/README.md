# Our World — Florida starter asset pack

These individually cropped PNGs come from the generated Florida asset sheet. They have transparent backgrounds where possible; some soft colored edge halos may remain. This is a starter pack, not a tested tileset or a live website update. The coast samples and road segments are decorative, not guaranteed seamless. Cities included reflect the asset sheet, rather than every city in the earlier concept.

## Placement
Use `manifest.json` to map city names to PNGs and approximate latitude/longitude. Convert these coordinates through the existing map projection. Anchor landmark art at its bottom-center (the ground contact point), and use your current map scale; keep Miami slightly larger than other Florida cities. Use the existing coast and terrain as the base. Add palms and mangroves near the southern coast and beach props near Miami.

## Rendering order
1. Existing water and terrain map.
2. Roads drawn as continuous paths using your map renderer, then optional bridge sprites at crossings. Suggested routes: I-95 along east coast, I-4 Tampa–Orlando, I-75 west coast then across southern Florida, US-1 through the Keys.
3. Trees, small decor and city sprites, sorted by screen ground y if appropriate.
4. Click targets, city labels and heart markers. Use real text in the UI, not baked into city art.
5. Fog/cloud overlays and user avatars in your existing order.

## Interaction
Use a single click target per city and reuse the existing memory popup. Visiting a city should reveal its fog region, rather than changing the base artwork. Set CSS image-rendering: pixelated when scaling; avoid fractional scaling when practical. Keep road lines thin, muted warm tan with a pale center line; avoid adding a dense grid at low zoom. Use bridge sprites over water only, and resize or rotate to suit the existing geometry.

## Limitations
Artwork was generated and sliced rather than drawn on a strict pixel grid. Some sprites may need minor manual edge cleanup. Coast samples are not seamless repeat textures. No existing source code was inspected, so integration points and scale need to be adapted to your map.
