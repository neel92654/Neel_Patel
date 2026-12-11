# Neel Patel — Personal Portfolio

Personal portfolio website for **Neel Patel** (Computer Engineering student, developer, and art enthusiast), built with React and Vite.

## About the Project

A minimal, typography-led editorial portfolio combining software prototypes and personal pen-and-ink artwork.

- **Typography**: **Manrope** for headings and **Inter** for body text, navigation, and labels, using a fluid `clamp()` type scale.
- **Palette**: Deep navy (`#08101e` / `#0b1322`) with teal accents (`#4be6c8`) and a light/dark theme toggle.
- **Scroll-Driven Projects**: On desktop (`>= 1024px`), vertical scrolling drives horizontal movement across the project cards via `position: sticky` and `requestAnimationFrame`; on mobile and tablet, cards swipe horizontally with CSS scroll snapping.

## Main Website Sections

- **Hero**: Centered full-width introduction (*"hi, Neel here."*) with a direct **Say hi!** email CTA and links to Projects, Art, GitHub, and LinkedIn.
- **01 / about me**: Concise student introduction and core technologies (`Python`, `Java`, `JavaScript`, `C++`, `TensorFlow`).
- **02 / Selected Projects**: Text-only horizontal showcase featuring:
  - **MediCrop** (`Live`) — Plant disease screening prototype using ResNet50 and browser-side TensorFlow.js inference ([Live](https://medicrop.onrender.com) · [GitHub](https://github.com/neel92654/MediCrop))
  - **ORBIT** (`Live`) — Multi-agent decision-support prototype ([Live](https://orbit-p85p.onrender.com) · [GitHub](https://github.com/neel92654/ORBIT))
  - **Semantic Seekers** (`Team Project`) — Document Q&A with RAG, vector search, and local language models ([GitHub](https://github.com/neel92654/semantic_seekers))
  - **GearGuard** (`GitHub Project`) — Equipment maintenance and workflow management ([GitHub](https://github.com/neel92654/GearGuard-Maintainance_Tracker))
- **03 / Art Collection**: Masonry gallery of original pen-and-ink sketches with a keyboard-accessible lightbox (`Esc`, `←`, `→`).
- **04 / Skills**: Categorized technologies across Programming, AI/ML, Generative AI & RAG, Development, and Tools.
- **05 / Contact**: GitHub, LinkedIn, and email (`neel92654@gmail.com`).

## Technologies Used

- **Frontend**: React 19, Vite 6, CSS3 (Grid, Flexbox, `clamp()`, `position: sticky`, scroll-snap)
- **Icons & Fonts**: `lucide-react`, Manrope & Inter (Google Fonts)

## Folder Structure

```text
Neel_Patel/
├── art_images/              # Original HEIC artwork files
├── public/
│   └── art/                 # Web-ready artwork JPEGs used by the gallery
├── src/
│   ├── components/          # Hero, Navbar, AboutSection, ProjectsSection, ArtGallery, SkillsSection, ContactSection
│   ├── data/                # profile.js, projects.js, artwork.js
│   ├── styles/              # tokens.css, global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Local Setup & Commands

Requirements: **Node.js 18+** and **npm**.

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Deployment

This is a static Vite + React application (`dist/` output):

- **Render (Static Site)**: Build command `npm run build`, publish directory `dist`.
- **Vercel / Netlify**: Connect the GitHub repository (`neel92654/Neel_Patel`), select Vite, and deploy `dist`.
