# Local models first

## Local models first (models/custom/catalog.json, version 4.0)
The person's own `.glb` models are in the repo root, indexed by `models/custom/catalog.json`: `id`, `file` (relative to the repo root), `type` (`vehicle`, `environment`, `character`, `prop`), `height` (studs; 5.2 for a character), `scale`, `front` (`+z`), and `type_guessed` (true until the person confirms the type).
- **Use a local model first.** Search Polyfork or Shuriken only when no catalog entry fits the thing or the entry's type is wrong for it.
- **Scale to a real proportion.** Characters are 5.2 studs tall (1.75 m, so 1 stud ≈ 0.34 m). Scale a car so it is about 13 studs long (4.5 m), a door about 6 studs tall (2.1 m), a house by the same rule. Set the model's `scale` to `5.2 / height_raw` for a character, and check a still with a character next to every vehicle and building.
- **Bounding boxes in stills.** For a village or building `.glb`, check in a still that NPCs and characters do not pass through walls or doors: a doorway at least 2.6 studs wide and 6 studs high, and each NPC's lane stays clear of the walls (life() reads the solids it is given; give it the building's box, not the mesh's origin).
- **Driving (`d.drive`).** When the `.glb` has separate wheel meshes (names with wheel, tire, rim), spin them at the car's speed divided by the wheel radius. While the car accelerates, the body tilts back 1 degree; while it brakes, it tilts forward 1–2 degrees. A car with no separate wheels only tilts.
- **What is not built yet:** the wheel spin and tilt are a rule for `d.drive`; the engine applies them once it is changed and checked on stills.

