/**
 * ============================================================================
 * GURPREET SINGH — PORTFOLIO CONFIGURATION
 * ============================================================================
 * Single-source-of-truth content configuration.
 * All text, verified links, projects, and experiences are defined here.
 * ============================================================================
 */

// Verified Google Drive link for resume
export const RESUME_URL = "https://drive.google.com/file/d/1eWxG-ztdEE_Zf5kwVgB_R6NSCYNgVM1A/view?usp=sharing";

export const PERSONAL_INFO = {
  name: "Gurpreet Singh",
  initials: "GS",
  role: "Full Stack Developer",
  subRole: "Full Stack Developer",
  academicStatus: "Third-Year CSE Undergraduate",
  degree: "B.Tech in Computer Science & Engineering",
  university: "Sandip University",
  graduationPeriod: "2024 - 2028",
  cgpa: "8.0 / 10",
  stream: "Computer Science",
  status: "Undergraduate",
  location: "Nashik, Maharashtra, India",

  // Natural, honest introductory statement (no AI marketing clichés)
  headline: "Building clean, responsive web applications with deliberate engineering.",
  heroBio:
    "Specialising in building responsive, user-focused web applications using React, Tailwind CSS, and modern JavaScript.",
  bioParagraph1:
    "I’m a third-year Computer Science and Engineering student at Sandip University (2024–2028), currently working as a Web Developer Intern at ThinkBuild. I focus on building responsive, user-friendly web experiences with an emphasis on clean code, reusable components, performance, and practical usability.",
  bioParagraph2:
    "My programming foundation comes from C and C++, which helped me develop strong problem-solving and logical thinking skills. I apply these fundamentals to modern web development, paying close attention to responsive layouts, component structure, and consistent user experiences across devices.",
  bioParagraph3:
    "Alongside web development, I explore embedded systems using Arduino IDE and ESP8266 microcontrollers. My work involves experimenting with sensors, GPIO, PWM, and hardware communication, giving me an opportunity to understand computing beyond the browser.",

  currentRole: {
    title: "Web Developer Intern",
    company: "ThinkBuild",
    status: "Active Internship",
    description: "Developing responsive web components and accessible client interfaces.",
  },

  // Verified social links
  social: {
    email: "gurpreetsingh8936069690@gmail.com",
    github: "https://github.com/gurpreetsingh8936069690-web",
    linkedin: "https://www.linkedin.com/in/gurpreet-singh-11b693421",
  },
  
  photo: "/assets/gurpreet.jpg",
};

export const PROJECTS = [
  {
    id: "the-consistent-academy",
    title: "The Consistent Academy — Platform Redesign",
    badge: "ThinkBuild Internship Assignment",
    category: "Educational Web Platform",
    shortDescription:
      "Educational academy platform prototype engineered with React and Tailwind CSS during ThinkBuild internship, featuring modular course overviews and inquiry touchpoints.",
    image: "/projects/consistent-academy-homepage.png",
    overview:
      "Built during the ThinkBuild internship for The Consistent Academy (an IELTS & language learning institute), focusing on academic credibility, clear curriculum structures, student inquiries, and mobile responsiveness.",
    myContribution:
      "Developed modular page sections with React and Tailwind CSS, structured the curriculum highlights, integrated student inquiry touchpoints, and verified responsive behavior.",
    technologies: ["React.js", "Tailwind CSS", "Vite", "React Router"],
    liveUrl: "https://thinkbuild-ass1.vercel.app",
    githubUrl: "https://github.com/gurpreetsingh8936069690-web/thinkbuild-ass1",
    specifications: [
      { label: "Client Context", value: "IELTS & Language Academy" },
      { label: "Stack", value: "React.js + Tailwind CSS" },
      { label: "Deployment", value: "Vercel Live" },
    ],
  },
  {
    id: "home-page-project",
    title: "RV Canvas — Digital Agency Homepage",
    badge: "Agency Web Platform",
    category: "Modern Web Application",
    shortDescription:
      "High-converting agency landing page built with React, Vite, and Tailwind CSS, showcasing core services and an interactive platform preview with light/dark theme toggles.",
    image: "/projects/home-page-desktop.png",
    overview:
      "A high-converting digital agency landing page built with React and Tailwind CSS. Showcases agency core services, an interactive SaaS platform preview with light/dark theme switching, and responsive layouts.",
    myContribution:
      "Engineered the component architecture, designed service feature cards, implemented interactive UI toggles, and ensured responsive fidelity across screen sizes.",
    technologies: ["React", "Vite", "Tailwind CSS", "Interactive UI"],
    liveUrl: "https://home-page-new-two.vercel.app/",
    githubUrl: "https://github.com/gurpreetsingh8936069690-web/home-page-new",
    specifications: [
      { label: "Type", value: "Agency Landing Page" },
      { label: "Key Feature", value: "Interactive SaaS & Theme Toggles" },
      { label: "Deployment", value: "Vercel Live" },
    ],
  },
  {
    id: "contact-manager",
    title: "Contact Manager",
    badge: "Productivity Web App",
    category: "Next.js Web Application",
    shortDescription:
      "Fast contact organizer built with Next.js App Router and Tailwind CSS, featuring instant client-side search filtering and dynamic category management.",
    image: "/projects/contact-manager-desktop.png",
    overview:
      "A clean contact management tool designed for quick organization. Users can add new contacts, perform instant search filtering across names, phones, and emails, and organize entries by categories (Favorites, Work, Personal, Family).",
    myContribution:
      "Built with Next.js App Router and Tailwind CSS, implementing real-time client-side search, category filter pills, modal form interactions, and responsive card layouts.",
    technologies: ["Next.js", "React", "Tailwind CSS", "App Router"],
    liveUrl: "https://contact-manager-seven-blue.vercel.app/",
    githubUrl: null, // No public code repo published
    specifications: [
      { label: "Framework", value: "Next.js App Router" },
      { label: "Filtering", value: "Instant Multi-Category Search" },
      { label: "Deployment", value: "Vercel Live" },
    ],
  },
  {
    id: "shiv-ghade-lab",
    title: "Shiv (Ghadge) Lab — Clinical Diagnostics Platform",
    badge: "ThinkBuild Client Project",
    category: "Healthcare Web Platform",
    shortDescription:
      "Responsive blood and urine pathology lab web platform featuring searchable diagnostic tests, preventive health packages, FAQs, and WhatsApp enquiry flows.",
    image: "/projects/shiv-ghade-lab-desktop.png",
    overview:
      "A clean, patient-focused clinical laboratory web platform built for Shiv (Ghadge) Diagnosis Lab in Rahuri Factory. Showcases blood and urine test catalogs with live search and sample-type filtering, dedicated men's and women's health checkup panels, bio-safety standards, FAQs, and Google Maps integration.",
    myContribution:
      "Built responsive section layouts using React and Tailwind CSS, implemented interactive test catalog filtering, preventive package cards, FAQ accordions, and direct Call/WhatsApp enquiry workflows.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Responsive UI"],
    liveUrl: "https://shiv-ghade-lab.vercel.app/",
    githubUrl: null,
    specifications: [
      { label: "Client Context", value: "Clinical Pathology Laboratory" },
      { label: "Key Feature", value: "Interactive Test Catalog & Packages" },
      { label: "Deployment", value: "Vercel Live" },
    ],
  },
  {
    id: "univoc-pharma",
    title: "Univoc Pharma — Healthcare E-Commerce Store",
    badge: "ThinkBuild Client Project",
    category: "E-Commerce Web Platform",
    shortDescription:
      "Full-featured healthcare, skincare, and wellness e-commerce storefront with category browsing, live product search, wishlist, shopping cart drawer, and order tracking.",
    image: "/projects/univoc-pharma-desktop.png",
    overview:
      "An interactive healthcare, personal care, and wellness storefront developed for Univoc Pharma. Showcases multi-category product discovery across Healthcare, Wellness, Skin Care, Personal Care, and Hair Care alongside bestseller cards, dynamic product galleries, cart/wishlist flows, and a Care Assistant widget.",
    myContribution:
      "Engineered responsive storefront views using React, Vite, and Tailwind CSS, implementing category showcases, live product search UI, shopping cart drawer, wishlist counters, and newsletter signup.",
    technologies: ["React", "Vite", "Tailwind CSS", "E-Commerce UI"],
    liveUrl: "https://univoc-pharma-omega.vercel.app/",
    githubUrl: null,
    specifications: [
      { label: "Storefront", value: "Healthcare & Wellness E-Commerce" },
      { label: "Key Feature", value: "Category Gallery, Search & Cart Drawer" },
      { label: "Deployment", value: "Vercel Live" },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    skills: [
      { name: "JavaScript (ES6+)", note: "ES6+, DOM, Asynchronous" },
      { name: "Java", note: "Core OOP Fundamentals" },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", note: "Components, Hooks & State" },
      { name: "Tailwind CSS", note: "Responsive Design Systems" },
      { name: "HTML5", note: "Semantic Web Standards" },
      { name: "Vite", note: "Frontend Tooling & Bundling" },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", note: "Server Runtime & Event Loop" },
      { name: "Express.js", note: "REST APIs & Middleware" },
      { name: "MongoDB", note: "Document Stores & NoSQL" },
    ],
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "Git", note: "Branch Management & Tracking" },
      { name: "GitHub", note: "Collaboration & Deployment" },
      { name: "VS Code", note: "Primary IDE & Extensions" },
    ],
  },
  {
    title: "Computer Science Fundamentals",
    skills: [
      { name: "Data Structures", note: "Algorithms & Optimization" },
      { name: "OOP", note: "Design Patterns & Encapsulation" },
      { name: "DBMS", note: "Relational Database Models" },
      { name: "Operating Systems", note: "Processes, Memory & Concurrency" },
    ],
  },
];

export const INTERNSHIP_EXPERIENCE = [
  {
    period: "2026 — Present",
    role: "Web Developer Intern",
    organization: "ThinkBuild",
    type: "Professional Internship",
    location: "Remote / Hybrid",
    status: "Current",
    description:
      "Working as a Web Developer Intern, focusing on responsive web interfaces, modern frontend implementation, and expanding full-stack development skills.",
    responsibilities: [
      "Engineered client website prototypes including The Consistent Academy platform redesign.",
      "Implemented responsive layouts rigorously tested across mobile, tablet, and desktop viewports.",
      "Maintained modular React component structures with clean props and reusable Tailwind styling.",
      "Followed Git workflows for version control and clean commit histories.",
    ],
    technologies: ["React.js", "Tailwind CSS", "Vite", "JavaScript (ES6+)", "Git"],
  },
];

export const LEADERSHIP_AND_HACKATHONS = [
  {
    period: "2026",
    role: "Organizer & Anchor",
    organization: "Maharashtra Mega Rojgar Mahakumbh (Job Fair)",
    type: "Leadership & Event Management",
    location: "Sandip University, Nashik",
    status: "Completed",
    description:
      "Organized on-ground logistics and anchored proceedings at one of the largest job fairs held in Maharashtra, hosting hundreds of corporate recruiters and thousands of student candidates.",
    highlights: [
      "Anchored the stage proceedings and guided official announcements throughout the job fair.",
      "Managed candidate registration flow and coordinated corporate interview halls.",
    ],
  },
  {
    period: "2025",
    role: "Discipline Coordinator",
    organization: "Sandip Utsav",
    type: "University Festival Leadership",
    location: "Sandip University",
    status: "Completed",
    description:
      "Coordinated crowd flow, stage discipline, and student safety during the annual university cultural and technical festival.",
    highlights: [
      "Coordinated campus navigation protocols and student gathering logistics.",
    ],
  },
  {
    period: "2026",
    role: "Event Organizer",
    organization: "TCS Expert Talk Session",
    type: "Industry-Academic Interface",
    location: "Sandip Foundation",
    status: "Completed",
    description:
      "Organized and hosted an industry expert session featuring Tata Consultancy Services (TCS) senior engineers, bridging industry expectations and student learning.",
    highlights: [
      "Facilitated venue preparation, speaker reception, and student Q&A coordination.",
    ],
  },
  {
    period: "2026",
    role: "Event Lead — Tech Charades",
    organization: "Engineers' Day Celebrations",
    type: "Technical Student Leadership",
    location: "Sandip University",
    status: "Completed",
    description:
      "Conceptualized, organized, and hosted the Tech Charades challenge during Engineers' Day, blending technical programming terminology with student engagement.",
    highlights: [
      "Curated technical question banks covering programming, algorithms, and engineering trivia.",
    ],
  },
  {
    period: "2024",
    role: "Participant",
    organization: "NASA Space Apps Challenge — 2024",
    title: "NASA Space Apps Challenge — 2024",
    type: "Hackathon",
    location: "Online / Global",
    status: "Participant",
    description:
      "Participated in the worldwide NASA Space Apps Challenge, collaborating on open-source problem statements addressing space science and terrestrial challenges.",
    highlights: [
      "Collaborative team problem-solving and rapid concept prototyping.",
    ],
  },
  {
    period: "2025",
    role: "Participant",
    organization: "Sun Hacks — 2025",
    title: "Sun Hacks — 2025",
    type: "Hackathon",
    location: "Sandip University",
    status: "Participant",
    description:
      "Participated in Sun Hacks, building and prototyping technical software solutions under fast-paced hackathon time constraints.",
    highlights: [
      "Collaborative 24-hour sprint prototyping a functional technical solution.",
    ],
  },
];

export const CONTACT_CONFIG = {
  targetEmail: "gurpreetsingh8936069690@gmail.com",
  service: "smtp",
  localStorageKey: "gurpreet_portfolio_inquiries_v2",

  // SMTP & Direct Email Delivery Configurations
  // Can be configured via environment variables (.env) or directly here
  smtp: {
    // Option 1: SMTP.js (smtpjs.com / Elastic Email SMTP SecureToken)
    secureToken: import.meta.env?.VITE_SMTP_SECURE_TOKEN || "",

    // Option 2: EmailJS (Connects directly to your Gmail SMTP server)
    serviceId: import.meta.env?.VITE_EMAILJS_SERVICE_ID || "",
    templateId: import.meta.env?.VITE_EMAILJS_TEMPLATE_ID || "",
    publicKey: import.meta.env?.VITE_EMAILJS_PUBLIC_KEY || "",

    // Option 3: Web3Forms (Instant SMTP delivery key)
    web3formsKey: import.meta.env?.VITE_WEB3FORMS_KEY || "",

    // Option 4: Google Apps Script Web App (Direct native Gmail MailApp dispatch)
    appsScriptUrl: import.meta.env?.VITE_GOOGLE_APPS_SCRIPT_URL || "",
  },
};
