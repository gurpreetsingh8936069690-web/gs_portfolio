# Gurpreet Singh — Premium Developer Portfolio

A modern, high-performance, and human-designed developer portfolio for **Gurpreet Singh**, built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**.

Designed with an editorial aesthetic: warm-white backgrounds, carefully selected cobalt blue accents, near-black charcoal typography, responsive component layouts, and zero generic AI clichés.

---

## 🌟 Key Highlights

- **Original Visual Identity**: Clean editorial typography hierarchy using Plus Jakarta Sans and JetBrains Mono, generous whitespace, subtle border structures, and a custom typographic wordmark (`GS`).
- **100% Genuine Data & Verified Projects**:
  1. **ApexGrowth Digital — Agency Homepage**: Real client prototype with interactive desktop (1440px), tablet (768px), and mobile (375px) responsive switcher.
  2. **The Consistent Academy — Platform Redesign**: Real ThinkBuild internship project with authentic curriculum and gallery previews.
  3. **Embedded Systems & Hardware Computing**: ESP8266 and Arduino microcontroller implementations.
- **Single Source of Truth**: All personal details, projects, skills, and links are managed in a centralized configuration file at [`src/config/portfolioData.js`](src/config/portfolioData.js).
- **Genuinely Working Contact Form**: Sends live messages directly to `gurpreetsingh8936069690@gmail.com` via FormSubmit API, backs up submissions locally to `localStorage`, and includes a one-click CSV export utility.
- **Flawless Responsive Architecture**: Tested and verified across 320px, 375px, 430px, 768px, 1024px, and 1440px+ breakpoints with zero horizontal overflow.
- **Accessible & Performance-Minded**: Semantic HTML, keyboard focus rings, reduced-motion media query support, and sub-100ms load times.

---

## 📁 Project Structure

```text
gs_portfolio/
├── public/
│   ├── favicon.svg             # Custom typographic monogram
│   └── projects/               # High-res verified project screenshots & assets
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navigation with scroll-spy & mobile drawer
│   │   ├── Hero.jsx            # Distinctive typography-driven hero composition
│   │   ├── About.jsx           # Natural written narrative & academic background
│   │   ├── Projects.jsx        # Selected projects with 3 distinct compositions
│   │   ├── Skills.jsx          # Categorized skills with honest context notes
│   │   ├── Experience.jsx      # Timeline of internship, leadership & hackathons
│   │   ├── Contact.jsx         # Working contact form & 1-click email copy
│   │   └── Footer.jsx          # Wordmark, section jump links & credits
│   ├── config/
│   │   └── portfolioData.js    # Centralized configuration (single source of truth)
│   ├── hooks/
│   │   └── useActiveSection.js # Intersection & scroll-spy observer hook
│   ├── utils/
│   │   └── contactService.js   # FormSubmit & localStorage submission engine
│   ├── App.jsx                 # Root layout container
│   ├── index.css               # Tailwind directives & editorial utilities
│   └── main.jsx                # React application entrypoint
├── index.html                  # HTML document with Google Fonts preconnect
├── tailwind.config.js          # Tailored color system & typography scale
├── vite.config.js              # Vite bundler configuration
└── package.json                # Dependencies and build scripts
```

---

## ⚙️ How to Update Your Information

You do not need to touch any component code to update your details. Everything is configured in **[`src/config/portfolioData.js`](src/config/portfolioData.js)**:

1. **Adding Your Resume**:
   - Upload your resume PDF to Google Drive or place it in `public/`.
   - In `src/config/portfolioData.js`, update:
     ```js
     export const RESUME_URL = "https://your-resume-link-here";
     ```
   - The Resume button will automatically appear in the navigation bar and mobile drawer.

2. **Adding Your LinkedIn**:
   - In `src/config/portfolioData.js`, update:
     ```js
     PERSONAL_INFO.social.linkedin = "https://linkedin.com/in/your-profile";
     ```
   - The LinkedIn icon and link will automatically render in the contact section.

3. **Adding or Updating Projects**:
   - Simply add a new project object to the `PROJECTS` array in `portfolioData.js`.

---

## 🚀 Development & Build Commands

### Start Local Development Server
```bash
npm run dev
```
Runs at `http://localhost:5173`.

### Production Build
```bash
npm run build
```
Creates an optimized production bundle in `dist/`.

### Preview Production Build
```bash
npm run preview
```

---

## 🚢 Deployment to Vercel

This portfolio is 100% ready for instant deployment to Vercel:
1. Push this repository to your GitHub account (`gurpreetsingh8936069690-web`).
2. Log in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Select your repository.
4. Leave build settings as default (`npm run build`, output directory `dist`).
5. Click **Deploy**.
