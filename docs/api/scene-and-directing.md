# Scene files and the directing helpers

# What a scene can call

A scene file is `scenes/<scene>.js` in the video project. Every beat in `story.json` names it (`"style": "town", "scene": "<scene>"`). Import everything from `'../lib/blocky/index.js'`. Units are studs: a character is 5.2 tall, x is left-right, y is up, z is toward the camera, and characters face +z.

```js
export default {
  async create({ THREE, scene }) { setThree(THREE); /* build the world and the cast once */ return state },
  update({ camera, state, globalT, index, raw, dur, words }) { /* place everything for this moment */ },
  render({ renderer, scene, camera, state }) { renderer.toneMapping = T.NoToneMapping; renderShot(renderer, scene, camera, { dof: state.dof }) },
  overlay({ ctx, W, H, raw, words, story, state }) { /* captions and big numbers */ },
}
```

`update` gets: `index` (which line), `raw` (seconds into the line), `dur` (the line's length), `globalT` (seconds into the video), `words` (the line's words: `{ word, start, end }`, seconds from the start of the line). Everything must depend only on these, never on what the last frame did, so any frame can be drawn alone. (`voice/timing.json` has the same words with times from the start of the video; use it to pick still times.)



## A scene in a few lines
```js
import { setThree, T, D, cl, Classic, someone, world, indoor, grade, loadMouth, renderShot, loadFonts, mat, box, sign, texturize, direct, captions } from '../lib/blocky/index.js'
export default {
  async create({ THREE, scene }) {
    setThree(THREE); await loadFonts()                            // fonts and the surface textures
    const w = world({ kind: 'suburb', theme: 'autumn', seed: 47 }); scene.add(w.root); scene.fog = w.fog
    const kid = Classic({ name: 'kid', top: { kind: 'hoodie', color: '#e2574c' }, pants: { kind: 'jeans' }, hair: { style: 'messy', color: '#231d1c' } })
    scene.add(kid.root)
    return { kid, all: [kid], mood: w.mood, mouth: await loadMouth() }
  },
  update(env) {
    const { state: S, index: k } = env, d = direct(env, S.all)   // hides and resets everyone, returns the helpers
    if (k === 0) {
      const n = d.cut('town')                                     // sub-shot 0 until "town", then 1
      d.show(S.kid, 0, 0, 0, 0, n ? 'smile' : 'neutral'); d.talk(S.kid); d.pop(S.kid)
      if (n === 0) d.cam([2, 3, 14], [0, 4, 0], 52); else d.closeUp(S.kid, { side: 20 })
    }
    S.mood('day', [0, 0, 0]); d.done()                           // the light, then the frame check
  },
  render({ renderer, scene, camera, state }) { renderer.toneMapping = T.NoToneMapping; renderShot(renderer, scene, camera, { dof: state.dof }) },
  overlay(env) { grade(env.ctx, env.W, env.H, { look: env.state.tone ?? 'none' }); captions(env) },   // the colour finish first, then the captions
}
```

## The directing helpers
**Reserved names on the scene's state:** `direct()` resets these every frame, so never store your own things under them: `big`, `dof`, `look`, `tone`, `insert`, `shakes`, `alive`, `framing`, `issues`, `allowEmpty`, `prevCam`, `camLog`, `movedLog`, `fallCache`, `bigLines`. Use your own names (`S.sheep`, `S.loaf`).
- `d.sit(c, x, seatY, z, turn, face)`: someone sitting on a seat whose top is at `seatY` (sofa ~2.5, chair ~2.3, bench ~1.8).
- **Acting is automatic.** Each shot, everyone on screen takes one big pose picked from their face (shock: arms flung up; happy: arms up; angry: a jabbing finger; sad: hands to the face; worried: hands on the head; smug: hand on hip), snapped in 0.2 s and held; listeners turn to whoever talks. So give every person the right face per shot and they act by themselves. Anything you pose yourself with `c.pose` wins. `d.still(c)` holds one person exactly as posed (a statue, a faint).
- **Faces the camera:** whoever talks and whoever a `d.shot` aims at is turned at least three-quarters toward the camera. `d.away(c)` lets one person keep their back to it on purpose (walking away, hiding).
- **Never dark by accident:** a scene with no daylight or room light gets a bright default light. Use `world(...)` / `indoor(...)` and `mood()` for your own light.
- **Automatic cuts (playbook pacing):** a line you don't cut with `d.cut(...)` is cut by the engine about once a second on a spoken word, each part with a different framing (`d.shot`) or a closer / other-side angle (`d.cam`). Cutting it yourself with `d.cut` is still best (you choose the words and shots). `d.hold()` keeps one line as a single long shot on purpose.
- **The camera drifts by itself** in every `d.cam` / `d.shot` (a slow push-in with a slight arc). `d.noDrift()` keeps one shot perfectly still.
- `CAM MOVED:` lines after `stills` mean the camera was moved to a clear view because something stood in the way; check that still (use `d.camFree` to keep a deliberate spot).
`const d = direct(env, cast)` at the top of `update`. `cast` is every character the scene made. It hides them all, resets their poses (everyone breathes and looks around by default) and gives you:
- **`d.shot(kind, c, { side, at, with })` frames people for you, use it for most shots:** `'face'` close-up, `'medium'` waist up, `'wide'` whole body and the place, `'low'` hero angle from below, `'top'` looking down, `'ots'` over c's shoulder `{ at: other }`, `'two'` both in frame `{ with: other }`. `side` = degrees around them. Heads never get cut and the face sits in the upper half, clear of the captions. Use `d.cam` only for shots the presets can't make (a car arriving, a roof, a crowd from above).
- **The framing check:** the video refuses a shot where the person talking has their face out of frame, or where nobody is in the shot at all. For a shot of a thing (a frog, a sign, someone's shoes while they talk off-screen) call `d.allowEmpty()` in that shot.
- **Big numbers (`d.big`)** are for a counted number the line says, and never on two lines in a row (the check refuses both). Most lines have none.
- `d.show(c, x, y, z, turn, face)`: show a character. `turn` in degrees, 0 faces the camera side (+z).
- `d.cam(position, lookAt, lens, focus)`: place the camera. `focus` is the distance to the subject for a soft background, or leave it out for a sharp frame.
- `d.closeUp(c, { side, tight, low, lens })`: a close-up that keeps the face in the upper half, clear of the captions, with a soft background. `side` = degrees around them, `tight` 0.8 = closer and 1.4 = a medium shot, `low` = a negative number for a low angle. Use it for every close-up. When something sits above the head (a balloon, a lamp, a hat), use `tight: 1.5` or place the camera with `d.cam` so it fits.
- `d.cut('word', 'word', ...)`: which sub-shot of this line we are in (0, 1, 2…), switching just before each word is said. A word that appears twice: `['the', 2]` is its second use (counting starts at 1). Words are matched without punctuation, so "I'm" is `'im'`. Afterwards `d.u` is the seconds since that sub-shot began.
- `d.at('word')`: when a word is said in this line (seconds), for timing an action inside a shot.
- `d.walk(c, x, y, z, turn, face, speed)`: someone walking (speed 2.4) or running (5): shown at x, y, z when the sub-shot starts and moved the way they face, legs in step. **Never `c.walk()` alone**: the legs move but the body stays put, and the video refuses that (`walks on the spot`). Set `c.treadmill = true` only when they really walk in place (a treadmill).
- `d.walkTo(c, [x0, z0], [x1, z1], face, speed, y, delay)`: walk from one spot to another **around** walls, props, cars and houses (the engine finds the route, turns at corners, legs in step, stops on arrival). Use it whenever anything stands between the two spots; `d.walk` only goes straight.
- `d.fall(c, { x, y0, z, at, g, vx, vz, faces })`: a real fall with gravity, landing on whatever is really below (a roof, a car, a loaf) with a squash and bounces; arms up in the air like the game. `at` is a word, seconds into the line, or `{ global: seconds }` for a fall that spans lines (call it in every line it covers). `g` 60 = a quick fall, 25 = slow motion.
- `d.jump(c, [x, y, z], [x, null, z], at, { height, dur })`: a jump that arcs up and lands on whatever is at the target (`null` = find it: a car roof, a wall top). `dur` = land exactly that many seconds later (to hit a word).
- **One-shot effects on a word** (call them every frame of the shot, like everything else):
  - `d.burst(kind, at, [x, y, z], { n, size, color, spread, floor })`: `'sparkle'` (white 4-point stars: magic, something appearing), `'puff'` (dust or smoke: something vanishing, a landing), `'debris'` (blocks flying and landing: a crash), `'notes'` (music notes rising: humming, happy), `'feathers'` (drifting down: a bird), `'confetti'`.
  - `d.appear(obj, at, { size, pos })`: something drawn, wished or magic pops in from nothing with sparkles and a white glow. `d.vanish(obj, at, { size })`: it shrinks away in a puff.
  - `d.shake(at, strength)`: a quick camera shake on an impact (0.3 small, 0.8 big).
  - `d.knock(obj, at, { dir: [dx, dz], mode: 'tip' | 'fly', dist, height })`: a bin, cone, box or chair tips over, or flies with spin and lands.
  - `d.drive(car, [[x, z], ...], at, { speed, accel })`: a car drives a route (keep to the lanes), speeds up, turns smoothly at the corners and brakes to a stop at the end; wheels spin on models that have them.
- **Drawing on paper:** `const book = sketchbook({ w, h })` in `create()` (a spiral sketchbook with a pencil; put it on a desk), then `drawOn(book, strokes, k)` each frame with k going 0 to 1: the line draws itself under the pencil. Strokes are `[[x, y], ...]` lists in page units (0..1); `DOODLES.bird | flower | heart | star | sun | house` are ready-made. Film it top-down and close (the reference shot), then `d.appear` the real thing.
- **Insert cards:** `d.insert('clock', '11:59')` (big red digits on black), `'phone'` (a dark timer pill, "23:59:58"), `'note'` (paper with serif text, lines split by `\n`), (the sign card is retired: the skill no longer uses it; a sign is a prop someone holds). Use one for a shot of its own, cut on a word, then cut back to the world.
- **People never overlap:** bodies that overlap step aside a little each frame (crowd push-apart), so extras and cast don't stand inside each other.
- **The camera is never behind a wall:** if a wall or prop sits between `d.cam` and the subject, the engine swings the camera round (or a little higher) to a clear view. `d.camFree(...)` keeps it exactly where you put it (a deliberate shot through something).
- **People placed inside a prop are moved out:** `d.done()` nudges anyone standing inside a wall, hedge or prop to the nearest clear spot and logs a `MOVED:` line. Read those lines after `stills` and fix the placement in your scene (the nudge is a safety net, not a plan).
- `d.pop(c)` (a squash and stretch as the sub-shot starts), `d.hop(c)` (bouncing; marks them airborne), `d.gest(c)` (hands and head move while talking), `d.laugh(c)`, `d.talk(c)` (this character speaks the line; the mouth follows the voice).
- `d.sfx(name, at, { gain, pitch })`: a sound for a story moment the helpers can't see; `at` is a word of the line or seconds into it. Rules and the sound list are in look.md, Sound.
- `d.big(60)`: a big number at the top of the frame for this moment. It covers the top 30 %, so frame the subject below it.
- `d.done()`: call last. Runs the frame check on everyone visible and standing on the floor at height 0. If people stand on a raised floor (a roof, a stage), call `d.done(thatHeight)` in that shot instead of marking them airborne.

`captions(env)` in `overlay` draws the captions in this look, the big number and the frame-check banner.

Also from the index: `T` is three.js (use it anywhere, for example `new T.PointLight(...)`), `D(degrees)` turns degrees into radians, `cl(v)` clamps a number to 0..1.

For props: `box(parent, w, h, d, color, x, y, z)` makes a block; `sign(text, w, h, background, textColour)` makes a flat sign whose text always fits (split lines with `\n`). `mat(color)` is a plain material.

