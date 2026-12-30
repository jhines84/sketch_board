# Sketch Board

A free web app that teaches drawing with real objects, starting with a crayon sun for a 4 year old and ending with a finished portrait. 46 lessons in 9 phases. No accounts, no tracking, works offline.

## Put it on GitHub Pages

1. Create a new public repository, for example `sketch_board`.
2. Choose **Add file > Upload files** and upload everything in this folder. `index.html` must sit at the top level, not inside another folder.
3. Go to **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the app is live at `https://jhines84.github.io/sketch_board/`.
5. On a phone or tablet, open that link and choose **Add to Home Screen**.

## How it grows with the artist

- Each artist picks a starting place: new to drawing (phase 1), likes to draw (phase 2) or ready for real things (phase 4). Nothing is locked.
- Every drawing earns 1 to 3 stars, based on how well the lines, shapes and shading match the lesson.
- Help fades on its own: blue lines to trace, then dots to connect, then no guide. A hard day brings some help back.
- Stars raise the artist's rank, and Pip the pencil gets something new to wear.
- Home shows a short daily plan: a one-minute skill game, something new, and an older drawing to redo.
- **Skill games:** steady hand, lines and angles, shapes and sizes, light and dark, and drawing from memory. Each has 10 levels, and the difficulty adjusts to the artist during the game.
- **Smart review:** finished drawings come back after 2 days, a week and a month, with less help each time.
- **Checkpoints:** every four weeks the artist draws the same three things (a cup, their hand, a person) with no help and no score, and sees them side by side.
- The Progress tab shows skill levels, checkpoints, first try next to latest try, and an award for each finished phase.

## Music

The note button picks piano, music box, rain or off, and sets the volume. The app makes the music live in the browser, so there are no sound files or licenses, and it works offline. It starts on the first tap because browsers do not allow sound before that.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app: lessons, drawing engine, styles and fonts |
| `thumbs/` | Ready-made lesson pictures, so the home page loads fast |
| `sw.js` | Lets the app open without internet |
| `manifest.webmanifest` | Name and icon for the home screen |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | Icons |

## Where drawings are kept

Progress and drawings stay in the browser on each device. Nothing is uploaded. Clearing browser data deletes them, and Safari can clear data for sites that have not been opened in a while. Adding the app to the home screen helps, and **Save or share** on a drawing keeps a permanent copy.

## Add or change a lesson

Lessons are plain data inside `index.html`. Search for `lesson({ id: 'sun'` to see a short one for young kids (`kid: true` gives thick lines and crayons) or `lesson({ id: 'apple'` for a pencil one. Each step has a title (`t`), an instruction (`say`) and drawing operations (`d`) on a 1000 x 1000 sheet:

- `C(...)` light construction lines
- `O(width, ...)` outlines
- `S(shape, tone)` shading
- `ln(x1,y1,x2,y2)` straight line, `cv([x,y,x,y,...])` smooth curve, `el(cx,cy,rx,ry)` ellipse

`clean: true` on a step fades the construction lines, the way you would erase them.

A new lesson works without a picture in `thumbs/` (the app draws it live), but a 420 px `thumbs/LESSON-ID.webp` loads faster. If you change a picture, raise the version number in `sw.js`.

## Credits

Fonts: Familjen Grotesk and Shantell Sans, both under the SIL Open Font License 1.1.
