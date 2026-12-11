export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "UI/UX Redesign" | "Enterprise QA";
  featured: boolean;
  year: string;
  role: string;
  image: string;
  description: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Full-time" | "Remote" | "Freelance";
  domain: "QA" | "Development";
  flagship?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  items: {
    name: string;
    level: number;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  icon: "code" | "shield" | "sparkles" | "layers";
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: {
    heading?: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const siteConfig = {
  name: "Abraham Bogale",
  brandName: "Abraham B.",
  handle: "abodaa",
  roleTitle: "Senior QA Engineer & Full-Stack Web Developer",
  title: "Abraham Bogale — Senior QA Engineer & Full-Stack Web Developer",
  tagline: "Senior QA Engineer & Web Developer from Ethiopia",
  location: "Addis Ababa, Ethiopia",
  email: "abreshrandom@gmail.com",
  phone: "+251-922338477",
  availability: "Available for Senior QA & Full-Stack roles",
  cvUrl:
    "https://drive.google.com/file/d/1AbnlKlKsdqnFIxZ1f0O89BjODuE5M22u/view?usp=sharing",
  resumeUrl:
    "https://drive.google.com/file/d/1qbei51eWW8Q6LQFd6MA96y3SblGhEmTB/view?usp=sharing",
  socials: {
    github: "https://github.com/abodaa",
    linkedin: "https://www.linkedin.com/in/abraham-bogale",
    telegram: "https://t.me/BigAbod",
  },
  heroBio:
    "Senior QA Engineer and Full-Stack Web Developer with a B.Sc. in Electrical & Computer Engineering from Hawassa University. From leading a 12-engineer QA team on the Dashen Bank Super App and spearheading M-PESA Ethiopia quality assurance to automating regression suites with Playwright & Postman and shipping MERN/Next.js apps.",
  aboutStory: [
    "Hello! I'm Abraham Bogale, a Senior QA Engineer and Full-Stack Web Developer based in Addis Ababa, Ethiopia. With a B.Sc. in Electrical & Computer Engineering from Hawassa University, I bridge the gap between building modern web applications and ensuring enterprise-grade software reliability.",
    "In Quality Assurance, I have led end-to-end testing for some of Ethiopia's largest digital finance platforms—including serving as Lead QA Engineer for Safaricom's M-PESA digital payments platform, Senior QA Engineer leading a 12-person QA team for the Dashen Bank Super App at EagleLion System Technology, and QA Engineer at Kifiya Financial Technology, Ablaze Labs, and Zare Innovations.",
    "On the development side, I've been building responsive web applications since 2018—from early CMS work (WordPress, Drupal, Magento) to full-stack MERN (MongoDB, Express.js, React, Node.js), Next.js, TypeScript, and CI/CD automation with GitHub Actions.",
  ],
  education: [
    {
      degree: "B.Sc. in Electrical & Computer Engineering",
      specialization: "Computer Engineering",
      institution: "Hawassa University",
      details:
        "Grounded in software engineering, algorithms, computer architecture, networking, and systems design.",
    },
  ],
  certificates: [
    {
      title: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
    },
    {
      title: "Microsoft Certified: Azure Data Scientist Associate",
      issuer: "Microsoft",
    },
    {
      title: "Microsoft Skills Lab Participation Certificate",
      issuer: "Gebeya Inc.",
    },
  ],
  languages: ["English", "Amharic", "Afaan Oromo"],
  enterpriseProjects: [
    {
      name: "Dashen Super App",
      period: "March 2025 – Present",
      scope: "Super App & USSD for Dashen Bank Users across Web, USSD, and Mobile.",
    },
    {
      name: "M-PESA Ethiopia",
      period: "May 2022 – March 2025",
      scope: "Digital Wallet & USSD payments across P2P, B2B, and merchant channels.",
    },
    {
      name: "Womentor Africa Web App",
      period: "Jan 2026 – March 2026",
      scope: "AI-powered mentorship matching web platform.",
    },
  ],
  highlights: [
    { label: "QA Leadership", value: "12+ Team" },
    { label: "Enterprise Apps", value: "M-PESA & Dashen" },
    { label: "Automation", value: "Playwright / API" },
    { label: "Web Stack", value: "Next.js & MERN" },
  ],
};

export const projects: Project[] = [
  {
    slug: "lekulu-entertainment",
    title: "Lekulu Entertainment",
    subtitle: "Online movies & TV shows streaming discovery web app",
    category: "Full-Stack",
    featured: true,
    year: "2023",
    role: "Full-Stack Developer",
    image: "/images/Lekuluent.png",
    description:
      "Built with the MERN stack, Lekulu Entertainment brings together streaming providers from around the world in one place—covering movies, TV shows, documentaries, and curated video content.",
    overview:
      "Finding where a specific movie or series is streaming across fragmented platforms can be frustrating. Lekulu Entertainment aggregates rich media metadata, trailers, cast details, and streaming provider availability into a fast, responsive interface.",
    challenges: [
      "Normalizing and caching high-volume metadata from TMDB API without slowing down browse and search views.",
      "Designing an intuitive discovery layout for movies, TV shows, and documentaries across mobile and desktop viewports.",
      "Managing user watchlists and custom collections backed by MongoDB and Express.",
    ],
    solutions: [
      "Built a clean Express.js backend proxy and persistence layer with MongoDB for user data and curated lists.",
      "Implemented responsive card grids, category filters, and debounced search in React + Tailwind CSS.",
      "Structured reusable media detail views with trailer previews and provider badges.",
    ],
    outcomes: [
      "Fast, responsive media browsing experience deployed on Netlify.",
      "Clean separation between external API integration and application state.",
    ],
    technologies: ["React", "Express.js", "MongoDB", "Tailwind CSS", "TMDB API"],
    liveUrl: "https://lekulumovies.netlify.app",
    githubUrl: "https://github.com/abodaa",
  },
  {
    slug: "limad-habits-tracker",
    title: "Limad | ልማድ",
    subtitle: "Full-stack personal habits tracking web app",
    category: "Full-Stack",
    featured: true,
    year: "2023",
    role: "Full-Stack Developer",
    image: "/images/Limad.png",
    description:
      "A straightforward full-stack habit tracker developed with Express.js, MongoDB, React.js, and vanilla CSS to help users monitor daily progress and stay motivated.",
    overview:
      "Limad (ልማድ, meaning 'habit' in Amharic) was built as a focused, distraction-free companion for daily habit formation. Users can create habits, log daily completions, and visualize streaks over time.",
    challenges: [
      "Designing a lightweight REST API for habit CRUD operations and daily streak tracking.",
      "Keeping the UI uncluttered and encouraging so daily check-ins take seconds.",
    ],
    solutions: [
      "Developed a dedicated RESTful backend API (Limad-habits-tracker-API) with Express.js and MongoDB.",
      "Built an interactive React frontend with clear progress indicators and responsive layouts.",
    ],
    outcomes: [
      "End-to-end MERN application demonstrating clean API design and state synchronization.",
      "Deployed live on Netlify with open-source backend repository on GitHub.",
    ],
    technologies: ["React", "Express.js", "MongoDB", "Node.js", "CSS"],
    liveUrl: "https://limad.netlify.app",
    githubUrl: "https://github.com/abodaa/Limad-habits-tracker-API.git",
  },
  {
    slug: "akkoo-coffee",
    title: "Akkoo Coffee",
    subtitle: "Modern UI/UX redesign of Akkoo Coffee's web presence",
    category: "UI/UX Redesign",
    featured: true,
    year: "2023",
    role: "Frontend Developer & UI Designer",
    image: "/images/Akkoo.png",
    description:
      "A non-commissioned redesign for one of Ethiopia's renowned restaurant and coffee shops, built with React.js, Tailwind CSS, and Framer Motion for enhanced visual appeal.",
    overview:
      "Akkoo Coffee is a beloved Ethiopian restaurant and coffee brand. This project reimagined their existing web presence with warm visual storytelling, smooth motion choreography, and a mobile-first layout that scales easily for future ordering or reservation features.",
    challenges: [
      "Translating the warmth and cultural identity of an Ethiopian coffee house into a contemporary web aesthetic.",
      "Adding fluid animations without compromising page load speed or mobile responsiveness.",
    ],
    solutions: [
      "Used Tailwind CSS for a consistent, responsive design system and Framer Motion for subtle scroll and hover transitions.",
      "Architected modular sections (hero, menu highlights, story, location) so new interactive features can be plugged in effortlessly.",
    ],
    outcomes: [
      "Significantly elevated visual polish and mobile usability compared to the legacy site.",
      "Clean, extensible React component architecture.",
    ],
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://akkoocoffee.netlify.app",
    githubUrl: "https://github.com/abodaa/akkooCoffee",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "kifiya-qa",
    role: "QA Engineer",
    company: "Kifiya Financial Technology",
    location: "Addis Ababa, Ethiopia",
    period: "September 2026 – Present",
    type: "Full-time",
    domain: "QA",
    flagship: "Financial Technology Systems",
    summary:
      "Designing and automating functional, non-functional, regression, and UAT test suites to safeguard financial technology releases.",
    highlights: [
      "Design, review, and execute test cases to validate functional and non-functional requirements.",
      "Identify, document, and track defects, ensuring timely resolution and proper root cause analysis (RCA).",
      "Collaborate with developers and stakeholders to ensure product quality, test coverage, and release readiness.",
      "Perform regression, integration, and user acceptance testing (UAT) to ensure system stability and reliability.",
      "Automate critical regression and smoke test cases using Playwright and Postman to improve release efficiency and reduce manual effort.",
    ],
    stack: ["Playwright", "Postman", "Regression", "Integration Testing", "UAT", "RCA"],
  },
  {
    id: "ablaze-qa",
    role: "QA Engineer",
    company: "Ablaze Labs",
    location: "Remote",
    period: "August 2026 – Present",
    type: "Remote",
    domain: "QA",
    summary:
      "Ensuring release readiness and high test coverage across remote engineering teams through structured test execution and defect analysis.",
    highlights: [
      "Design, review, and execute test cases to validate functional and non-functional requirements.",
      "Identify, document, and track defects, ensuring timely resolution and proper root cause analysis.",
      "Collaborate with developers and stakeholders to ensure product quality, test coverage, and release readiness.",
    ],
    stack: ["Test Design", "Defect Tracking", "RCA", "Remote QA", "Release Readiness"],
  },
  {
    id: "eaglelion-senior-qa",
    role: "Senior QA Engineer",
    company: "EagleLion System Technology",
    location: "Addis Ababa, Ethiopia",
    period: "March 2025 – September 2026",
    type: "Full-time",
    domain: "QA",
    flagship: "Dashen Bank Super App",
    summary:
      "Led end-to-end QA activities and mentored a 12-engineer QA team for the Dashen Bank Super App across Web, USSD, and Mobile platforms.",
    highlights: [
      "Led end-to-end QA for the Dashen Bank Super App, a large-scale enterprise banking application across Web, USSD, and Mobile.",
      "Coordinated and mentored a team of 12 QA engineers across multiple modules, ensuring task allocation, performance tracking, and quality delivery.",
      "Defined and implemented the overall test strategy, test plans, scope, and quality standards aligned with business and regulatory requirements.",
      "Managed full regression cycles, release validation, and provided final go-live sign-off for production deployments.",
      "Conducted cross-platform mobile testing on Android and iOS devices and led API/backend validation using Postman.",
      "Automated critical regression and smoke test cases using Playwright and Postman.",
      "Tracked defects using Jira, Redmine, and TestLink; drove defect triage meetings and established QA metrics (defect leakage, test coverage, pass rate, regression stability).",
      "Ensured compliance with banking security, performance, and audit standards while supporting UAT cycles with business users.",
    ],
    stack: [
      "Playwright",
      "Postman",
      "Jira",
      "Redmine",
      "TestLink",
      "Android & iOS",
      "USSD",
      "QA Metrics",
    ],
  },
  {
    id: "zare-qa",
    role: "Quality Assurance Specialist",
    company: "Zare Innovations LLC",
    location: "Remote",
    period: "January 2026 – March 2026",
    type: "Remote",
    domain: "QA",
    flagship: "Womentor Africa Web App",
    summary:
      "Executed functional, regression, integration, and UAT cycles for the AI-powered Womentor Africa mentorship matching web app.",
    highlights: [
      "Designed, reviewed, and executed test cases to validate functional and non-functional requirements.",
      "Identified, documented, and tracked defects with root cause analysis.",
      "Performed regression, integration, and user acceptance testing to ensure system stability and release readiness.",
    ],
    stack: ["Web QA", "Integration Testing", "Regression", "UAT", "RCA"],
  },
  {
    id: "safaricom-lead-qa",
    role: "Lead QA Engineer",
    company: "Safaricom Telecommunications Ethiopia (Partnership with Gebeya Inc)",
    location: "Addis Ababa, Ethiopia",
    period: "May 2022 – March 2025",
    type: "Full-time",
    domain: "QA",
    flagship: "M-PESA Ethiopia",
    summary:
      "Led end-to-end QA for the M-PESA digital payments platform across Web, USSD, and Mobile channels in a regulated fintech environment.",
    highlights: [
      "Led end-to-end QA for M-PESA Ethiopia across wallets, P2P transfers, B2B transfers, and merchant payments.",
      "Implemented risk-based testing strategies, strengthened regression governance, and enhanced API validation for critical financial flows.",
      "Strengthened API and integration testing using Postman to catch transaction reconciliation issues prior to production.",
      "Established QA dashboards and quality metrics reporting (defect density, leakage trends, test coverage, MTTR) for data-driven release decisions.",
      "Led cross-platform mobile validation across Android, iOS, and HarmonyOS, plus localization validation in Amharic and Afaan Oromo.",
      "Facilitated defect triage meetings with third-party vendors and in-house development teams; ensured adherence to financial security and audit compliance.",
    ],
    stack: [
      "Postman",
      "API Testing",
      "Android / iOS / HarmonyOS",
      "USSD",
      "Risk-Based Testing",
      "MTTR & QA Metrics",
    ],
  },
  {
    id: "freelance-dev",
    role: "Web Developer",
    company: "Freelance | Hobby",
    location: "Addis Ababa, Ethiopia",
    period: "July 2020 – Present",
    type: "Freelance",
    domain: "Development",
    summary:
      "Designing and developing responsive, high-performance web applications using the MERN stack, Next.js, TypeScript, and CI/CD workflows.",
    highlights: [
      "Conducted detailed analysis of client and business requirements, collaborating with stakeholders to define product goals and prioritize features.",
      "Designed and developed responsive web applications using MongoDB, Express.js, React.js, Node.js, Next.js, HTML, CSS, Tailwind CSS, and CMS tools.",
      "Performed comprehensive end-to-end and system integration testing (SIT), reproducing, fixing, and retesting bugs.",
      "Built and maintained CI/CD pipelines, managed version control with Git and GitHub Actions, and coordinated frontend/backend deployments.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "GitHub Actions",
      "WordPress",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "QA & Test Automation",
    description:
      "Enterprise test strategy, API validation, and browser automation for fintech & banking systems.",
    items: [
      { name: "Test Strategy, UAT & Regression", level: 96 },
      { name: "Postman (API & Integration Testing)", level: 95 },
      { name: "Playwright & Cucumber Automation", level: 90 },
      { name: "Jira, Redmine & TestLink", level: 94 },
    ],
  },
  {
    title: "Frontend Engineering",
    description:
      "Building fast, responsive, accessible web interfaces with modern React & Next.js.",
    items: [
      { name: "JavaScript (ES6+) & TypeScript", level: 90 },
      { name: "React.js & Next.js", level: 90 },
      { name: "HTML5, CSS3 & Tailwind CSS", level: 94 },
      { name: "Framer Motion & Figma", level: 84 },
    ],
  },
  {
    title: "Backend, Databases & Cloud",
    description:
      "RESTful APIs, MongoDB data modeling, CI/CD pipelines, and Azure fundamentals.",
    items: [
      { name: "Node.js & Express.js", level: 85 },
      { name: "MongoDB", level: 84 },
      { name: "Git & GitHub Actions CI/CD", level: 88 },
      { name: "Microsoft Azure", level: 82 },
    ],
  },
  {
    title: "CMS & Cross-Platform",
    description:
      "Multi-platform device validation and content management ecosystems.",
    items: [
      { name: "Android, iOS & HarmonyOS QA", level: 92 },
      { name: "USSD & Mobile Banking Flows", level: 94 },
      { name: "WordPress / CMS Platforms", level: 86 },
    ],
  },
];

export const services: ServiceItem[] = [
  {
    id: "qa-engineering",
    title: "QA Leadership & Test Automation",
    tagline: "Fintech-grade quality assurance from strategy to go-live",
    description:
      "Structured quality assurance backed by leadership on M-PESA Ethiopia and the Dashen Bank Super App—combining test strategy, Postman API validation, and Playwright automation.",
    deliverables: [
      "End-to-end test strategy, test plans & release sign-off",
      "Playwright & Postman automated regression & smoke suites",
      "Cross-platform mobile (Android, iOS, HarmonyOS) & USSD validation",
      "QA metrics dashboards (defect leakage, MTTR, coverage)",
    ],
    idealFor: "Fintech platforms, banking super apps, and fast-shipping product teams.",
    icon: "shield",
  },
  {
    id: "fullstack-web",
    title: "Full-Stack Web Development",
    tagline: "Modern, scalable web apps from idea to deployment",
    description:
      "End-to-end development of responsive web applications using Next.js, React, TypeScript, Node.js, Express, and MongoDB—engineered with built-in CI/CD and testing.",
    deliverables: [
      "Custom React / Next.js web applications",
      "REST APIs and MongoDB database architecture",
      "Responsive UI with Tailwind CSS & Framer Motion",
      "GitHub Actions CI/CD, SEO metadata, and deployment",
    ],
    idealFor: "Startups, growing businesses, and founders launching new digital products.",
    icon: "code",
  },
  {
    id: "ui-redesign",
    title: "Website Redesign & Modernization",
    tagline: "Transform outdated sites into standout brand experiences",
    description:
      "Refreshing legacy websites with contemporary typography, fluid motion, mobile-first layouts, and cleaner information architecture.",
    deliverables: [
      "UI/UX audit and modern visual redesign",
      "Migration from legacy templates to React / Next.js",
      "Smooth micro-interactions with Framer Motion",
      "Core Web Vitals & mobile responsiveness improvements",
    ],
    idealFor: "Restaurants, local brands, and companies outgrowing their first website.",
    icon: "sparkles",
  },
  {
    id: "cms-solutions",
    title: "CMS & Business Websites",
    tagline: "Manageable, reliable websites tailored to your team",
    description:
      "Custom WordPress and CMS setups that empower non-technical teams to publish content effortlessly without sacrificing design quality.",
    deliverables: [
      "Custom theme setup & responsive styling",
      "Plugin configuration, security & speed optimization",
      "Content structure & editor training",
    ],
    idealFor: "Organizations, portfolios, and businesses needing self-managed content.",
    icon: "layers",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "qa-lessons-from-fintech-mpesa",
    title: "Lessons from Leading QA on High-Stakes Fintech Apps",
    excerpt:
      "How risk-based testing, Postman API validation, and cross-platform checks keep M-PESA and banking super apps reliable at scale.",
    date: "November 2026",
    readingTime: "5 min read",
    tags: ["QA Engineering", "Fintech", "Postman"],
    content: [
      {
        paragraphs: [
          "Testing financial applications is fundamentally different from testing standard content websites. When real transactions, P2P/B2B wallets, USSD channels, and regulatory audits are on the line, a missed edge case directly impacts user trust.",
          "Leading QA on Safaricom's M-PESA Ethiopia platform and the Dashen Bank Super App taught me that great QA is not a final gate at the end of a sprint—it is a data-driven discipline spanning strategy, automation, and cross-team triage.",
        ],
      },
      {
        heading: "1. Validate Customer Journeys Across Every Channel",
        paragraphs: [
          "In enterprise banking and mobile money, users move seamlessly between Mobile Apps (Android, iOS, HarmonyOS), Web portals, and USSD. Mapping test cases directly to end-to-end customer journeys exposes reconciliation and integration gaps early.",
        ],
        bullets: [
          "Pair Playwright UI regression checks with Postman API collections for every critical transaction endpoint.",
          "Track actionable QA metrics—defect leakage, pass rate, test coverage, and MTTR—to guide go-live sign-off.",
          "Include localization verification (Amharic and Afaan Oromo) as a first-class release criterion.",
        ],
      },
      {
        heading: "2. Drive Clear Defect Triage & Root Cause Analysis",
        paragraphs: [
          "A great bug report eliminates back-and-forth. Including exact environment details, API payloads, severity classification, and clear reproduction steps accelerates resolution across in-house and third-party vendor teams.",
        ],
      },
    ],
  },
  {
    slug: "why-i-moved-from-cra-to-nextjs",
    title: "Modernizing a Developer Portfolio: From Create React App to Next.js",
    excerpt:
      "Why migrating to Next.js App Router, TypeScript, and Tailwind CSS improves performance, SEO, and long-term maintainability.",
    date: "October 2026",
    readingTime: "4 min read",
    tags: ["Next.js", "TypeScript", "Web Performance"],
    content: [
      {
        paragraphs: [
          "My original portfolio was built with Create React App, React Router, and custom SCSS. While it served me well, modern web standards have moved toward server-first rendering, built-in optimization, and cleaner design systems.",
        ],
      },
      {
        heading: "Key Improvements in the Rebuild",
        paragraphs: [
          "Moving to Next.js App Router with TypeScript and Tailwind CSS unlocked several immediate benefits:",
        ],
        bullets: [
          "File-based routing and dynamic case-study pages (/projects/[slug]) without boilerplate.",
          "Built-in SEO metadata, sitemap, and OpenGraph support out of the box.",
          "Faster styling iteration and consistent dark/light theme tokens with Tailwind CSS.",
          "A unified data layer so projects, experience, and articles stay easy to update.",
        ],
      },
    ],
  },
  {
    slug: "bridging-frontend-dev-and-qa",
    title: "Why Every Frontend Developer Benefits from a QA Mindset",
    excerpt:
      "Understanding regression testing, Playwright automation, and API contracts makes you a faster, more reliable web developer.",
    date: "September 2026",
    readingTime: "4 min read",
    tags: ["Frontend", "Engineering Culture", "Quality"],
    content: [
      {
        paragraphs: [
          "Wearing both the Web Developer and Senior QA Engineer hats has shaped how I write every line of UI code. When you have spent years reproducing subtle bugs in production-bound apps, you naturally start designing defensively.",
          "Before shipping a feature, I always ask: what happens on a slow network, an empty state, a narrow mobile viewport, or an unexpected API response? Answering those questions during development saves hours during testing.",
        ],
      },
    ],
  },
];
