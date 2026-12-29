# Riya Patel — A Day in My World

A personalized six-section portfolio built around a sunset-scroll narrative. As visitors scroll, the sun descends, the sky shifts from daylight to dusk and night, and stars and a moon appear.

## Run locally on Windows
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Double-click `start.bat` or run `py -m http.server 8000`.
4. Visit http://localhost:8000.

## Included
- Six chapters: Home, About, Projects, Experience, Skills, Contact.
- Your three supplied photographs, included locally in `assets/`.
- Scroll-linked sun position, sky color transitions, stars and moon.
- Responsive navigation, project detail modals, progress indicator and reveal animations.
- Reduced-motion support.

## Personal details to add before publishing
Open `index.html`:
- Replace `YOUR_EMAIL@example.com` with your preferred public email in the contact links.
- Replace the LinkedIn placeholder (`href="#"`, `data-edit="linkedin"`) with your LinkedIn URL.
- Add your resume PDF URL to the `resumeLink` anchor.
- Confirm the repository URLs for TraceForge, SENTINELX and SafeRoute AI. Where an exact URL was not confirmed, the project currently links to your GitHub profile rather than guessing.

## Notes
The three uploaded photos are copied into `assets/`; the website does not depend on the original upload locations. Google Fonts are loaded online; the site falls back to system fonts if unavailable. No external 3D library is required in this version: the sunset environment is implemented with CSS and scroll-linked JavaScript for a lightweight, responsive experience.
