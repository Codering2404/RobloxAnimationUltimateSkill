# Plan the shots (step 5)

### 5. Plan the shots (no stop)

**This step is what makes the video good. Do it on paper before any scene code.** Read `docs/playbook.md` first (how the most-viewed shorts in this look are directed: what each kind of line gets as face, pose and framing; places; pace).

**The shot plan goes into story.json, on every beat:** a `"place"` (one of the `"places"` names) and `"shots"`: one shot per clause, about one a second, each with the spoken word it starts on, a framing, and what visibly happens:
```json
{ "line": "Grandma hit mute. Dad kept yelling.", "scene": "grandma", "place": "the garden",
  "shots": [ { "on": 0,         "frame": "medium", "who": ["grandma", "dad"], "face": { "grandma": "determined", "dad": "shout" }, "does": "Grandma aims the remote at Dad and presses it hard" },
             { "on": "yelling", "frame": "low",    "who": ["dad"], "face": "mad", "does": "Dad stomps at the camera, arms waving, mouth open, no sound" },
             { "on": "yelling", "frame": "insert", "who": "thing", "text": "MUTE", "does": "the red MUTE light blinking on the remote" } ] }
```
`frame` is `medium` (the default), `face` (close-up: only for shock, fear, defeat), `low` (anger, power, cool), `wide` (arriving somewhere, a crowd), `top` or `insert` (the thing alone: give it `"thing": "gold star"` and `"owner": "dad"`, a real prop from api.md "Things, not words"; `"text"` only for a sign or note the story says someone holds up), `ots` (over the listener's shoulder at the speaker, `who: [speaker, listener]`: the OG channel uses it in every conversation) or `two` (both side by side). `who` names the characters in the shot exactly as you name them in `Classic({ name })` (`"thing"` for an insert): the render checks they are really on screen, and refuses the video if a planned person never appears. `does` names an action you can see; "stands and talks" is never a shot. `face` is the expression (one for everyone named, or one per person): pick it from the line like playbook.md section 3, and change it from shot to shot as the feeling changes. The face pack has 49: neutral smile smirk frown sad angry determined oh talk scream shout scared freezing cry happy sleep grin cute wink love cool worried teeth dizzy epic laugh squint bored tongue stare star spiral fang shy xd shock sweat tear shine mad blank. Never the same smile on everyone. Plan a new place every 2–4 lines, places that look different, the first shot in each place wide, the punchline's longest hold with its proof.

A complete worked example: `scenes/example-comedy.plan.json` (every line of the baby-sister story planned). Run `node render.mjs check`: it prints a `PLAN:` line for everything the plan gets wrong (too few shots, idle shots, one place, all close-ups, no wide...). Fix the plan until there are none; the video is refused while any remain. Then tell the person the plan in 5–8 lines and build without waiting:
- **The cast:** each character's look in a few words (skin, top, trousers, hair, size). Every character gets one strong colour. Never the example's kids or outfits.
- **The places:** run `node render.mjs history` to see recent videos. Give every line a place the story asks for. Build each one, in this order:
  0. **A room of a real building** (`building:<type>:<room>`, the first choice for anything indoors): types house,
     apartment, school, high school, university, cinema, office, tower, hospital, police station, fire station, town hall, church, mall, store,
     cafe, diner, gym, museum, club, party hall, library, gallery. Rooms by name (living room, kitchen, hall, bedroom, kids
     room, bathroom, classroom, cafeteria, ward, operating room, waiting room, cell, nave, shop, food court...). Every room is
     furnished procedurally; consecutive lines in rooms of the same building make the person walk in through the door; a
     shot whose `does` says sleeps / eats / showers / on the toilet / cooks / plays games / watches TV / works at the desk /
     brushes teeth / at the fridge uses the real furniture for it.
     Outside those buildings: `city:street` (the street) or `city:<building type>` (outside its front door, e.g. `city:house`,
     `city:hospital`). They are all on one street with traffic and people; going from a room to its own front door (or back)
     is a real walk through the door.
  **Pick the outside from the story, never by habit.** The street (`city:...`) is for a story that happens on a town street
  among shops and the story's buildings. Anything else gets the place it is about: a home neighbourhood → `world:suburb`; a park,
  a square → `world:plaza`; a market street → `world:market`; downtown, offices, big city → `world:downtown`; an old town → `world:oldtown`;
  fields, a farm → `world:meadow` or the farm kit; the countryside, a hike, a view → `world:hills`; the woods, a cabin, a campfire → `world:forest`;
  the beach, the sea, a pier → `world:beach` (or the coast kit); a match, a race, PE, a game → `world:sports`; a park, a playground, a picnic → `world:park`; college, university → `world:campus`; space, the moon, astronauts → `world:space`; camping, a lake → the campground kit; a skatepark, a stadium, an airport, Christmas, the Wild West,
  Tokyo, New York... → that kit. Two stories in a row never get the same kind of outside. Be inventive: the place is half the
  joke (a rule that only works at the beach, a chase through a market).
  1. **A kit** (`kit:<kit-id>`): `node pf.mjs kits <words>` lists Polyfork's ~55 free themed kits (hospital, cafe, school, farm, campground, coast, airport, stadium, pirate cove, medieval village, little tokyo, new york city...). `node pf.mjs place <kit-id>` fetches it; `kitPlace({ kit, mode: 'room' | 'yard', seed })` builds it (api.md, "Places from kits").
  2. **A world** (`world:<kind>`): `suburb`, `meadow`, `plaza`, `city`, `downtown`, `oldtown`, `market`, `forest`, `hills`, `beach`, `sports`, `park`, `campus` or `space`, with the story's own houses and cars.
  3. **A single room** (`room:<kind>`): `living`, `bedroom`, `kitchen`, `classroom`, `hallway`, `cafeteria`, `bathroom`, `office`, `diner`, `library`.
  4. **By hand** (`hand`, with a `why`): only for what nothing else has.
  Write the plan into `story.json` `"places"` (api.md, "The place plan"). Pick a theme (`sunny`, `pastel`, `autumn`, `snow`, `night`) and a seed the history doesn't show.
- **What happens, line by line:** write each shot's `does` with the words the engine acts out (step 6): who moves where, what they use, what they do, how they feel. Something appearing or vanishing: `appears`, `vanishes`, `poofs`. A note, a sign, a clock, a phone the story mentions: an `insert` shot with its `thing`. Every line should have something happening; never add an event the story doesn't have.
- **Moods:** which shots go `night`, `danger`, `memory`, `warm` or `cold`.
- **Missing models:** if a line needs something with no `.glb` in the folder, stop and ask the person for the file (see SKILL.md, Hard rules). Never a stand-in.
- **The models:** every thing a line names (a sheep, a bus, a locker) is a real free model: from the place's kit, or `node pf.mjs search <words>` then `node pf.mjs get <id>...` (api.md, "Real models"). List them in the place's `"models"`.

**Your own look** (optional): `"look"` in story.json tunes the engine's light, shading and colour; 1 is the engine's own taste and every knob has a safe range (plan-scene refuses outside it):
```json
"look": { "time": "golden", "saturation": 1.2, "contrast": 1.05, "warmth": 0.5, "brightness": 1.0, "bloom": 1.4, "ambient": 1.0, "bounce": 1.2, "sun": 1.1, "blur": 1.0 }
```
`time` morning | noon | golden (the sun's angle and colour outdoors); `saturation` 0.6-1.5; `contrast` 0.85-1.35; `warmth` -1 (cool) to 1 (warm); `brightness` 0.8-1.2; `bloom` 0-2.5 (glow on lights and whites); `ambient` 0-2 (soft shadow in creases and under feet); `bounce` 0-2 (bounced light inside rooms); `sun` 0.5-1.6 (sun strength); `blur` 0-2.5 (background blur on close shots). Leave it out for the default look. The camera's framing, angles and speed are not knobs: they stay the engine's.

**For a series people comment on, write it as the engagement loop: read `docs/engagement-loop.md`** (premise in 2 seconds, claim then proof every second, a rival and the rule of three, the deadpan line, the family gag, a comment call that feeds the next part, the game overlays that ship in `custom/`).

**Every shot is one visible action from its line.** The most-viewed shorts never show someone standing and talking: about every second there is a cut, and the new shot shows the line's own verb (she knocks, he holds up a sign, dad lifts the house, the husband peeks out the window) while the other person reacts. Write each `does` with the verb the engine acts out: walks to / runs to / storms off / leaves, knocks, yells, argues, carries, holds up, lifts, peeks / looks out, jumps, recoils / steps back, points, laughs, cries, cheers, shrugs, facepalms, stomps, claps, waves, dances, faints, trips, hides, sits / eats / cooks / sleeps / works (with the room's furniture). Never "stands", "talks", "nods at the camera". A gesture the engine lacks: add it in `"moves"` (Extras).

**Sound and lip-sync are automatic.** The narrator's mouth follows the voice whenever they are on screen (the cast member named `me`, or set `"narrator": "<name>"` in story.json); a quoted line moves the quoted person's mouth. Every story moment gets its sound from the shot's `does` (boom/crash/slam/falls/faints → a hit, appears/vanishes → a pop, a shocked close-up → an accent). To ask for a sound yourself, put `"sfx": "hit"` on a shot (whoosh, whoosh2, swoosh, click, tick, pop, ting, camera, snap, break, hit, drop).
