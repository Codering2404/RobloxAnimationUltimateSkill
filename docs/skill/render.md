# Render (step 7)

### 7. Render (STOP)

**BLOCKING: ask where to render first, before any `render.mjs video` (deliver the stills first):**
- **a) On your own computer (PowerShell on Windows, Terminal on Mac):** recommended if the computer has a dedicated graphics card. It's free and faster. Run the commands below from the `roblox-shorts` folder.
- **b) In Manus (cloud):** the same commands run in the Manus sandbox, from the project folder. It draws on CPU, so it can take much longer and use the account's credits. Tell them that before starting. The video file and the stills are then delivered as files from the sandbox; say where they are in the sandbox, not on their computer.
Whichever they pick, the commands are the same: `node render.mjs check`, then `node render.mjs video`.

`node render.mjs video`. It first checks every frame without drawing (seconds), refuses while any frame has a `CLIP` problem and prints `CLIP at <time> (beat N): …`: fix those and run it again. Then it prints `ESTIMATE: about N minutes from now to finish this video on this computer` and draws, printing the time left. **Tell the person that estimate before you wait.** Over 15 minutes, offer the choice in one message: 1. full quality (1080, as estimated); 2. **faster: `--res 720`** (the whole video at 720×1280, about a third faster, looks almost the same on a phone); 3. a quick look first with `--draft` (half the frames). `--res 540` is the fastest and visibly softer. Stop the running render, then run again with their choice. **If the render is stopped for any reason** (your command timed out, the session restarted, the computer slept), run the same command again: it carries on from the last finished 10 seconds, it never starts over. Never tell the person a render was lost. It ends with `The video is here: <full path>`: give the person that exact path and ask what to change. For a quick look first, `node render.mjs video --draft` draws half the frames. To change one part, edit only that line's block and render again. You can't see motion or hear sound: tell them to watch and listen once.

Optional live view: `node render.mjs preview` (start it in the background); the person opens the printed address and clicks to play with sound.
