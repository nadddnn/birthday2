# A Little Journey Through Our Memories

An intimate, multi-stage birthday surprise website designed like a personal digital scrapbook, time capsule, and handwritten love letter.

## How to Open & Preview

Because the website is built with pure HTML, CSS, and vanilla JavaScript (with no build step required), you can:
- **Open directly:** Double-click `index.html` in your file explorer.
- **Host for free:** Upload this entire folder to Netlify Drop, GitHub Pages, or Vercel to share a private link with the birthday person.

## How to Personalize Everything (in 2 Minutes)

All text, chapters, photo paths, captions, the birthday letter, and the secret password live in a single file: **`config.js`**.

1. **Change the Secret Password**
   - Open `config.js` and edit `security.password` (default is `"ourlittlejourney"`).
   - Set `security.caseSensitive` to `true` if capitalization should matter.
   - The password is never displayed or hinted anywhere on the website.

2. **Add Your Own Photographs**
   - Place your photos inside the `photos/` folder (e.g., `photos/first-date.jpg`).
   - Update the `src`, `caption`, `date`, and `alt` fields inside `journey.chapters` and `journey.gallery.photos` in `config.js`.
   - You can also adjust each Polaroid's subtle tilt (`rotation`) and washi-tape color (`"blush"`, `"cream"`, `"kraft"`, or `"rose"`).

3. **Write Your Chapters & Birthday Letter**
   - Edit `journey.chapters` in `config.js` to customize titles, dates, stories, and handwritten margin notes (you can add or remove chapters freely).
   - Edit `letter` in `config.js` to set the recipient's name, your heartfelt birthday letter paragraphs, closing signature, and P.S. note.

4. **Background Music**
   - Your song is located at `audio/our-song.mp3` and starts automatically right after unlocking the password screen.
   - It gently **fades in** at the start, **fades out** smoothly near the end of the track, and loops seamlessly with a gentle fade-in again.
   - Adjust the volume, song title, or fade-in / fade-out durations under `music` in `config.js`.

## Project Files

- `index.html` — Semantic 5-stage structure, photo lightbox, and floating music control pill
- `styles.css` — Dreamy blush, cream, ivory, and muted brown scrapbook styling & 3D envelope animation
- `config.js` — All editable content, music settings, photos, chapters, letter, and secret password
- `app.js` — Interactive gate, smooth fade-in/fade-out looping audio engine, timeline scroll reveals, lightbox, envelope animation, and floating petal canvas
- `audio/` — Background song (`our-song.mp3`)
- `photos/` — Included dreamy film-style placeholder photos (replace with your own!)
