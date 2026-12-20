# Chi-Chi's iPhone

A personal website built to feel like picking up an iPhone: lock screen, home screen, and a set of working apps. Plain HTML, CSS and JavaScript. No build step.

## Run it
Open `index.html` in a browser. (Maps needs an internet connection to draw the globe; everything else works offline.)

## Where everything lives
| File | What it does |
|---|---|
| `js/data.js` | **All your content.** Photos, places, projects, music, books, files, notes, calendar events, contact links. |
| `js/core.js` | The "operating system": lock screen, home screen, app windows, navigation, gestures. |
| `js/apps-media.js` | Photos, Camera, Maps, Music. |
| `js/apps-life.js` | Projects, Safari, Books, Files, Notes, Calendar, Messages, Contacts, Settings. |
| `js/icons.js` | App icons and symbols (SVG). |
| `styles.css` | All styling. |

You should only ever need to edit `js/data.js`.

## 1. Add your photos
1. Put optimized JPG/WebP files in `assets/photos/` (about 1600px on the long edge, under ~400 KB each is plenty).
2. Add or edit an entry in `PHOTOS` in `js/data.js`:
   ```js
   { id: 'brazil-03', src: 'assets/photos/brazil-03.jpg', title: 'Sunset', place: 'Brazil',
     date: '2024-07-12', albums: ['Travel'] }
   ```
   `date` is optional (`''` if unknown); the Years/Months/Days views use it.
3. The same photos power the Photos app, the Camera viewfinder, Maps slideshows and Memories. Albums are created automatically from the `albums` lists.

## 2. Add a place to Maps
Add to `PLACES`:
```js
{ id: 'sao-paulo', name: 'São Paulo, Brazil', subtitle: 'Where I stayed', kind: 'travel',
  coords: [-23.55, -46.63], zoom: 11, date: '2024-07-01',
  description: 'A sentence or two.', photos: ['brazil-01', 'brazil-02'] }
```
`kind` is `school`, `home` or `travel` (changes the pin). `photos` are photo ids. Tapping the pin opens that place's photo slideshow. Tip: Brazil is currently centered on the whole country because the city isn't known. Change its `coords` and `zoom` to your city.

## 3. Add a project
Add to `PROJECTS` (set `kind` to `Engineering`, `Software` or `Research`). `github`, `demo` and `screenshots` are optional; buttons appear only when filled in. Icon `glyph` options: `chip`, `bolt`, `code`, `flask`, `wrench`, `globe`.

## 4. Fill in the rest
- **Contact buttons:** set `email` and `linkedin` in `CONFIG`. Anything left empty simply doesn't appear.
- **Music:** edit `TRACKS` / `PLAYLISTS`. Add `audio: 'assets/music/clip.mp3'` to a track to make it play real sound.
- **Books, Notes, Calendar, Files:** edit `BOOKS`, `NOTES`, `EVENTS`, `FOLDERS`. For a downloadable resume, put it in `assets/files/` and set its `url`.

## Album covers, previews & Spotify
- **Covers and 30-second previews are automatic.** The Spotify app looks each song up on Apple's free iTunes Search API, so real album art appears and the player plays a real 30-second preview. This needs internet and works from any site (including GitHub Pages).
- **Your own cover always wins:** save one as `assets/covers/<song id>.jpg` (see the ids in `js/data.js`).
- **Your profile:** `spotify` in `CONFIG` powers the profile button in the Spotify app, the Safari favorite, and your contact card.
- Full songs can't play on a public site (Spotify only streams full tracks to logged-in Premium users), so the player's **Open in Spotify** button is how visitors hear the whole thing.

## Album covers & Spotify links (manual)
- **Covers:** screenshot or crop a square album cover and save it as `assets/covers/<song id>.jpg`. The id is the first value in each `T('black', …)` line in `js/data.js` (for example `black.jpg`, `jamba.jpg`, `say-it-aint-so.jpg`). It shows up automatically in lists, the mini player and the big player.
- **Links:** every song has an **Open in Spotify** button in the player. By default it searches Spotify for that song. For an exact link, in Spotify choose Share → Copy Song Link, then add `url: 'https://open.spotify.com/track/…'` inside that song's `T(…)` options.

## 5. Placeholders
Nothing on the phone is placeholder content anymore. `showPlaceholders` is set to `false`; if you ever add a new item with `placeholder: true`, it stays hidden until you remove that line. Photos whose file is missing are hidden too.

## Deploy to GitHub Pages
1. Upload the **contents** of this folder to your repository (not the ZIP itself).
2. **Settings → Pages → Deploy from a branch → `main` / root → Save.**

## How it behaves
- **Desktop:** the phone is centered in a frame. **Phones/small screens:** it fills the screen.
- Swipe up (or click) to unlock. Swipe up from the bottom, or press `Esc`, to go home. Swipe in from the left edge to go back. Click the frame's side button to lock again.
- Swipe down on the home screen (or tap Search) for Spotlight.
- Settings has working Dark Mode, Wallpapers and Airplane Mode; choices are saved in the visitor's own browser.

## Notes
- Maps is a 3D globe built with MapLibre GL and free Esri satellite/street tiles (no API key). Tap a place and the globe flies to it. If WebGL or the internet isn't available, Maps falls back to a simple pin board.
- Inter (Google Fonts) stands in for Apple's SF Pro on non-Apple devices; Apple devices use the real thing.
- This is an homage to the iOS look, not affiliated with Apple.

- Photo filenames are forgiving: if `photo.JPG` is listed but you uploaded `photo.jpg` (or vice versa), the site finds it anyway.

## Resume
Save your resume as `assets/files/Resume.pdf` (exact name). It opens from Files → Resume. To update it later, replace that file and keep the same name.
