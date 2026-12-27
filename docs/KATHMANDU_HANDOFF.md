# Kathmandu handoff · 26 December 2026

## Continue here

From Yatkha, the shop row is on the right. The palace comes into view to the left past Shiva Parvati, the temple with the two figures in the window. Turn behind the temple and follow the brick shops on the left and the long white wing on the right. The bell stands on a high white platform on the left. The three spires and blank back of Kal Bhairav appear on the right before the relief comes into view around the slab. Positions are estimated from the owner’s screenshots. Hanuman Dhoka, Basantapur Tower, Jagannath and Taleju remain provisional.

Read AGENTS.md and run `git status --short` before editing. Pull the latest branch for the Kathmandu walkthroughs. The [README](../README.md#play-in-a-local-browser) covers local setup.

Run `npm run web -- --port 8104` if Expo is stopped. Open [Basantapur](http://localhost:8104/kathmandu?arrival=basantapur) and select **Bhairav walk**. It passes the palace and Great Bell, turns by the octagonal temple and ends facing the shrine. Moving manually interrupts the guide. **Temple walk** climbs Maju Dega. [Kal Bhairav](http://localhost:8104/kathmandu?arrival=bhairav) starts at eye level. Use View for camera and lighting, or M for the bilingual places map.

Open [White Durbar](http://localhost:8104/kathmandu?arrival=durbar) on foot and choose **Market walk**. Walk between the palace and Garuda toward Kumari Ghar, turn left down Ganga Path and enter the [handicraft market](http://localhost:8104/kathmandu?arrival=market). The red herringbone terrace stands 27 cm above the pale stone path with a 13.5 cm intermediate step. The 24 displays are scenery. Continue beside the palace to Basantapur Tower (Nautalle Durbar). The [batch review checklist](MAPS.md) covers both sides of the market, the ticket booth and both sides of Ganga Path through the Juddha Shamsher junction.

## Alignment

Local (x, z) in metres, north toward decreasing x. When looking down the lane toward decreasing x, larger z is on the left. Add (244, 90) once to reach world coordinates. Mesh fronts start at +Z. Camera yaw is atan2(x − lookX, z − lookZ), with negative pitch looking up. In the sites list, (x, z) is the visitor position and (lookX, lookZ) is the target.

| Area | Local anchors |
| --- | --- |
| Approach | Yatkha gate (40, 170), red pagoda (52, 161), Maju Dega (74, 168), Shiva Parvati (46, 141), white shikhara (79.3, 155.2), Ganesh (83.55, 154) |
| Maru | Garuda (92, 130), white pagoda (92, 142), Kasthamandap (92, 162), Kumari Ghar (122, 129), Ashok Binayak (95, 180), low brick pavilion (104, 176) |
| Palace | Colonnade at z 113 from x 76 to 104, short wing x 54–76, lane wing x 19–43 and z 113–121 |
| Ganga Path | Palace return at x 104 from z 112 to 73, tower (98, 64), market x 120–138 and z 48–97, shop houses x 145, ticket booth (131.4, 43.1) |
| Toward New Road | Left frontage x 104, pottery row z 38 to 9.4, concrete shops to −14.4, side lane to −18.4, pastel and brick houses to −52.4. Juddha Shamsher stands at (110, −63) facing −Z. Layout and facing are estimates. |
| Northern approach | Lane z 125, Great Bell (25.6, 133.5), chaitya (11, 117), royal pillar (16, 118), octagon (1, 135) between brick temples (16, 136) and (−14, 136) |
| Shrine | Kal Bhairav wall (4, 115) faces −X, viewed from (−4, 115). Triple portal temple (12, 103), Taleju backdrop (−26, 114) |

## Where to edit

- In src/kathmandu, bhairav.ts builds the six-armed relief, arch, domes, lions, lamps and offerings. northTemples.ts builds the bell, octagonal gallery and sculpture. durbarFront.ts owns the short white frontage. maruSouth.ts owns the timber hall, Garuda and gold shrine. See temples.ts, maruCourt.ts, maruMarket.ts and basantapur.ts for the surrounding streets and pagodas.
- gangaPath.ts defines the market walk, sites, obstacles and terrace height. gangaBuildings.ts builds the white return, brick wings and Kumari Ghar. nautalle.ts builds the tower at its own origin. marketHouses.ts builds the shop houses and ticket court in square coordinates. craftMarket.ts models the displays. The paving pattern is in render.ts. Keep the corner posts and the gaps between rows clear in gangaPath.test.ts.
- newRoad.ts builds the left-hand houses, cables, cart and junction backdrop. Its shop rows use pasal.ts and the shared frontage width uniform. juddha.ts builds the monument facing +Z before the half-turn in render.ts. gangaPath.ts supplies the paving bounds and fixture positions. gangaRight.ts builds 26 bays facing −X from the shared market corner to the lodge. Dimensions and infill follow the screenshots by eye. Movement review, new map stops and guided routes are deferred.
- northCourt.ts holds the northern walk, solids and levels. oldTown.ts translates sites, combines both courts and resolves walking and ground height. Preserve the Dallu approach and Yatkha lane at world z 260. Yatkha now ends at world x 278, 90 m farther along the road to keep the court clear of the Pyaphal streets. Check inOldTown, avenue bounds, terrain and rendering together when moving these limits.
- Keep CityMap.tsx detail labels aligned with heritageStops, including the inserted bridge at index 1. render.ts handles visibility, lighting and motion. app/kathmandu.tsx handles arrival, camera and tours. The shared frontage shader is in src/lounge/worldVertex.ts.
- Extend northCourt.test.ts when moving geometry. It checks route clearance, stairs, gallery and hall access, collisions and finite geometry. Keep all three guided routes and the return path walkable.

## Verification

The New Road graphics passed typecheck and both focused mesh tests. Reviewed static geometry renders only. The in-game and movement checks are pending in [MAPS.md](MAPS.md).

The new market frontage and tower passed typecheck and 41 Kathmandu tests. The in-game review is [pending](MAPS.md).

Before the Nautalle and market frontage update, typecheck, 788 tests and the Expo web export passed. Checked the palace approach, turn, market walk, market arrival and local map in the in-app browser. Checked the entrance, palace, lane, bell, rear and front shrine views and both maps in desktop Chrome. Physical phone performance and touch clearance still need playtesting.
