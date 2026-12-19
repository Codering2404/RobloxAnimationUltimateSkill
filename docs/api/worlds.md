# Worlds, living streets and the shop street

## Places
`world({ kind, theme, seed })` returns `{ root, fog, mood, kind }`. Add `root` to the scene and set `scene.fog = fog`. **Every video picks a kind it has not just used**, so no two videos share a world.
- `kind: 'suburb'`: family homes with lawns, driveways, fences, trees. Same layout as the street below (pavement x -3.5..3.5, road x 3.5..17.5), but the homes sit 10 studs back and the lawns (x < -3.6) are walkable.
- `kind: 'meadow'`: open green land with real grass and flowers, hills, a dirt path along z at x -2..2, a pond at (17, -16), a fence at z -30. Flat for 45 studs around the origin. Stand people on the grass, not the path.
- `kind: 'plaza'`: the town square. Cobbles x -26..26, z -26..26; a fountain at (0, -8); the town hall with a clock at z -40; market stalls at x -15 and 15; shops around the edge.
- `kind: 'city'`: the shop street described below.
- `kind: 'downtown' | 'oldtown' | 'market'`: the shop street in one style (glass and concrete towers; a brick old town; market stalls).
- `kind: 'forest'`: deep woods. A winding dirt trail through the origin, a clearing round it (radius 11+), firs and leafy trees, ferns, logs, rocks, mushrooms; by seed a log cabin with a campfire, a campfire with a tent, a lookout tower or fallen trees, and a stream with a bridge or a pond.
- `kind: 'hills'`: rolling green hills all round a flat valley floor (flat for 34+ studs round (0, -10)); a lane winding up and over, fences that follow the ground, a farmhouse and barn on a hill, sheep, a lone big tree. The camera never goes under the ground.
- `kind: 'beach'`: dry sand round the origin, the sea toward -z (shore at z -22..-32, a foam line), palms, umbrellas and towels, a lifeguard tower, a pier, a sandcastle, a beach ball, beach huts, rocks at both ends, islands on the horizon.
- `kind: 'park'`: a big park: winding paths, a playground (slide, swings, climbing frame, roundabout, sandpit, see-saw), a lake with ducks, a gazebo / statue / clock tower, an ice-cream cart, benches, picnic blankets, groves of trees. The centre is clear for the story.
- `kind: 'campus'`: a university quad: the real university building at the back (rooms inside: `w.root.userData.campusBuilding`), paths across the lawn, a statue, trees, benches, bikes.
- `kind: 'space'`: a moon base: craters and rocks, white modules joined by tubes, glass domes with plants, a rocket on a landing pad, a rover, solar panels, an antenna dish; black sky with stars and the Earth.
- `kind: 'sports'`: a football pitch round the origin (people at the centre circle), goals with nets, a running track, stands with a crowd on one side, team benches on the other, a basketball court, floodlights, a scoreboard, a ball.
- **Building your own set inside the world** (a tower, a cinema, a field far down the street): call `w.clear(x, z, radius)` for that spot first, so no horizon hill, tree or far house stands inside it. Check the stills for anything poking through a set.
- Rooms: `indoor({ kind, at: [x, 0, z], seed, night?, wall?, floor? })` returns a furnished room to add to the scene. Kinds: `living`, `classroom`, `diner`, `library`, `bedroom`. It is 26 wide, 20 deep, 12 tall and open toward +z; people stand at z -6..8. Put each room far away (`at: [600, 0, 0]`, the next at 680) and pass that spot to `mood`.
- **The seed changes the place, not only its colours.** A suburb's houses, trees, street things (hydrant, bus stop, hoop, swing, bins) and parked vehicles; a meadow's path (straight, crossing, none), water (pond, stream, none), fence and its one landmark (windmill, barn, tent, well, rocks, orchard); a square's centrepiece (fountain, statue, big tree, clock, bandstand), hall (width, columns, tower or dome, name), paving and stalls all come from it. Render stills first to see what this seed gave you, then place the story around it.
- `vehicle(kind, colour)` builds one vehicle (front toward +z): `sedan`, `hatch`, `pickup`, `van`, `bus`, `taxi`, `police`, `icecream`, `truck`. The worlds park a seeded mix in the parking lanes (x 5.3 and 15.7, never near z 0); drive your own in the middle lanes (x 9 toward +z, x 12.2 toward -z; with Polyfork cars, one lane at x 10.5); a car pulling over stops at x 5.3 so nothing passes through a parked car. The frame check also sees vehicles: a car through a car, or a person inside a car, is a CLIP like any other (set `c.riding = true` for someone sitting in one). Sedans, hatches, taxis and police cars have a door: `car.userData.door(k)` (k 0 shut to 1 open).
- `home(r, CITY_THEMES.sunny, { w, h, wall, roof, tex: 'siding' | 'brick' | 'stone' })` is one house (front faces +z) for a place you build yourself; `pine(x, z, size, snowy)` and `grassField(root, r, colour, [x0, x1, z0, z1], skip)` add trees and real grass.
- **Texture on what you build:** call `texturize(group)` once after building props or a set from boxes, or they look flat next to the world. To choose a surface for one mesh set `mesh.userData.tex` first: `brick`, `stone`, `cobble`, `tiles`, `planks`, `wood`, `shingle`, `asphalt`, `concrete`, `grass`, `snow`, `sand`, `fabric`, `siding`.

### A living world: NPC people and cars (game logic)
`const L = life(w, { people: 5, cars: 3, seed, stage: [[x, z, radius], ...] }); scene.add(L.root)` in `create()`, then in `update()`: `const d = direct(env, [...cast, ...L.people])`, your shots, `L.step(env.globalT)`, `d.done()`.
- People walk the pavements on their own lanes: the world's solids (hedges, lamps, fences, mailboxes, houses) are measured, each lane keeps only its clear stretches, one NPC per lane, lanes 4.6 studs apart, and they turn round at the end of a stretch. They can never walk into each other or into the world.
- `stage` is where the story happens (the main characters' spots, with room around them): no lane enters it, so extras never walk into the shot's people.
- Cars drive one lane down the middle (x 10.5) in one direction at one speed, evenly spaced, wheels turning; `dir: 1` drives toward the camera, `-1` away; `cars: 0` when the story drives its own car down that lane. Cars are the world's `cars` models if it has them.
- Kinds: `suburb` and `city` (both pavements and the road), `plaza` and `meadow` (people only).
- This replaces hand-placed extras: don't `show()` extras on lawns, kerbs or by hedges; let `life()` place them.

### The shop street
`city({ theme, seed })` (or `world({ kind: 'city', ... })`, which also textures it) returns `{ root, fog, mood }`.
- Themes: `sunny`, `pastel`, `autumn`, `snow`, `night`. Any number as the seed gives a different street.
- People stand on the near pavement: x from -3.5 to 3.5, y = 0. The road is x 3.5 to 17.5 (y = -0.2); buildings start at x = -3.6 on the left and x = 24.6 across the road. The street runs from z = 40 down to z = -150.
- `mood('day' | 'dusk', [x, 0, z])` sets the light; pass where the shot looks so the shadows stay sharp there. Call it every frame.
- **Fog, night and glow inside a story.** The theme is set once, but you can change the light per shot after calling `mood`: for night fog, set `scene.fog.color`, `scene.fog.near` (8) and `scene.fog.far` (55) and lower `w.root`'s lights; set them back in shots that need day. A glowing thing is a mesh with `emissive` colour and `emissiveIntensity` 2–3, plus a `T.PointLight(colour, 40–120, distance 20–40)` next to it. Stronger lights wash out the whole frame.
- **What stands on the near pavement:** street lamps at x = 3 (every 26 studs) and planters at x = -2.4. Check stills for a lamp or planter in front of a face, and move the camera or the person.
- `snowfall()` returns flakes: add them, call `flakes.userData.update(globalT)` each frame.
- Other places (a classroom, a bedroom, a tower) are built in `create` from boxes at a spot far from the street (for example x = 200) and lit by the same light.
