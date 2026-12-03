# Jajith P — portfolio website

A responsive, static portfolio built with HTML, CSS, and vanilla JavaScript. It has no build step. The WebGL background loads a pinned Three.js module (0.187.0) from jsDelivr, so the particle scene needs an internet connection; the site content remains usable if WebGL is unavailable. Google Fonts are optional and fall back to system fonts.

The hero uses a clean, outlined portrait with a subtle looping motion, animated light sweep, and gentle pointer tilt. A small violet/cyan sparkle trail follows mouse, pen, or touch movement and briefly bursts on press. Large text enters with a stagger, the focus label rotates among verified career interests, and lower sections reveal as you scroll. The navigation tracks your reading position. Motion automatically stops when the visitor has reduced-motion enabled.

The existing Experience section also includes a small hanging profile card built from the supplied portrait. Its glowing wall nail, ropes, attachment rings, and caption are separate web elements. Drag the card with a mouse or touch; keyboard users can focus it and use the arrow keys (hold Shift for a larger move) or Home to reset it. The card keeps the verified caption “BCA student · Class of 2027.”

The full-page background uses a real-time Three.js WebGL particle field in purple, cyan, lavender, and icy blue. Particle depth changes the mouse parallax; the camera eases closer as visitors scroll down and backs out when they scroll up. Particles drift and pulse, the renderer caps pixel density for mobile, and reduced-motion settings pause the scene.

## Files

- `index.html` — page content and search/social metadata
- `style.css` — layout, colors, and responsive styles
- `script.js` — mobile navigation and contact link personalization
- `gravity.js` — Three.js particle background, pointer parallax, and scroll camera
- `assets/favicon.svg` — small browser tab icon
- `assets/profile-photo.jpeg` — main portfolio portrait
- `assets/profile-card-photo.jpg` — portrait crop used inside the movable card
- `assets/github-profile.jpeg` — small GitHub avatar in the contact area
- `assets/certificates/` — the certificate PDFs linked from the carousel

## Personalize before sharing

1. Your email, GitHub, and LinkedIn links are already set in `script.js`. Update those three values if your contact details change.
2. The projects section features this website, your independent OXF Global redesign concept, and your Quantum League registration website. Update their details and links if those projects change.
3. Confirm the internship title, dates, company name, and task descriptions match your records. They are written only from the supplied details.
4. Add certificates only when you have the exact certificate name and issuer. The current page intentionally makes no certificate claims.
5. The supplied portfolio portrait stays in the hero; the second supplied photo appears beside the GitHub contact link and as a crop inside the hanging card. Keep all three image files in `assets/` when copying the project.
6. To add a certificate later, put its PDF in `assets/certificates/` and add one object to the `certificates` list in `script.js`, with `title`, `issuer`, `date`, and `file` fields. The carousel creates the card and includes it in the automatic scrolling.

The projects section includes your portfolio, independent OXF Global redesign concept, and AI-assisted Quantum League registration website linked with Excel. Contact links are active and use the details you supplied.

## Replace your current project files

Copy `index.html`, `style.css`, and `script.js` into your existing `jajith-portfolio` folder, replacing the files there. Copy the supplied `assets` folder too. You can also keep the `README.md` alongside them. If you prefer, replace the folder contents with these files while preserving any personal assets you still need.

## Preview in VS Code

Open `index.html` in a browser to preview the site. No server or installation is needed. For a quick edit-preview cycle, install the VS Code **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**. Live Server is optional.

## Publish with GitHub Pages

1. Create a GitHub repository for the portfolio and add these files at the repository root (so `index.html` is at the top level).
2. In the repository on GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose your main branch and the `/ (root)` folder, then save.
4. Wait for GitHub Pages to publish and open the site link shown on that Pages screen.

Before publishing, verify the project and contact details you intend to share publicly. Keep private contact information off the public site unless you intend to share it.
