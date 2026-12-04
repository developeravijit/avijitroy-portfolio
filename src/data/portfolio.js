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
  "Vlidation",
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
    company: "Company Name · City",
    period: "MM/YYYY to Present",
    title: "Backend Developer",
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

export const education = [
  {
    period: "YYYY to YYYY",
    title: "B.Tech, Computer Science",
    place: "University Name",
  },
  {
    period: "YYYY",
    title: "MongoDB Associate Developer",
    place: "Add your certificate if you hold one",
  },
];

export const contact = {
  email: "your.email@example.com",
  phone: "+91 00000 00000",
  github: {
    label: "github.com/your-handle",
    href: "https://github.com/your-handle",
  },
  linkedin: {
    label: "linkedin.com/in/your-handle",
    href: "https://www.linkedin.com/in/your-handle",
  },
};
