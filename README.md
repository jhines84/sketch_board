# Sketch Board

A free web app that teaches drawing with real objects, from a first straight line to a finished portrait. 31 lessons in 6 phases. No accounts, no tracking, works offline.

## Put it on GitHub Pages

1. Create a new public repository, for example `sketch_board`.
2. Choose **Add file > Upload files** and upload everything in this folder. `index.html` must sit at the top level, not inside another folder.
3. Go to **Settings > Pages**. Under **Branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the app is live at `https://jhines84.github.io/sketch_board/`.
5. On a phone or tablet, open that link and choose **Add to Home Screen**.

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

Lessons are plain data inside `index.html`. Search for `lesson({ id: 'apple'` to see a short one. Each step has a title (`t`), an instruction (`say`) and drawing operations (`d`) on a 1000 x 1000 sheet:

- `C(...)` light construction lines
- `O(width, ...)` outlines
- `S(shape, tone)` shading
- `ln(x1,y1,x2,y2)` straight line, `cv([x,y,x,y,...])` smooth curve, `el(cx,cy,rx,ry)` ellipse

`clean: true` on a step fades the construction lines, the way you would erase them.

A new lesson works without a picture in `thumbs/` (the app draws it live), but a 420 px `thumbs/LESSON-ID.webp` loads faster. If you change a picture, raise the version number in `sw.js`.

## Credits

Fonts: Familjen Grotesk and Shantell Sans, both under the SIL Open Font License 1.1.
