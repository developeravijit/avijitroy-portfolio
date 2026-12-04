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
  { label: "Experience", href: "#experience" },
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
      "Docker, Nginx, Linux",
      "AWS EC2, S3",
      "GitHub Actions CI/CD",
      "Structured logging, health checks",
    ],
  },
  {
    endpoint: "GET /quality",
    title: "Quality",
    items: [
      "Jest, Supertest",
      "Joi / Zod request validation",
      "Postman collections",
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

export const projects = [
  {
    route: "POST /orders",
    status: "201",
    title: "Order management API",
    summary:
      "Inventory-safe checkout service. Stock updates run inside MySQL transactions and order endpoints accept idempotency keys, so a retried request never creates a second order.",
    result:
      "Result: list queries [X]% faster after composite indexes and Redis caching.",
    tags: ["Node.js", "Express", "MySQL", "Redis"],
    links: [
      { label: "Source", href: "https://github.com/your-handle/order-api" },
      { label: "API docs", href: "https://your-domain.com/order-api-docs" },
    ],
  },
  {
    route: "WS /notifications",
    status: "101",
    title: "Real-time notification service",
    summary:
      "Pushes events to web clients over Socket.IO and falls back to email through a BullMQ queue with retries and a dead-letter list for failed jobs.",
    result:
      "Result: handles [X] concurrent connections on a single [instance size] node.",
    tags: ["Node.js", "Socket.IO", "MongoDB", "BullMQ"],
    links: [
      {
        label: "Source",
        href: "https://github.com/your-handle/notification-service",
      },
      { label: "API docs", href: "https://your-domain.com/notifications-docs" },
    ],
  },
  {
    route: "POST /auth/refresh",
    status: "200",
    title: "Multi-tenant SaaS backend",
    summary:
      "Tenant-scoped data in MongoDB, refresh token rotation, role-based permissions and aggregation pipelines that power per-tenant usage reports.",
    result:
      "Result: [X]% test coverage, zero cross-tenant reads in [N] security test cases.",
    tags: ["Node.js", "Express", "MongoDB", "Docker"],
    links: [
      { label: "Source", href: "https://github.com/your-handle/saas-backend" },
      { label: "API docs", href: "https://your-domain.com/saas-docs" },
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
