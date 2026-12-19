# Things, not words (props.js)

## Things, not words (props.js)
Show the thing itself, never a card with words about it. `d.prop(name, { on: person, at })` puts a procedural prop on a
person (it pops in with a sparkle) and keeps it there each frame you call it; `d.thing(name, { on: person })` is the insert
shot: the camera goes close on the real thing with its owner in the picture, from a clear angle.
Props: gold star (chest), star, trophy, medal (chest), heart (over the head), money, clock (`time: '7:15'`, real hands),
phone (`screen` colour), trash bag, slipper, cake, pizza, crown (head), gift, bulb (an idea, head), bomb, book, ball,
zzz (asleep, head), question / exclaim (head). `at`: hand | chest | head | floor.
`d.insert('sign' | 'note', text)` only when the story itself says someone holds up a sign or a note: the holder is found
from the line ("Dad held up a sign") and the camera picks a clear angle; any other insert pops a card over the live shot.
