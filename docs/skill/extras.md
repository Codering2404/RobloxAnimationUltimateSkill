# Extras: when the engine doesn't have it

### Extras: when the engine doesn't have it

The engine's rules decide everything (where people stand, the camera, timing, light). When a story needs something the engine doesn't have yet, **add it yourself; never drop it from the story and never edit lib/**:

- **A gesture** (tap the mouth, knock, salute with two fingers, bark): define it in story.json `"moves"` as keyframes. A shot's `does` that says its name or one of its `words` plays it.
  ```json
  "moves": { "tap mouth": { "words": ["taps", "tapping"], "repeat": 2,
    "keys": [ { "t": 0.25, "armR": [138, -24], "head": [4, 0, 0] }, { "t": 0.4, "armR": [126, -24] } ] } }
  ```
  Degrees per channel: `armL`/`armR`/`legL`/`legR` = [forward, out] (forward 150 = arm up at the face, 90 = straight ahead; out negative = across the body), `head`/`torso` = [down or lean, turn, tilt], `lift` = studs off the ground. `t` in seconds (0-8). Rest keys at the start and end are added; `repeat` plays the keys again (taps, knocks); `loop: true` keeps it going. Built in already: wave point cheer laugh dance dance2 shrug facepalm clap nod no think cry stomp flex bow scratch salute jacks look.
- **The owner's own model** (a `.glb` from `models/custom/`, listed in `models/index.json`): `{ "thing": "<word>", "model": "<id>", "clip": "<clip name>", "hold": false }`. The clip plays during that shot (`clipNames` in api.md lists a file's clips). A model that moves nothing on its clip was made for another rig: check `clipBinds`.
- **A thing** (a balloon, a duck, a trophy): a free model (`node sk.mjs search <words>`), or parts in `"make"`.
  **Every thing a line names must be on screen** (the shovel she digs with, the hole, the chest, what is inside it): list it in the shot's `"has"`.
  The first thing listed goes into the hands when the shot's `does` says they carry it, lift it, hold it up, dig / sweep with it
  (one thing in the hands at a time; `"hold": false` keeps it on the ground). `{ "thing": "sand hole", "at": "front", "hold": false }`
  puts a thing on the ground right in front of its person (several stand side by side). Digging throws up sand by itself.
- **Anything else**: a speech bubble, a phone chat, a TV screen, ducks raining, a glowing portal. Write one file `custom/<name>.js` in the project; any shot lists it in `"has"` by name (spaces = dashes). Two kinds:
  ```js
  // custom/raining-ducks.js: a 3D thing, placed and lit by the engine like any thing; it animates itself
  export default { kind: 'thing',
    build({ T }) { const g = new T.Group(); /* three.js meshes */ return g },
    update(g, { te }) { /* te = seconds since the shot showed it */ } }
  // custom/speech-bubble.js: drawn over the picture, next to the shot's first person (at = their head on screen, null off screen)
  export default { kind: 'screen', draw(ctx, { W, H, te, at, text }) { /* 2D canvas */ } }
  ```
  Timing: `te` = seconds since the thing first appeared, `shotTe` = seconds into the current shot. A thing stays once it has
  appeared; list it again on a later shot with new fields (`{ "thing": "fridge box rocket", "launch": true }`) and the component
  gets them from that shot on: trigger an event that way (on the shot of the word), never with fixed seconds. Any frame can be
  drawn alone (stills): draw something visible at `te = 0`, no fade-in from nothing.
  Moves: a move returns to rest after its last key (+0.3 s). To hold a pose, give `"dur"` longer than the last key; `"loop": true` repeats it.
  A third kind builds a whole outdoor place the engine doesn't have (Mars, under the sea, a candy land): `custom/mars.js` with
  `export default { kind: 'place', sky: ['#c8693a', '#f2b48a'], sun: ['#ffd9b0', 1.6], people: 0, build({ T, seed, rng, theme, box, mat }) { /* ground + scenery */ return group } }`,
  used as `"build": "world:mars"`. Keep the middle (about 25 studs round the origin) flat and clear: the actors stand there; put
  scenery around it. Mark the ground mesh `userData.terrain = true`. The engine adds the sky, sun, fog, colour moods and surface textures, and films it by its rules.
  Extra fields of a `"has"` entry go to the component: `"has": [{ "thing": "speech bubble", "text": "I'm on fire today!" }]`. A `screen` shows only in the shot that lists it; a `thing` stays at its place once it has appeared, like props. Keep the game look (bold outlines, solid colours, Lilita One for text). Two examples ship in `custom/` (speech-bubble, raining-ducks): copy one to start.

- **Your own main character** (a mascot, a brand): look at the person's reference pictures, write the look, save it once:
  `node character.mjs save <name> look.json [logo.png]`, then in story.json `{ "name": "max", "character": "<name>", "why": "..." }`.
  look.json fields (all optional, the rest comes from the preset): `preset`, `skin`, `body`, `scale`, `hair {style, color}`, `face`,
  `top {kind, color, text, ink}`, `pants {kind, color}`, `wear` (e.g. `["cap", ["shades", "#2f9df0"]]`), `logo {size, y}`.
  `node character.mjs save` lists the valid values when one is wrong. The saved look is the same in every video.

