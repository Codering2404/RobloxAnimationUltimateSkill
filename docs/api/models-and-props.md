# Real models, props, roofs and trees

### Real models for the story (Polyfork)
The look of the viral shorts comes from real modelled things, so every story gets its own buildings, vehicles and props from Polyfork (thousands of free models in themed kits, at real size). The sky and trees are already real (photo sky by day, photo firs and leafy trees); never build a house, car or big prop from boxes when a model exists.
1. **Find** what each place and line needs, in plain words: `node pf.mjs search school bus`, `node pf.mjs search haunted house --class building`, `--class vehicle | building | prop | character | animal`. `node pf.mjs kits [words]` lists themed kits (Neighborhood, School, Hospital, Restaurant Cafe, Office, Halloween Night, Christmas Village, Alpine and Snow, Campground & Lake, Construction Site, Coast and Boardwalk, Skatepark, New York City, Little Tokyo, Nature & Forest, Cozy Farm, Frontier Town...) and `node pf.mjs kit <kit-id>` shows every part of one. Things from one kit share colours and scale: build each place from one kit.
2. **Fetch** only what this story uses: `node pf.mjs get <id> <id> ...` (into `models/`, about 0.2 MB each). `node pf.mjs list` shows what the project has.
3. **Load and place** in `create()`: `await loadModels([...ids])`, then `const bus = model('yellow-school-bus-0fd3b6'); bus.position.set(10.5, -0.2, -20); scene.add(bus)`. Models stand on y 0, front toward +z, at real size (1 m = 2.9 studs; vehicles at 0.75 so they fit the street). `model(id, { height: 30 })` sets a height in studs instead; `{ night: true }` makes its windows and lamps glow.
4. **A whole street from them:** `world({ kind: 'suburb', theme, seed, houses: [3-5 house ids], cars: [3-5 car ids] })` builds the suburb's homes and parked cars from those models (seeded). Load them first.
5. **Moving parts:** `m.userData.part('door', 80)` opens a door (degrees), `part('wheel-fl', t * 400)` spins a wheel; `modelInfo(id).rigged` lists each model's parts and `modelInfo(id).describe` says what it is.
- **Lanes with models:** parked cars at x 5.3 and 15.7 (the world does this), a car you drive goes down the middle at x 10.5. The frame check sees model vehicles like any other.
- Every video picks new models: different houses, cars and props from the last video, chosen for this story's places.
- Never share the model files themselves; they are used to make the video.

### Props people hold, throw or land on; roofs; trees in the way
- **A prop someone holds, throws, catches or lands on** (a loaf, a ball, a mattress, a box they carry): set `prop.userData.carried = true` once in `create()`. The frame check then doesn't treat it as a wall. Everything else stays checked.
- **Hide a prop** with `prop.visible = false` on its group; hidden things never count for the frame check.
- **Hold something in a hand:** each frame, after `d.show(...)`, place it from the torso: `c.root.updateMatrixWorld(true); prop.position.copy(c.parts.torso.localToWorld(new T.Vector3(0, -0.3, 1.3)))` (in front of the chest; raise the arms with `c.pose({ armL: [70, 0], armR: [70, 0] })`). A pocket is `(0.6, -1.15, 0.6)`.
- **Someone on a roof or hanging from a gutter:** never guess the height. `roofAt(house, x, z)` gives the real height of the roof at that spot (a two-storey Polyfork house is ~19 studs at the eaves, a bungalow ~10). Pick a tall house for a big fall; you can swap a world's house for another model at the same spot (`m.position.copy(old.position); m.rotation.copy(old.rotation); old.visible = false`).
- **Trees between the camera and a set:** `w.clearTrees(x0, x1, z0, z1)` hides every tree inside that box. Check the stills for leaves across a face or a roof.
- **Small animals and props** come at real size (a pigeon is under 1 stud): give them a size with `model(id, { height: 2.6 })`.


## Clips: animations inside a .glb (playClip)
A `.glb` can carry its own animation clips. `loadModels` keeps them, and `playClip` plays one at a time `t` seconds in:
```js
await loadModels(['char_km_boss_idle'])                 // in create()
const kid = model('char_km_boss_idle', { height: 5.2 }); scene.add(kid)
clipNames(kid)                                           // ['Idle']
playClip(kid, 'Idle', d.u)                               // in update(): the pose at this moment of the shot
```
- **Stateless:** the same `t` always gives the same pose, so any frame can be drawn alone (like the rest of the engine). Pass the time from the shot (`d.u`, or `raw`).
- `{ loop: false }` plays once and stops on the last frame. Default: loops.
- `clipBinds(model, name)` says how many of the clip's bones were found in the model (`matched` of `total`). **0 means the clip moves nothing on that model**: it was made for another rig.
- **Rigs matter.** A Mixamo clip (bones `mixamorig:*`) moves only a model with a Mixamo rig. Models in `models/custom/characters/` have their own bones: `char_km_boss_idle` has its own `Idle` clip and binds fully. The Mixamo clips need a Mixamo-rigged character.
- Tested: the bones move with `t`, repeat is exact, a missing clip name is refused with the list of clips in the file.
- **In a story:** a shot's `has` entry with the model's id plays its clip while the shot runs:
  `"has": [{ "thing": "boss", "model": "char_km_boss_idle", "clip": "Idle", "hold": false }]`
  The id must be in `models/index.json` (run `node build-index.mjs`). `"loop": false` plays the clip once. The model stands where the shot puts a thing (`"at": "front"` works).
