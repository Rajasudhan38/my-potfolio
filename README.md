# T. Rajasudhan — Personal Portfolio Website

A modern, responsive personal portfolio website built for **T. Rajasudhan**, First-Year B.E. Mechanical Engineering Student at **KPR Institute of Engineering and Technology, Coimbatore (2026–2030)**.

## Features
- **Hero Section**: Introduces T. Rajasudhan with `"Hello, I'm Rajasudhan"`, `"Mechanical Engineering Student | Future Engineer"`, subtle drafting-grid animations, a swappable **profile photo placeholder**, and a **Contact Me** button.
- **About Me**: Highlights engineering design, sustainable technologies, problem-solving, and innovation with a quick profile summary card.
- **Education Timeline**: B.E. Mechanical Engineering (KPRIET, 2026–2030), Class XII (CBSE, 66%, 2026), and Class X (State Board, 60%, 2024).
- **Technical Skills (Editable Placeholders)**: Filter by category, edit proficiency levels, mark/unmark items as placeholders, add new skills, or delete items directly in the UI.
- **Projects & Expos**: Showcases **Project Expo 2026 – KPRIET** alongside expandable placeholder cards, **View Project** detail modals, cover image presets, custom image upload, and **+ Add Project**.
- **Sports & Activities**: Inter-School Cricket Tournament (Participant) and Cricket (Recreational Player).
- **Contact Section**: Click-to-copy email and phone cards, LinkedIn link, and a validated contact form that prepares a pre-filled email.
- **Light / Dark Theme**: Toggle between light drafting-vellum mode and dark precision-CAD mode.

## How to Open
Simply double-click `index.html` to open it in Chrome, Edge, or any modern browser — no build step or installation required.

## How to Customize Permanently
1. **Profile Photo**:
   - Quick preview: Click **Upload Photo** inside the hero portrait frame (saves in your browser).
   - Permanent: Place your photo at `assets/images/profile.jpg` and set `photoUrl: "assets/images/profile.jpg"` in `assets/js/data.js`.
2. **Skills & Projects**:
   - Edit directly inside the website using **Add Skill**, **Add Project**, or the edit/delete icons on any card.
   - Click **Export data.js** to download your updated `data.js` and replace `assets/js/data.js` so your changes are permanent and ready to deploy.
3. **Personal Details / Bio / Education**:
   - Update `assets/js/data.js` directly in any text editor.

## Folder Structure
```text
rajasudhan-portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/data.js
    ├── js/app.js
    └── images/
        ├── project-expo-2026.jpg
        ├── project-sustainable.jpg
        └── project-cad-design.jpg
```

## Free Deployment Ideas
Upload this folder to **GitHub Pages**, **Netlify Drop**, or **Vercel** to share a live link on your resume and LinkedIn profile.
