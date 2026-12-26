# Image to ASCII

I kept seeing people in TouchDesigner convert live feeds into ASCII art and wanted to build a lightweight browser version using p5.js. This repo is the first step: turning static images into ASCII characters right on the canvas. Live webcam feed is next.

## Files

- `index.html` — loads p5.js v2.4.0 (CDN), `style.css`, and `sketch.js`
- `sketch.js` — image-to-ASCII conversion logic
- `style.css` — page and canvas styling
- `imresizer-resize-Cat_November_2010-1a.jpg` — sample cat image
- `p5.js` — local copy of p5.js v2.4.0

## Run locally

1. Clone or download this repo and open the folder in VS Code (or any editor).
2. Serve it locally so the browser does not block `loadImage()` over `file://`:
   - **VS Code:** Right-click `index.html` → **Open with Live Server**.
   - **Terminal:** Run `python3 -m http.server` or `npx serve` in the folder, then open the localhost URL printed in the terminal.

## ASCII-fy your own image

1. Drop your image (`.jpg` or `.png`) into the project folder.
2. In `sketch.js`, swap `imresizer-resize-Cat_November_2010-1a.jpg` inside `loadImage(...)` with your filename.
3. Adjust the `img.resize(...)` width, the character density string, or background/fill colours to tune detail and contrast.
4. Save and refresh.
