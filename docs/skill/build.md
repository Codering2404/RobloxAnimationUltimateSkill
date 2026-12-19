# Build and check (step 6)

### 6. Build and check (STOP)

**You write only `story.json`. The engine makes the video.** Never write or edit code in `scenes/`: `node plan-scene.mjs <name>` turns the story into a plan the engine plays (`scenes/<name>.js` is one line; anything added there is lost and breaks the look). The engine decides the places (built fresh and different for every video), where everyone stands, the camera for every shot (the playbook's framing and movement), the light, the acting and the reactions.

In `story.json`:
- `"cast"`: `[{ "name": "rosa", "preset": "lunch lady", "why": "the lunch lady who secretly runs the school" }, ...]`. Every person needs a `why` (who they are in the story). Pick presets that belong at the story's places: `node -e "import('./lib/blocky/roles.js').then(m => console.log(m.belongsAt('hospital')))"`.
- `"places"`: every place a `build`: `world:suburb|meadow|plaza|city|downtown|oldtown|market|forest|hills|beach|sports|park|campus|space`, `city:street` or `city:<building>` (outside it on the town street), `world:park:<kind>` for one kind of park (`playground`, `plaza` with a fountain, `pond` with ducks and a footbridge, `garden` with koi and a red bridge, `sports` with a skate park, `fair` with market tents; plain `world:park` picks one by the story's seed, so parks differ between videos), `building:<type>:<room>` (inside, e.g. `building:high school:cafeteria`, `building:diner:kitchen`), `room:living|classroom|diner|library|bedroom`. Add `"time": "night"` for a place at night. Several worlds in one story are fine.
- every line: its `place` and its `shots` (`on` = the spoken word it cuts on, `frame` = wide|medium|face|low|top|ots|two|insert, `who`, `does`).

**Write `does` in plain words the engine acts out** (the main person first, then `while` for what the others do):
- moving: `walks up to <name>`, `runs over to <name>`, `walks in`, `storms off`, `walks away`, `leaves`. Arriving in a new room of the same building walks them in through the door by itself.
- using things: `cooks at the stove`, `eats`, `sits`, `sleeps`, `plays games`, `watches TV`, `works at the desk`, `brushes teeth`, `showers`.
- gestures: `waves`, `points at <name>`, `cheers`, `laughs`, `claps`, `dances`, `shrugs`, `facepalms`, `nods`, `shakes his head`, `thinks`, `cries`, `stomps`, `flexes`, `bows`, `salutes`, `looks around`.
- to someone else (name them, put both in `who`): `pushes <name>`, `hits <name> with the <thing>` (also slaps, smacks, whacks), `gives <name> the <thing>`, `hugs <name>`, `high-fives <name>`. They step up to arm's length; the other one reacts by themselves: pushed or hit, they recoil and slide back (a hit makes its sound); given a thing, they take it and it is theirs from the next shot; hugged or high-fived, they do it back. The thing goes in the working hand, the one the camera sees.
- feelings set the face and the reactions: `shocked`, `scared`, `angry`, `furious`, `sad`, `smirks`, `proud`, `bored`, `sly`, `nervous`.
- magic: `appears`, `vanishes`, `poofs`, `turns into`. A thing: `"frame": "insert", "thing": "<prop>"`.

Everyone else in a shot reacts by themselves (a beat after the cut), people dealing with each other face each other, and a reaction shot gets whoever caused it in the picture. You don't write any of that.

Then `node plan-scene.mjs <name>`: it fits the cuts to the voice (about one a second) and lists anything it can't do (a room a building doesn't have, a name not in the cast). Fix those in `story.json` and run it again.

1. `node render.mjs check` lists the lines and their timing.
2. `node render.mjs stills <t1,t2,...>` with 3 times per line (near the start, middle and end, in seconds of the whole video). Read `stills/sheet.jpg` yourself and fix what's wrong before showing it:
   - every face readable, nothing cut off, nobody hidden behind a prop or a caption (the bottom third is for captions)
   - the thing each line talks about is in the picture, and every action it names is visible
   - a `CLIP` line means something passes through something: change the pose or move people at least 4.4 studs apart
   - nobody walks backward or on the spot, nobody stands inside a hedge, fence, wall or prop, no car touches a car or a person, nothing stands between the camera and the subject
   - **nobody is stuck:** compare stills a second apart; a falling, flying or walking character must be somewhere else in each one (look.md, "Falls, jumps, flights"). Sample 3–4 stills inside every action, not only one per line.
3. **The taste review:** look at the sheet against the plan and `docs/playbook.md` section 9. For every shot ask: is the planned action visible, is it the planned framing, does the place read, would it be funny with the sound off? Redo every shot that fails before showing anything.
4. Show the person the sheet and ask what to change. Change only what they name, then make stills for those lines again.

