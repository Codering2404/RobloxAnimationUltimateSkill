# What a scene can call

A scene file is `scenes/<scene>.js` in the video project. Every beat in `story.json` names it (`"style": "town", "scene": "<scene>"`). Import everything from `'../lib/blocky/index.js'`. Units are studs: a character is 5.2 tall, x is left-right, y is up, z is toward the camera, and characters face +z.

| File | Topics |
|---|---|
| `docs/api/scene-and-directing.md` | the scene skeleton, the directing helpers (`direct`, `d.shot`, `d.cut`, `d.walkTo`, `d.fall`, effects) |
| `docs/api/chant.md` | chant sync: a move everybody does on the beat |
| `docs/api/characters.md` | `Classic`, faces, hats and wearables, cast presets, poses, lip-sync |
| `docs/api/local-models.md` | the person's own `.glb` models (`models/custom/catalog.json`): scale, doors, driving |
| `docs/api/worlds.md` | `world()` kinds, the living street (`life()`), the shop street (`city()`), rooms (`indoor()`) |
| `docs/api/models-and-props.md` | Polyfork models, moving parts, props people hold, roofs and trees |
| `docs/api/kits-and-place-plan.md` | `kitPlace()` (rooms and yards from kits) and the `places` plan in story.json |
| `docs/api/camera-and-frame-check.md` | camera, lenses, grading, the frame check (`CLIP`) |
| `docs/api/story-json.md` | story.json fields, captions, story tricks |
| `docs/api/props.md` | props.js: things, not words (`d.prop`, `d.thing`) |

Read only the file for the topic you need.
