# Harsh Mangal — Professional Thinking & Journey Portfolio

A personal website and engineering portfolio designed around three core dimensions: **AI Engineering & Software Development**, **Product Thinking & Problem Discovery**, and **Leadership, Initiative Building & Execution**.

> **"A window into how I think, how I approach problems, and how I turn ideas into practical outcomes."**

---

## 1. Overview & Positioning

This portfolio is positioned around authentic technical experience, student initiative building, and institutional leadership:

- **AI Engineer in Progress**: Focus on LLM post-training workflows, document processing, computer vision segmentation, and practical systems engineering.
- **Product Thinker**: Focus on observational problem discovery, validating user friction through dialogue, and shaping clear directions (e.g., the *Clarifuse* product exploration).
- **Initiative Builder**: Student leadership at Mandsaur University, including serving as Core Lead for the Training & Placement Committee, representing campus as AWS Student Builder Campus Leader 2026, and leading the student organizing team for *MU ANANT 1.0* (36-hour hackathon; 40 teams, 25 project outputs).

---

## 2. Information Architecture (6 Sections)

1. **Introduction (`#intro`)**: Core identity, verified academic snapshot, and the three interconnected dimensions of practice.
2. **My Journey (`#journey`)**: Chronological timeline (2024–2028) paired with five grounded operating principles (*Problem Perception*, *Decision Making & Prioritization*, *Learning & Domain Exploration*, *Ownership & Accountability*, *Adaptability & Intellectual Humility*).
3. **Experience & Leadership (`#experience`)**: Editorial case study on *MU ANANT 1.0* ("Kuch Karke Dikhana Hai."), Core Lead Training & Placement, EtharaAI LLM Post-Training internship, and AWS Student Builder Campus Leader 2026.
4. **What I've Built (`#projects`)**: Engineering case studies detailing architecture, individual contributions, conscious trade-offs, and lessons learned across:
   - *Document Summarizer* (FastAPI, React, PyPDF2, pdfplumber, python-docx)
   - *AI Background Remover* (rembg, YOLOv8, BiRefNet, Python)
   - *BizPilot AI* (Next.js, React, Gemini API, Vercel AI Gateway)
   - *Scalency.ai Contribution* (PostgreSQL, Redis, Celery, Docker, Vinted integration)
   - *WebRTC Video Chat* (React, WebRTC, STUN/TURN)
5. **Product Thinking — Clarifuse (`#clarifuse`)**: Comprehensive case study exploring the transition from placement observation to a career intelligence exploration with 6–8 classmates.
6. **Now & Contact (`#now-contact`)**: Living dashboard of current focus areas (*AI Engineering*, *Product Thinking*, *Leadership & Initiatives*, *Engineering Fundamentals*) alongside direct contact channels and an inquiry note form.

---

## 3. Technology Stack

- **Frontend Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom `@theme` typography and tokens
- **Typography**: Cormorant Garamond (Editorial Serif), Inter (Clean Sans), JetBrains Mono (Metadata/Code)
- **Animation & Transitions**: [Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 4. Local Development

### Prerequisites
- Node.js (v18 or higher recommended)
- npm, pnpm, or yarn

### Installation & Run
```bash
# Clone the repository
git clone https://github.com/harshmangal286/Harsh-mangal-portfolio.git

# Navigate into the project directory
cd Harsh-mangal-portfolio

# Install dependencies
npm install

# Start local dev server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Build & Typecheck
```bash
# Run TypeScript compilation check
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 5. License

Licensed under the [Apache-2.0 License](LICENSE).
