# Story ideas and script (steps 2 and 3)

### 2. Story ideas (STOP)

**First ask which kind of story, unless they already said** (they named a kind, gave an idea or brought a script). Ask it in one message, as a numbered list they can answer with a number:

1. **Family comedy** (recommended: the most viral kind, "My sister can UNDO anything!")
2. **Town rule** ("In this town, every compliment makes you taller")
3. **Scary or mystery**
4. **School drama**
5. **Chant trend** ("My grandma won't stop hussing. Huss! Huss! Huss!": a move everyone does on the beat)
6. **My own idea or script**

Also ask the length in the same message (15, 30, 45 or 60 seconds; 45 is the default). **The look, in story.json `"look"`:** `"natural"` for town-rule, mystery, scary and school stories (the top "In this town" channels: photo sky and trees, soft real light, muted colour, one lowercase caption word low in the frame); leave it out for family comedy and chant (the bright game look). Every look keeps the same pacing. **Write their pick into story.json as `"kind"`:** `comedy` (1), `town` (2), `scary` (3), `school` (4), `chant` (5), `own` (6). The render's pace and places checks follow it. **Plan the places with the script:** the playbook moves around. A comedy or school story over 15 s needs at least 2 places (3 over 30 s), a chant story 3 (one per proof), a town story 2 different spots in town. Put each place far apart (rooms at `at: [300, 0, 0]`, `[400, 0, 0]`, … the town at 0) and cut on the change. Then: 1 → shape F in `docs/script.md`. 2 → `docs/town-story.md`. 3 and 4 → the matching shapes in `docs/script.md`. 5 → shape G in `docs/script.md` and "Chant sync" in `docs/api.md`. 6 → their words, section 0 of `docs/script.md`. The 10 ideas you show next are all of the kind they picked.

For a town-rule story ("In this town…", shape A), follow `docs/town-story.md` here for steps 2 and 3 (its finished scripts are in `docs/town-story-examples.md`). For everything else (shape F, family comedy, is the default) read `docs/script.md` here (section 0 decides whose story it is). **A script the person brought is voiced word for word**: only split it into lines, suggest at most 3 changes and make none without a yes. With nothing given, show 10 ideas as a table (the opening line, what you see, who it is about, the last line, which shape) across at least 3 of the seven shapes in `docs/script.md` (lead with shape F, family comedy), mark your top 3 with one line each on why, and ask which one. Offer "or tell me your own story". `docs/examples.md` has finished scripts; never reuse them.

### 3. Script (STOP)

Before writing, read `references/story-structure.md` (the beat sheet, the sentence rhythm and the turn, measured from real examples) and, for the title, `references/hooks-and-titles.md`. Use their proportions and rhythm for the length they want. Copy no story, line, name or joke from them.

Write it for the length they want (default 45 s; shape F: words = seconds × 5, other shapes × 4.3). For a short one (15–25 s) use the premise + two proofs + one encounter with a roast + the twist: 5–9 lines. Every script has a clear setup (line 1 is the premise), a chain of events that follows from it, and a concrete ending that closes the premise: the last line pays it off. Never end on an open question or a cut-off moment unless the person asked for a part 2 (then end on a card that says so). Show plain lines with the title and the word count, and ask: "Change anything, or shall I voice it?"

### Story rules (every script, before step 3 writes lines)

- **Hook in the first 2 seconds:** start on the absurd situation or the conflict. No slow intro, no "In this town..." unless it is the joke itself. The first line names the problem.
- **Short lines with rhythm:** one visual idea per line, mostly 5–9 words. Raise the stakes fast in the middle: each line must make the next one worse or stranger.
- **A concrete ending that pays off the premise:** the last line closes the premise from line 1 (a payoff, a reversal, a reaction on screen). If it is a joke, the last line is the punchline and the picture shows the reaction. Never a cut-off moment or an open question, unless the person asks for a part 2.
- **Constant visible action:** every line has something happening on screen (a move, a prop, a reaction). No filler lines that only explain.
- **Energy references:** the pace of short viral Roblox storytelling (quick dialogue, action every beat, no padding). Don't copy lines or names from any channel; take only the rhythm.
