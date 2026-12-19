# Camera, finish and the frame check

## Camera and finish
- Set `camera.fov`, `camera.near = 0.1`, `camera.far = 900`, call `camera.updateProjectionMatrix()`, then `camera.position.set(...)` and `camera.lookAt(...)`.
- Lenses: close-up 36–42, medium 44–50, wide 52–60.
- `renderShot(renderer, scene, camera, { dof })`: `dof` is the distance to the face for a soft background, or `null` for a sharp frame.
- `grade(ctx, W, H, { look, amount })` in `overlay`, before `captions`, gives the vivid game tone. `look` is a colour mood for the shot: `'none'`, `'night'` (blue-purple dark), `'danger'` (everything red on black: a monster, an alarm), `'memory'` (black and white: a flashback, "as it turns out"), `'grey'` (washed out), `'warm'` (golden hour), `'cold'` (winter blue). Set `state.tone` per shot in `update` (after `direct(...)`, which resets it); `amount` 0..1 fades it in. Use the `night` theme for a whole night story and the `night` look for one night scene.

## The frame check
`d.done()` checks every frame for body parts passing through each other, through another character or below the floor. Stills print problems as `CLIP:` lines, and `render.mjs video` refuses to finish while any frame has one. Two people side by side need their centres 4.4 studs apart or more; staggering them in depth helps.

