/**
 * ============================================================================
 * GURPREET SINGH — PORTFOLIO CONFIGURATION
 * ============================================================================
 * Single-source-of-truth content configuration.
 * All text, verified links, projects, and experiences are defined here.
 * ============================================================================
 */

// Paste your verified Google Drive or hosted resume link here when available.
// When empty (""), the Resume button is safely hidden without breaking the layout.
export const RESUME_URL = "";

export const PERSONAL_INFO = {
  name: "Gurpreet Singh",
  initials: "GS",
  role: "Web Developer",
  subRole: "Full-Stack Developer in Development",
  academicStatus: "Third-Year CSE Undergraduate",
  degree: "B.Tech in Computer Science and Engineering",
  university: "Sandip University",
  graduationPeriod: "2024 – 2028",
  location: "Nashik, Maharashtra, India",

  // Natural, honest introductory statement (no AI marketing clichés)
  headline: "Building clean, responsive web applications with deliberate engineering.",
  heroBio:
    "Third-year Computer Science student at Sandip University and Web Developer Intern at ThinkBuild. Focused on modern frontend architecture, responsive web standards, and full-stack software development.",
  
  bioParagraph1:
    "I am a third-year Computer Science and Engineering student at Sandip University (2024–2028), currently working as a Web Developer Intern at ThinkBuild. My development approach centers on clarity, performance, and real-world usability: writing maintainable code, structuring scalable component architectures, and ensuring every interface feels seamless across devices.",
  bioParagraph2:
    "My programming journey began with C and C++, which instilled a strong foundation in computational logic, memory discipline, and structured problem solving. Applying those fundamentals to modern web development, I treat layout fidelity, component reusability, and responsive behavior as essential engineering criteria.",
  bioParagraph3:
    "Beyond browser environments, I explore hardware computing with Arduino IDE and ESP8266 microcontrollers, experimenting with sensor telemetry, GPIO routing, and PWM signaling.",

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
      "A complete website prototype for an English language and IELTS preparation academy, built with clean academic typography, course overviews, and responsive layouts.",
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
      "A modern single-page website for RV Canvas featuring structured service showcases (SEO, PPC, Web Dev), an interactive marketing intelligence platform preview, and responsive design.",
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
      "A fast, responsive contact organizer built with Next.js and Tailwind CSS featuring dynamic contact creation, instant client-side search, and category-based filtering.",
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
    id: "embedded-systems-iot",
    title: "Embedded Systems & Microcontroller Computing",
    badge: "Hardware & Firmware Engineering",
    category: "Microcontroller Systems",
    shortDescription:
      "Firmware development and circuit interfacing using ESP8266 microcontrollers and Arduino IDE for analog sensor acquisition, PWM actuator control, and serial telemetry.",
    overview:
      "Bridging low-level hardware control with algorithmic logic. Built firmware for GPIO signal routing, PWM motor and servo actuation, analog sensor acquisition via ADC, and serial telemetry monitoring.",
    myContribution:
      "Authored embedded C/C++ control sketches in Arduino IDE, calibrated analog sensors, wired breadboard circuit prototypes, and monitored serial baud communication.",
    technologies: [
      "C / C++",
      "Arduino IDE",
      "ESP8266 / ESP-12E",
      "GPIO & PWM",
      "Analog ADC Sensors",
      "UART Telemetry",
    ],
    liveUrl: null, // Hardware engineering — physical hardware project
    githubUrl: "https://github.com/gurpreetsingh8936069690-web",
    specifications: [
      { label: "Microcontroller", value: "ESP8266 / ESP-12E" },
      { label: "Firmware Tool", value: "Arduino IDE (C++)" },
      { label: "Telemetry", value: "UART Serial @ 115200" },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Core Languages",
    subtitle: "Foundational syntax and programming constructs",
    skills: [
      { name: "JavaScript (ES6+)", note: "Modern web runtime, DOM & async" },
      { name: "C++", note: "OOP, pointers & algorithmic problem solving" },
      { name: "C", note: "Procedural foundations & memory discipline" },
      { name: "Java", note: "Core OOP fundamentals & JVM syntax" },
    ],
  },
  {
    title: "Web Technologies",
    subtitle: "Frontend application building blocks",
    skills: [
      { name: "React.js", note: "Components, hooks & state architecture" },
      { name: "Tailwind CSS", note: "Utility-first responsive layouts" },
      { name: "HTML5 & Semantic Web", note: "Accessible document structure" },
      { name: "Modern CSS3", note: "Flexbox, CSS Grid & transitions" },
      { name: "Vite", note: "Next-gen frontend build tooling" },
    ],
  },
  {
    title: "Developer Tools & Workflow",
    subtitle: "Daily engineering and collaboration toolkit",
    skills: [
      { name: "Git", note: "Branch management & version tracking" },
      { name: "GitHub", note: "Repository management & deployment" },
      { name: "VS Code", note: "Primary IDE & debugging environment" },
      { name: "Postman", note: "REST API testing & payload inspection" },
      { name: "Figma", note: "Design review & layout translation" },
    ],
  },
  {
    title: "Computer Science Fundamentals",
    subtitle: "Academic and structural foundations",
    skills: [
      { name: "Object-Oriented Programming", note: "Inheritance, encapsulation & polymorphism" },
      { name: "Data Structures Fundamentals", note: "Arrays, lists, stacks & queues" },
      { name: "DBMS Fundamentals", note: "Relational database concepts & SQL queries" },
      { name: "REST API Integration", note: "Asynchronous fetch & JSON data handling" },
    ],
  },
];

// Dedicated list of verified technologies Gurpreet has actually used
export const TECHNOLOGIES_WORKED_WITH = [
  {
    category: "Programming Languages",
    items: [
      { name: "JavaScript", iconKey: "javascript", brandColor: "#F7DF1E" },
      { name: "C++", iconKey: "cpp", brandColor: "#00599C" },
      { name: "C", iconKey: "c", brandColor: "#A8B9CC" },
      { name: "Java", iconKey: "java", brandColor: "#ED8B00" },
    ],
  },
  {
    category: "Frontend Development",
    items: [
      { name: "React", iconKey: "react", brandColor: "#61DAFB" },
      { name: "Tailwind CSS", iconKey: "tailwind", brandColor: "#06B6D4" },
      { name: "HTML5", iconKey: "html5", brandColor: "#E34F26" },
      { name: "CSS3", iconKey: "css3", brandColor: "#1572B6" },
      { name: "Vite", iconKey: "vite", brandColor: "#646CFF" },
    ],
  },
  {
    category: "Backend Development",
    items: [
      { name: "Node.js", iconKey: "nodejs", brandColor: "#5FA04E" },
      { name: "Express.js", iconKey: "express", brandColor: "#000000" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", iconKey: "mongodb", brandColor: "#47A248" },
      { name: "SQL / DBMS", iconKey: "database", brandColor: "#336791" },
    ],
  },
  {
    category: "Development Tools",
    items: [
      { name: "Git", iconKey: "git", brandColor: "#F05032" },
      { name: "GitHub", iconKey: "github", brandColor: "#181717" },
      { name: "VS Code", iconKey: "vscode", brandColor: "#007ACC" },
      { name: "Postman", iconKey: "postman", brandColor: "#FF6C37" },
      { name: "Arduino IDE", iconKey: "arduino", brandColor: "#00979D" },
    ],
  },
  {
    category: "Design & Collaboration",
    items: [
      { name: "Figma", iconKey: "figma", brandColor: "#F24E1E" },
    ],
  },
];

export const INTERNSHIP_EXPERIENCE = [
  {
    period: "2024 — Present",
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
    period: "2024",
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
    period: "2026 (Upcoming)",
    role: "Discipline Coordinator",
    organization: "SunHacks 2K26",
    type: "Hackathon Coordination",
    location: "Sandip University",
    status: "Appointed",
    description:
      "Selected as Discipline Coordinator for SunHacks 2K26, overseeing participant safety, event decorum, and venue logistics across a multi-day hackathon.",
    highlights: [
      "Managing venue protocol, participant entry, and hackathon operational flow.",
    ],
  },
  {
    period: "2024 — 2025",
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
    period: "2024",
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
    period: "2024",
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
    organization: "NASA Space Apps Challenge",
    type: "Global Hackathon",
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
    organization: "SunHacks 2K25",
    type: "National Hackathon",
    location: "Sandip University",
    status: "Participant",
    description:
      "Participated in SunHacks 2K25, building and prototyping technical software solutions under fast-paced hackathon time constraints.",
    highlights: [
      "Collaborative 24-hour sprint prototyping a functional technical solution.",
    ],
  },
];

export const DEVELOPMENT_VALUES = [
  {
    title: "Clean, Responsive Layouts",
    description:
      "Making sure interfaces adapt properly to any screen size without broken layouts or horizontal overflow.",
    iconKey: "responsive",
  },
  {
    title: "Reusable Components",
    description:
      "Writing modular React components that are straightforward to read, test, and update over time.",
    iconKey: "component",
  },
  {
    title: "Practical Code",
    description:
      "Focusing on real implementations and verified code rather than exaggerated claims or buzzwords.",
    iconKey: "integrity",
  },
];

export const CONTACT_CONFIG = {
  targetEmail: "gurpreetsingh8936069690@gmail.com",
  service: "formsubmit",
  localStorageKey: "gurpreet_portfolio_inquiries_v2",
};
