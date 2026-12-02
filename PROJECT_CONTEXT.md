# Project context

## Owner and purpose

Eka is an Electrical Engineering student at Telkom University, interested in embedded systems, IoT, FPGA, AI, computer vision, control systems, electronics, software development, Linux, and system engineering. The site also documents research, learning, career development, and engineering experiments. This site is an existing portfolio, not a greenfield project.

## Current technical direction

- Static site using HTML, CSS, and vanilla JavaScript.
- `index.html` lists portfolio sections; `detail.html` presents project details.
- Google Sheets published as CSV is intended to remain the editable content source. The published Skills header names the first column Kategori, and it is used as the display group.
- Six sheets/categories: Projects, Education, Skills, Experience, Achievements, Courses and Certifications.
- Font Awesome is loaded from CDN.
- Preserve the original fixed lower-left social sidebar: GitHub, LinkedIn and email icons above a vertical line. Match light/dark themes, reserve room on mobile, and leave unverified destinations inactive.
- Project detail gallery preference: vertically stacked large, uncropped images in a bounded circular carousel, four visible on desktop and up to three on mobile, with themed directional controls, accessible autoplay and reduced-motion support.
- Desired visual direction: professional, modern, restrained engineering aesthetic; black/blue/green palette; readable, responsive, light and dark modes.

## Project ideas (not verified publication content)

CNN_FPGA-26; 2-DOF solar tracker; Smart Plant IoT (described as a final project in development); ESP32-S3 CAM with remote YOLO inference; Cursed Signal game; Linux server and virtualization exploration. Verify status, details, and results with Eka before publishing claims.

## Constraints

Do not replace the framework, remove working features, change spreadsheet URLs or columns, fabricate portfolio facts, expose unnecessary personal information, or force-push. Keep dependencies minimal and make staged changes.

## Publication and verification

The public baseline runs on GitHub Pages. Eka's domain forwards to it. V3 keeps the same published CSV links and recognizes the live Experience headers while preserving the earlier positional fallback. Release notes and testing limitations are tracked in ROADMAP.md.
