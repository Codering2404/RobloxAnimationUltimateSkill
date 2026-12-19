# Places from kits and the place plan

## Places from kits
Polyfork has ~55 themed kits, and each one is a whole place: floor tiles, wall modules, buildings, fences, furniture,
props, things that hang on walls or stand on tables, vehicles. `kitPlace()` lays a kit out from a seed, so the same
kit gives a different room or yard every time.

```
node pf.mjs kits school                 # find the kit
node pf.mjs place school-456eda         # fetch its parts, sorted: floor, ground, wall, window, building, edge,
                                         # inside, outside, onwall, small, vehicle  (prints each list)
```
```js
await loadKit('school-456eda')                                  // in create(), once per kit
const gym = kitPlace({ kit: 'school-456eda', mode: 'room', seed: 8, at: [300, 0, 0],
  must: ['vaulting-horse-…'],                                   // things the script names: always placed
  inside: ['gym-floor-mat-…', 'climbing-rope-…', 'ball-bin-…'] })// optional: only these props (ids from `place`)
scene.add(gym.root)
const yard = kitPlace({ kit: 'halloween-night-46ade4', mode: 'yard', theme: 'night', seed: 3 })
scene.add(yard.root); scene.fog = yard.fog; yard.mood('day', [0, 0, -6])
```
- **room:** 5–6 by 4 modules of 2 m (about 29–35 × 23 studs), open toward +z, 14 studs tall: the kit's floor tiles,
  its wall modules on three sides (some glazed), a painted band and a ceiling above, furniture along the walls,
  small things on tables, signs and clocks on the walls. Put rooms far from the outdoor place (x 300, 420, 540...).
  The camera can stand back past the open side: a shell hides the sky.
- **yard:** 9 × 7 modules of ground tiles, the kit's buildings along the back (one may turn in on a side), fences
  down the sides, props, maybe a parked vehicle, and the photo sky and forest of `world()`. It returns `fog`,
  `mood(name, at)`, `sun`, `hemi` like a world. Themes as for `world()`.
- **stage:** `[[x, z, r]]` in the place's own coordinates: no prop enters these circles. The default keeps the middle
  front clear (room: `[0, D * 0.12, …]`; yard: `[0, D * 0.1, 12]`), which is where the cast stands. Pass your own when
  the story happens elsewhere.
- **Replacing the kit's picks:** `floor`, `walls`, `windows`, `buildings`, `edge`, `inside` / `outside` (props),
  `onwall`, `small`, `vehicles`: lists of ids from `node pf.mjs place`. The sorting is by size and name, so a yard can
  get an indoor thing: if a prop is wrong for the place, pass the list you want.
- Returns `{ root, kind, kit, seed, size: [W, D], stage, plan, clear }`. `life(place, { people, seed })` walks extras
  through it (`plan` gives life its lanes). Every part is measured by the frame check like the rest of the world.
- `night: true` makes the models' lights glow (lamps, windows); a yard with `theme: 'night'` does it by itself.

## The place plan
story.json `"places"` says where every line happens and how it is built. The render checks it against what the scene
really built (`kitPlace`, `world`, `indoor` all report themselves) and against the person's recent videos
(`node render.mjs history`; the list is kept on this computer in `~/roblox-shorts/history.json`).
```json
"places": [
  { "name": "the ward", "lines": [1, "2-4"], "build": "kit:hospital-kit-2ebfcb", "models": ["hospital-bed-31132d"] },
  { "name": "the car park", "lines": [5, 6], "build": "world:city" },
  { "name": "her bedroom", "lines": [7], "build": "room:bedroom" },
  { "name": "the rocket", "lines": [8], "build": "hand", "why": "no kit or model has a rocket like the story's" }
]
```
- `lines`: line numbers (1 = the first line), or ranges like `"2-4"`. Every line needs a place.
- `build`: `kit:<kit-id>`, `world:<kind>`, `room:<kind>` or `hand` (with a `why`).
- `models`: the things the line names; each must really appear in the scene.
- The video refuses: a line with no place, a place the scene never built, a listed model never used, a `hand` place
  with no reason, the same place + theme + seed as a recent video, the same opening place (and theme) as one of the
  last two videos, or 60% of the models shared with the last video. `check` and `stills` print the same problems
  early. `"repeat": "<why>"` turns the history problems into notes, only for a follow-up the person asked for.

