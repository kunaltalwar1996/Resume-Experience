# Kunal Talwar | Career Express

An interactive professional portfolio: a real-time 3D roller-coaster ride through four career stations, plus a conventional portfolio (overview, career, impact explorer, expertise, education, contact), a QA Automation Lab, and a Beyond Work section.

## Technology stack

- HTML, CSS and vanilla JavaScript (no framework, no build step)
- Three.js r128, loaded from cdnjs, for the 3D ride
- Inline SVG and CSS for the lab illustrations and animations

## Project structure

```
index.html              Main application (the original Career Express file, with one stylesheet link and one script tag added)
assets/css/lab.css      Styles for the QA Automation Lab, Beyond Work and the footer interaction
assets/js/lab.js        Module that injects those sections and their behaviour into the existing portfolio
vercel.json             Minimal static-site configuration
README.md               This file
```

The existing resume PDF remains embedded in `index.html`. Career data, contact details and the 3D scene are unchanged.

## What was added

- **QA Automation Lab**: a shopping simulator (eight stages mapped to a hiring journey), a read-only Selenium Python example for the same purchase, a GET/POST API playground, and a five-stage hiring task lifecycle.
- **Beyond Work**: a timeline of leadership and activities already listed under Education, certifications and leadership.
- **Footer**: the "Still Looking for Defects?" reveal.

Everything in the lab is a local, frontend-only simulation. There are no network requests, no backend and no storage.

## Local setup and development

No installation is needed. Because the page loads two local asset files, serve the folder over HTTP rather than opening the file directly:

```
cd kunal-portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000. Edit `assets/css/lab.css` and `assets/js/lab.js` for lab changes; the career data and the 3D ride live in the inline script in `index.html`.

## Production deployment preparation

- Keep the folder structure above so the relative asset paths (`assets/css/lab.css`, `assets/js/lab.js`) resolve.
- The 3D ride needs internet access to load Three.js from cdnjs. Without it, the page falls back to the conventional portfolio.

## Deploying to Vercel

1. Push this folder to a Git repository (or use the Vercel CLI from this folder).
2. In Vercel, choose **Add New > Project** and import the repository.
3. Framework Preset: **Other**. Leave the build command and output directory empty (the root is served as-is).
4. Deploy. `index.html` is served at `/`.

With the CLI: `npx vercel` for a preview, `npx vercel --prod` for production.
