/**
 * ============================================================================
 * GURPREET SINGH — PORTFOLIO CONFIGURATION
 * ============================================================================
 * Centralized, single-source-of-truth content configuration.
 * All text, verified links, projects, and experiences are defined here.
 *
 * NOTE FOR GURPREET:
 * - When you receive your LinkedIn URL, simply paste it in PERSONAL_INFO.social.linkedin.
 * - When you upload your resume file (e.g. Google Drive link or local PDF),
 *   set RESUME_URL below and the Resume button will automatically appear.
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
  academicStatus: "Third-Year Student",
  degree: "B.Tech in Computer Science and Engineering",
  university: "Sandip University",
  graduationPeriod: "2024 – 2028",
  location: "Nashik, Maharashtra, India",

  // Natural introduction (honest, focused, and free of AI marketing clichés)
  headline: "Crafting clean, responsive web applications with deliberate engineering.",
  bioParagraph1:
    "I am a third-year Computer Science and Engineering student at Sandip University with a strong focus on modern frontend engineering and full-stack web development. Currently interning at ThinkBuild, I build responsive, production-ready user interfaces using React, Tailwind CSS, and contemporary web standards.",
  bioParagraph2:
    "My development approach centers on clarity, performance, and real-world usability: writing maintainable code, structuring scalable component architectures, and ensuring every interface feels seamless across devices from mobile screens to ultrawide monitors.",
  bioParagraph3:
    "Beyond web applications, I have hands-on exposure to embedded computing with Arduino and ESP8266 microcontrollers, as well as a foundational grounding in Object-Oriented Programming, Data Structures, and Database Management Systems.",

  currentRole: {
    title: "Web Developer Intern",
    company: "ThinkBuild",
    status: "Active Internship",
    description: "Developing responsive web components and accessible client interfaces.",
  },

  social: {
    email: "gurpreetsingh8936069690@gmail.com",
    github: "https://github.com/gurpreetsingh8936069690-web",
    // Left intentionally empty until verified by Gurpreet:
    linkedin: "",
  },
};

export const PROJECTS = [
  {
    id: "apexgrowth-digital",
    title: "ApexGrowth Digital — Agency Homepage",
    badge: "Verified Client Prototype",
    category: "Modern Web Application",
    shortDescription:
      "A high-performance, single-page marketing website engineered for a digital marketing agency, featuring modular section architecture and full responsive fidelity.",
    image: "/projects/apexgrowth-desktop.png",
    imageTablet: "/projects/apexgrowth-tablet.png",
    imageMobile: "/projects/apexgrowth-mobile.png",
    overview:
      "Engineered with React and modern CSS, this project provides a fluid single-page experience with sticky scroll-spy navigation, structured case studies, dynamic service grids, and responsive drawer navigation.",
    myContribution:
      "Engineered the component hierarchy, implemented smooth scroll navigation with active section tracking, built cross-breakpoint responsive styling (320px to 1440px+), and optimized visual rendering.",
    technologies: ["React 19", "Vite", "Modern CSS", "Lucide React", "Responsive Design"],
    liveUrl: "https://home-page-new-two.vercel.app",
    githubUrl: "https://github.com/gurpreetsingh8936069690-web/home-page-new",
    metrics: [
      { label: "Target Breakpoints", value: "320px — 1440px+" },
      { label: "Architecture", value: "Component-Based SPA" },
      { label: "Deployment", value: "Vercel Production" },
    ],
  },
  {
    id: "the-consistent-academy",
    title: "The Consistent Academy — Platform Redesign",
    badge: "ThinkBuild Internship Assignment",
    category: "Educational Web Platform",
    shortDescription:
      "A production-ready website prototype for an English language and IELTS preparation academy, built with clean academic typography and structured course offerings.",
    image: "/projects/consistent-academy-gallery.png",
    secondaryImage: "/projects/consistent-academy-course.png",
    teamImage: "/projects/consistent-academy-team.png",
    logoImage: "/projects/thinkbuild-logo.png",
    overview:
      "Developed during the ThinkBuild internship as a comprehensive website redesign for The Consistent Academy. Focused on user credibility, structured course catalogues, faculty presentation, and high readability.",
    myContribution:
      "Developed modular course cards, multi-level curriculum presentation, responsive layout containers, and integrated modern Lucide iconography with Tailwind utility architecture.",
    technologies: ["React.js", "Tailwind CSS", "Vite", "React Router", "Lucide React"],
    liveUrl: "https://thinkbuild-ass1.vercel.app",
    githubUrl: "https://github.com/gurpreetsingh8936069690-web/thinkbuild-ass1",
    metrics: [
      { label: "Design Direction", value: "Academic & Professional" },
      { label: "Framework", value: "React + Tailwind" },
      { label: "Hosting", value: "Vercel Live" },
    ],
  },
  {
    id: "embedded-systems-iot",
    title: "Embedded Systems & Hardware Computing",
    badge: "Hardware & IoT Engineering",
    category: "Microcontroller Systems",
    shortDescription:
      "Hands-on firmware development and circuit interfacing using ESP8266 / ESP-12E microcontrollers and Arduino IDE for sensor data acquisition and device actuation.",
    image: null,
    overview:
      "Bridging low-level hardware control with algorithmic logic. Built firmware for GPIO signal routing, PWM motor and servo actuation, analog sensor acquisition, RGB illumination control, and serial telemetry.",
    myContribution:
      "Authored embedded C/C++ control sketches in Arduino IDE, calibrated analog sensors, wired breadboard circuit prototypes, and configured serial baud monitoring.",
    technologies: [
      "C / C++",
      "Arduino IDE",
      "ESP8266 / ESP-12E",
      "GPIO & PWM",
      "Sensors & Actuators",
      "Serial Telemetry",
    ],
    liveUrl: null, // Hardware engineering — no live web endpoint
    githubUrl: "https://github.com/gurpreetsingh8936069690-web",
    metrics: [
      { label: "Platform", value: "ESP8266 & Arduino" },
      { label: "Languages", value: "C / Embedded C++" },
      { label: "Domain", value: "IoT & Microcontrollers" },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Core Languages",
    subtitle: "Foundational syntax and programming constructs",
    skills: [
      { name: "JavaScript (ES6+)", note: "Modern web runtime & DOM" },
      { name: "C++", note: "OOP & algorithmic problem solving" },
      { name: "C", note: "Procedural foundations & hardware control" },
      { name: "Java", note: "Basics of OOP & JVM architecture" },
    ],
  },
  {
    title: "Web Technologies",
    subtitle: "Frontend application building blocks",
    skills: [
      { name: "React.js", note: "Components, hooks & state architecture" },
      { name: "Tailwind CSS", note: "Utility-first responsive layouts" },
      { name: "HTML5 & Semantic Web", note: "Accessible document structure" },
      { name: "Modern CSS3", note: "Flexbox, CSS Grid & animations" },
      { name: "Vite", note: "Next-generation frontend tooling" },
    ],
  },
  {
    title: "Developer Tools & Workflow",
    subtitle: "Daily engineering and collaboration toolkit",
    skills: [
      { name: "Git", note: "Version control & history management" },
      { name: "GitHub", note: "Repository management & deployment" },
      { name: "VS Code", note: "Primary IDE & debugging environment" },
      { name: "Postman", note: "REST API testing & payload inspection" },
      { name: "Figma", note: "Design inspection & layout translation" },
    ],
  },
  {
    title: "Computer Science Fundamentals",
    subtitle: "Academic and structural foundations",
    skills: [
      { name: "Object-Oriented Programming", note: "Inheritance, encapsulation & modularity" },
      { name: "Data Structures Fundamentals", note: "Arrays, lists, stacks & queues" },
      { name: "DBMS Fundamentals", note: "Relational database concepts & SQL basics" },
      { name: "REST API Integration", note: "Asynchronous fetch & JSON data handling" },
    ],
  },
];

export const EXPERIENCES = [
  {
    period: "2024 — Present",
    role: "Web Developer Intern",
    organization: "ThinkBuild",
    type: "Professional Internship",
    location: "Remote / Hybrid",
    status: "Current",
    description:
      "Working as a Web Developer Intern, responsible for transforming design requirements into accessible, responsive frontend components using React and Tailwind CSS. Emphasizing clean folder structures, reusable UI elements, and cross-browser reliability.",
    highlights: [
      "Engineered real-world client website prototypes including The Consistent Academy redesign.",
      "Implemented responsive layouts tested across mobile, tablet, and desktop breakpoints.",
      "Collaborated on code review, Git workflow, and component modularity.",
    ],
  },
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
      "Anchored the stage proceedings and managed official announcements throughout the event.",
      "Coordinated candidate flow, registration desks, and corporate interview halls.",
      "Collaborated with university administration and visiting company delegates.",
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
      "Managing venue protocol, entry management, and overnight hackathon operations.",
      "Liaising between hackathon organizing teams and university authorities.",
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
      "Served as Discipline Coordinator for Sandip Utsav, the annual university festival, maintaining crowd coordination, stage discipline, and smooth student movement.",
    highlights: [
      "Coordinated campus security protocols and student crowd navigation.",
      "Maintained event discipline across central cultural and technical stages.",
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
      "Handled venue preparation, AV equipment, and guest speaker reception.",
      "Facilitated the interactive Q&A session between students and TCS delegates.",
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
      "Conceptualized, organized, and hosted the Tech Charades challenge during Engineers' Day, blending technical programming terminology with rapid-fire student engagement.",
    highlights: [
      "Curated technical question banks covering programming, algorithms, and engineering trivia.",
      "Led stage coordination and scored participant rounds.",
    ],
  },
];

export const HACKATHONS = [
  {
    title: "NASA Space Apps Challenge",
    role: "Participant",
    type: "Global Hackathon",
    year: "2024",
    description:
      "Participated in the worldwide NASA Space Apps Challenge, collaborating on open-source problem statements addressing space science and terrestrial challenges.",
  },
  {
    title: "SunHacks 2K25",
    role: "Participant",
    type: "National Hackathon",
    year: "2025",
    description:
      "Participated in SunHacks 2K25, prototyping technical software solutions under fast-paced hackathon time constraints.",
  },
];

export const CONTACT_CONFIG = {
  targetEmail: "gurpreetsingh8936069690@gmail.com",
  service: "formsubmit", // Free FormSubmit.co endpoint, sends directly to Gurpreet's inbox
  localStorageKey: "gurpreet_portfolio_inquiries_v2",
};
