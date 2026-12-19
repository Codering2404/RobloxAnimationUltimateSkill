# story.json and story tricks

## story.json
```json
{ "title": "In This Town, …", "format": "vertical", "fps": 60, "captions": false,
  "music": "audio/bg.mp3", "musicVolume": 0.12,
  "keys": ["balloon", "3", "pia"],
  "beats": [{ "line": "In this town, …", "style": "town", "scene": "<scene>" }] }
```
`"captions": false` turns off the engine's own captions, because the scene's overlay draws them in this look. A beat may also set `"pause"` (seconds of silence after it) and `"emotion"` (a Fish Audio voice tag). An optional `"voice": { "provider": "fish", "id": "…" }` fixes the voice for this video.

`"caption"` (optional) changes the caption style: `{ "words": 1 | 2 | 3, "keyColors": ["#ffd21f"], "keyCase": "lower" | "upper", "y": 0.66 }`. Several `keyColors` rotate from caption to caption. Three words only fit when the words are short: use 2 for long sentences. Examples: one word at a time `{ "words": 1 }`; coloured key word per line `{ "words": 3, "keyColors": ["#3fd04b", "#39a7ff", "#ff5fb0", "#ff4a3d", "#ffd21f"] }`; red caps key word `{ "words": 3, "keyColors": ["#ff4a3d"], "keyCase": "upper" }`.

## Story tricks
- **A label over a head:** `const tag = sign('DELETE', 2.2, 0.8, '#e0202a', '#fff'); tag.position.set(0, 1.5, 0); tag.rotation.y = Math.PI; c.parts.head.add(tag)`. It faces the way the character faces; for side shots add a second sign turned 180 degrees behind it.
- **One-colour world:** after `city(...)`, `const grey = (m) => { if (!m.color || m.isMeshBasicMaterial) return m; const c = m.clone(); c.map = null; c.color.set('#b9bcc2'); return c }; w.root.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(grey) : grey(o.material) })`. To "paint" one thing later, set that mesh's `material.color` (the sky keeps its own colour).
- **Creatures:** a `T.Group` of `box(...)` parts (body, head, four legs), eyes as small dark boxes or a `sign()` face. Swing legs with `Math.sin(globalT * 9)`. Scale the group for a giant version. Creatures are not in the frame check: check stills that they don't pass through people.
- **Riding, stilts, ziplines:** set `c.airborne = true`, set `c.root.position.y` to the height, and place the prop (two long thin boxes under the feet, a seat, a rope) at the same spot every frame.
- **Puffs, splats, dissolves:** make 10–20 small meshes once in `create`; in `update` place them from the time since the trigger word (`raw - d.at('word')`): grow and fade for smoke, fly up and shrink for a dissolve. Hide them outside that window.
- **A storyteller (he/she) video:** nobody calls `d.talk()` except on a quoted line.

