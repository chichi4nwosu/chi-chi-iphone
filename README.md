# Chi-Chi's iPhone

A responsive personal website designed to feel like an iPhone: lock screen, home screen, app icons, Photos, Maps, and interactive place/photo slideshows.

## Run locally
Open `index.html` in a browser. No build step or dependencies are required.

## Add your photos
Put your own photos in `assets/photos/` and use these exact filenames (or update the paths in `script.js`):

- `portrait-01.jpg` — a photo of you for the Photos grid
- `ut-austin-01.jpg` — UT Austin / Austin
- `brazil-01.jpg` and `brazil-02.jpg` — Brazil memories
- `friends-01.jpg` — friends / people
- `campus-01.jpg` — campus
- `travel-01.jpg` — another trip
- `engineering-01.jpg` — a project / engineering photo
- `life-01.jpg` — an everyday moment

The image slots show soft placeholders until you add the files. Use JPG, PNG, or WebP; if you use another extension, update the matching `src` in `script.js`.

## Customize places and slideshows
Edit `photoItems` and `places` near the top of `script.js`. Each place has a list of photo indexes, so tapping a place in Maps opens its own slideshow. Add more places or photos there as needed.

## Deploy with GitHub Pages
1. Upload the contents of this folder to your repository (not the ZIP itself).
2. In repository **Settings → Pages**, choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then Save.

The lock screen cycles through Hello, Ndewo, Bonjour, Olá, and Hola. Swipe up or tap the prompt to unlock.
