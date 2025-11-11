# BroCalendar — Landing Page

Static landing page for the BroCalendar startup.

## Structure
- `index.html` — SEO-friendly HTML (Ukrainian)
- `styles.css` — responsive, modern styling
- `script.js` — waitlist form and minor UX
- `logo.svg` — app logo
- `screenshot.svg` — social/device mock screenshot

## Local preview
Open `index.html` directly in your browser, or serve via a simple HTTP server:

```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## Deploy
- GitHub Pages: push to `main` and enable Pages on the repo root
- Vercel/Netlify: import the repo, set output as repo root, no build step

## Customization
- Update meta `og:image`/Twitter images to your hosted previews
- Replace `screenshot.svg` with real product screenshots
- Hook the waitlist form to your backend endpoint

## License
All rights reserved © BroCalendar.


