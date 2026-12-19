# Chant sync (a move everybody does on the beat)

## Chant sync (a move everybody does on the beat)
For shape G stories (`script.md`): a chant word in the script ("Huss! Huss!") drives one beat for the whole cast.
```js
import { loadChant, ball, dribble, beatPose } from '../lib/blocky/index.js'
// in create:
S.chant = await loadChant(/^huss/i)                 // reads voice/timing.json: every word that matches is a hit
S.balls = {}; for (const c of [S.gran, S.teacher]) { const b = ball(c.root.scale.x); scene.add(b); S.balls[c.name] = b }
// in update, before the shots:
for (const b of Object.values(S.balls)) b.visible = false
const ph = S.chant.phase(env.globalT)               // a whole number at every hit; keeps counting between chants
// for each person doing the move this frame, AFTER d.show(c, ...):
dribble(c, S.balls[c.name], ph)                     // between-the-legs dribble; the ball lands on each chant
beatPose(c, ph)                                     // or the dance: arm up, two fist pumps, a punch to the side
```
- Everyone given the same `ph` moves in the same phase, however many they are. That is the whole effect: never give
  two people different phases.
- Cut on the chant: `const n = d.cut('huss', 'huss', 'huss')` and a different `d.shot` per `n` (medium, low, wide).
- Crowds: build extras with `someone(seed, { name, scale })`, stand them in rows 5-6 studs apart on an open floor, and
  call `dribble` on each. 12-16 extras is plenty; more slows the render.
- Voice first: `loadChant` needs `voice/timing.json`, so run `voice.mjs make` before stills.
- Your own move: write a function of `ph` that calls `c.pose(...)` (whole numbers of `ph` are the hits).

