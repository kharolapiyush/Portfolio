# Piyush Kharola — Portfolio

Personal portfolio of **Piyush Kharola**, B.Tech Computer Science & Engineering student at Graphic Era Hill University (class of 2028) and iOS trainee in the Apple × Infosys iOS Student Developer Program.

Live at **[piyushkharola.xyz](https://piyushkharola.xyz/)** (GitHub Pages, custom domain via `CNAME`).

## What's on the page

1. **3D laptop intro.** The laptop is built in code with Three.js: the body, keyboard (instanced keys), trackpad, hinge, speaker grilles and display. No downloaded model is used.
   - The lid opens when the page loads.
   - Scrolling turns the laptop toward the viewer and then moves the camera into the screen.
   - Moving the pointer tilts the laptop. Dragging sideways spins it.
   - The display is a live canvas texture. It starts as a lock screen (real clock, profile photo, "Unlock portfolio"), then switches to a small IDE whose file list you can click on the 3D screen.
   - The on-screen IDE stays in sync with the section you are reading in the workspace below.
2. **Xcode-style workspace.** Each section is a "file" in a sidebar explorer, with read ticks, a compile-status bar ("n of 7 files read"), light and dark themes, and a build report.
   - `PiyushKharola.swift`: About, with a Run button that "builds" a phone preview
   - `Projects.xcodeproj`: project selector, illustrative preview and inspector
   - `History.git`: Experience
   - `Education.plist`: Education
   - `Package.swift`: Skills
   - `Achievements.json`: Certifications and achievements
   - `Contact.swift`: Contact, with a mail compose form that opens your own mail app
3. **Case studies.** There is one page for each project: `timetable-generator.html`, `topicwise-quiz.html`, `nfc-attendance.html` and `cli-ecommerce.html`.

All content comes from the resume and the earlier version of this site. The project previews are illustrations drawn for the portfolio and are labelled as such. They are not screenshots.

## Tech

- Plain HTML, CSS and JavaScript (ES modules). There is no build step and no framework.
- [Three.js](https://threejs.org/) r171, vendored in `vendor/three/` (MIT licence included), loaded through an import map.
- Geist and Geist Mono fonts from Google Fonts.

```
index.html                 main page (intro + workspace)
*.html                     case-study pages
css/site.css               design system, workspace, responsive rules
css/case.css               case-study layout
js/app.js                  theme, intro scroll, file tracking, Run button, projects, contact
js/laptop.js               Three.js scene: procedural laptop, camera choreography, raycast input
js/screen.js               2D canvas UI drawn onto the laptop display (and used as the fallback)
js/content.js              shared file/code content + tiny Swift syntax highlighter
js/projects.js             project data + illustrative previews
js/case.js                 case-study page script
assets/                    optimised photos and resume PDF
vendor/three/              three.module.min.js, three.core.min.js, RoomEnvironment.js
```

## Run locally

ES modules need to be served over HTTP; opening `index.html` directly from disk will not load them. From the repository root, run any static server:

```powershell
npx serve .
```

or

```powershell
python -m http.server 8000
```

Then open the printed URL (for example `http://localhost:8000`).

## Resilience and accessibility

- **No WebGL:** the page shows the same lock screen inside a CSS laptop frame. Add `?no3d` to the URL to test this.
- **Reduced motion** (`prefers-reduced-motion`): the lid opening, the scroll camera move and the decorative animations are switched off, and the workspace follows immediately.
- **Performance:** the renderer only draws while the intro is on screen and something is changing. Pixel ratio is capped at 1.5 on small screens and 2 elsewhere. There are no shadow maps; a baked contact shadow is used instead.
- **Accessibility:**
  - semantic sections and headings
  - a skip link
  - keyboard-navigable project tabs
  - `aria-current` on the active file
  - a Person JSON-LD block and Open Graph metadata

## Licence

MIT. See `LICENSE`.
