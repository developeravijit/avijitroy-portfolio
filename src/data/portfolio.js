export const profile = {
  name: "Avijit Roy",
  handle: "avijit-roy",
  role: "Backend Developer (Node.JS)",
  location: "Kolkata, India",
  yearsExperience: "1",
  openToWork: true,
  contact: "8910806300",
  email: "roysidharth1996@gmail.com",
  lead: "I design and ship REST services in Node.js and Express, backed by MongoDB and MySQL. I care about clean schemas, indexed queries, predictable error handling and endpoints another team can pick up without a call.",
};

export const skills = {
  frontend: ["HTML, CSS, Bootstrap, TailwindCSS"],
  backend: ["Node.js, Express.js"],
  database: ["MongoDB, Mongoose, MySQL"],
  authentication: ["jwt, bcrypt"],
  tools: ["Git & Github, Postman, Swagger, MongoDB Compass, VS Code"],
};

export const navLinks = [
  { label: "Stack", href: "#stack" },
  // { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const requestPath = [
  "Request",
  "Validation",
  "Authentication / Middleware",
  "Rate limit + JWT",
  "Express routes",
  "Service Logic",
  "Redis cache",
  "MongoDB / MySQL",
  "Response",
];

export const skillGroups = [
  {
    endpoint: "GET /runtime",
    title: "APIs and runtime",
    items: [
      "Node.js, Express",
      "REST design, OpenAPI docs",
      "JWT, refresh tokens, RBAC",
      "WebSockets, background jobs",
    ],
  },
  {
    endpoint: "GET /databases",
    title: "Data layer",
    items: [
      "MongoDB, Mongoose, aggregation pipelines",
      "MySQL, joins, indexes, transactions",
      "Redis caching and queues",
      "Schema design and migrations",
    ],
  },
  {
    endpoint: "GET /infra",
    title: "Deploy and operate",
    items: [
      "Docker",
      "GitHub Actions CI/CD",
      "Structured logging, health checks",
    ],
  },
  {
    endpoint: "GET /quality",
    title: "Quality",
    items: [
      "Jest, Supertest",
      "Joi / express validation",
      "Postman collections",
      "Swagger preview",
      "Code review, Git workflow",
    ],
  },
];

export const experience = [
  {
    company: "Ada Software",
    period: "12/2026 to Present",
    title: "Software Developer",
    points: [
      "Built and maintained Express services for [product area], serving [X] requests per day.",
      "Moved slow MySQL reports onto indexed queries and a Redis cache, cutting response time by [X]%.",
      "Added JWT auth with role-based access across [X] internal and customer-facing APIs.",
    ],
  },
  {
    company: "Previous Company · City",
    period: "MM/YYYY to MM/YYYY",
    title: "Junior Backend Developer",
    points: [
      "Designed MongoDB schemas and aggregation pipelines for [feature] reporting.",
      "Wrote Jest and Supertest suites that took API test coverage from [X]% to [Y]%.",
      "Containerised services with Docker and set up GitHub Actions deploys.",
    ],
  },
];

export const backendWork = [
  {
    route: "Ecommerce",
    status: "201",
    title: "Poeme Perfumery Full Stack",
    summary:
      "The application combines a customer storefront, seller management workspace, administrator dashboard, REST APIs, Razorpay payments, Cloudinary media management, CSV-based product import, real-time communication infrastructure, and an AI-powered POÈME support chatbot.",
    result:
      "POÈME Perfumery is a full-stack, multi-vendor perfume e-commerce platform with a clear separation between customers, sellers and administrators.",
    tags: ["Node.js", "Express", "MongoDB", "Socket.IO", "Razorpay", "Swagger"],
    links: [
      {
        label: "Github",
        href: "https://github.com/developeravijit/poeme-perfumery",
      },
      {
        label: "Live",
        href: "https://poeme-perfumery.onrender.com/poeme-perfumery/home",
      },
      {
        label: "Swagger",
        href: "https://poeme-perfumery.onrender.com/poeme-perfumery/swagger",
      },
    ],
  },
  {
    route: "Ticket Booking",
    status: "101",
    title: "Movie Ticket Booking API",
    summary:
      "Movie Ticket Booking API is a backend application designed to manage the complete movie ticket booking workflow through RESTful APIs.",
    result:
      "It is particularly useful for demonstrating experience with Node.js backend development, Express.js, MongoDB, authentication, API architecture, database relationships, and real-world booking logic.",
    tags: ["Node.js", "Express", "MongoDB", "Swagger"],
    links: [
      {
        label: "Github",
        href: "https://github.com/developeravijit/movieTicketAPI",
      },
      { label: "Swagger", href: "https://movieticketapi.onrender.com/" },
    ],
  },
  {
    route: "Job Portal System",
    status: "200",
    title: "Job Portal Management System",
    summary:
      "The application provides separate dashboards for Candidates, Employers, and Administrators, allowing each user to perform role-specific operations securely.",
    result:
      "This project demonstrates practical backend development concepts including authentication, authorization, REST API design, database relationships, file uploads, email services, security best practices, and dashboard development.",
    tags: ["Node.js", "Express", "MongoDB", "swagger", "EJS", "Cloudinary"],
    links: [
      {
        label: "Github",
        href: "https://github.com/developeravijit/job_portal",
      },
      { label: "Live", href: "https://job-portal-a942.onrender.com/" },
      {
        label: "Swagger",
        href: "https://job-portal-a942.onrender.com/swagger",
      },
    ],
  },
];
export const frontendWork = [
  {
    route: "Indigalm",
    status: "201",
    title: "IndiGlam – Modern Jewellery E-Commerce Website",
    summary:
      "IndiGlam is a premium UI concept for a jewellery e-commerce website built with a clean dark theme. The project focuses on smooth animations, luxury branding, refined typography, and a responsive layout that works across all screen sizes.",
    result:
      "Responsive layout across all devices Smooth hover animations Wishlist (heart toggle) Add to cart interaction with popup Swiper sliders for collections Animated loading screen Gradient typography Multiple section layouts (Festive, Party, Aesthetic, Personalized) Clean folder structure",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: [
      {
        label: "Github",
        href: "https://github.com/developeravijit/indiglam",
      },
      {
        label: "Live",
        href: "https://indiglam.vercel.app/",
      },
      {
        label: "Swagger",
        href: "https://poeme-perfumery.onrender.com/poeme-perfumery/swagger",
      },
    ],
  },
  {
    route: "macOS Portfolio",
    status: "101",
    title: "macOS Style Portfolio",
    summary:
      "This portfolio takes the familiar feel of a computer desktop and turns it into a way to explore a developer’s work. Open the app-style windows to browse projects, skills, articles, photos, a résumé, and contact links.",
    result:
      "The project includes Vercel and GitHub Pages configuration. Vite uses the root path on Vercel and the /macos-portfolio/ base path for GitHub Pages. The npm run deploy command publishes the built dist/ folder to GitHub Pages.",
    tags: ["React", "TailwindCSS", "Gsap"],
    links: [
      {
        label: "Github",
        href: "https://github.com/developeravijit/macos-portfolio",
      },
      { label: "Live", href: "https://avijit-macos-portfolio.vercel.app/" },
    ],
  },
  {
    route: "FITIN",
    status: "200",
    title: "GYM & FITNESS Website",
    summary:
      "A bold, responsive fitness website concept for exploring workouts, coaches, and membership plans.",
    result:
      "The project loads its display fonts and several libraries from public CDNs, so an internet connection is needed for all fonts, icons, and interactions to load. 🚀 View it on your computer This is a static website. It has no package installation or build step.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: [
      {
        label: "Github",
        href: "https://github.com/developeravijit/gym-fitness",
      },
      { label: "Live", href: "https://fitin-fitness.vercel.app/" },
    ],
  },
];

export const education = [
  {
    period: "2016 to 2019",
    title: "BBA(H)",
    place: "Techno India",
  },
  {
    period: "2025 to 2026",
    title: "Backend Developer (Node.JS)",
    place: "Webskitters Academy",
  },
];

export const contact = {
  email: "roysidharth1996@gmail.com",
  phone: "+91 89108 06300",
  github: {
    label: "github.com/developeravijit",
    href: "https://github.com/developeravijit",
  },
  linkedin: {
    label: "avijit-roy-22a21a164",
    href: "https://www.linkedin.com/in/avijit-roy-22a21a164",
  },
};
