# Avijit Roy | Full-Stack Developer Portfolio

\<p align="center">
&#x20; \<h3 align="center">Backend Developer | Node.js | Express.js | MongoDB | React.js\</h3>
&#x20; \<p align="center">
&#x20;   A personal portfolio with an interactive frontend and a planned backend-powered admin dashboard for dynamic content management.
&#x20; \</p>
\</p>

---

## About the Project

This is my personal developer portfolio, built to showcase my technical skills, development projects, professional experience, and educational background.

The project is designed to go beyond a traditional static portfolio. I am extending it into a full-stack portfolio management system with a dedicated admin dashboard.

The public-facing website allows visitors and recruiters to explore my professional profile, while the admin dashboard will provide a secure interface to manage portfolio content dynamically.

The goal is to build a maintainable application where portfolio information can be updated directly through an admin interface without manually modifying frontend source code.

## Project Overview

The application is divided into two major modules:

### 1. Public Portfolio (Frontend)

The public portfolio is accessible to everyone.

Features include:

- Personal introduction and professional profile.
- Technical skills and technology stack.
- Development projects and their descriptions.
- Professional experience.
- Educational background.
- Contact information and social links.
- Interactive UI with GSAP animations.
- Responsive design for different screen sizes.

### 2. Admin Dashboard (Backend Integration)

The admin dashboard will be accessible only to authenticated administrators.

A dedicated Dashboard button on the public portfolio will redirect to the admin login/dashboard area.

**Planned Dashboard Features:**

| Module                | Functionality                  |
| --------------------- | ------------------------------ |
| Admin Authentication  | Secure administrator login     |
| Project Management    | Add new projects               |
| Project Management    | Edit existing projects         |
| Project Management    | Delete projects                |
| Experience Management | Add professional experience    |
| Experience Management | Edit professional experience   |
| Experience Management | Delete professional experience |

**Access Control:**

- Only authenticated administrators can access the dashboard.
- Public visitors cannot access administrative features.
- Protected backend APIs will validate administrator permissions.
- Unauthenticated users will be redirected to the admin login page.

## Technology Stack

### Frontend Technologies

| Technology         | Purpose                                 |
| ------------------ | --------------------------------------- |
| React 18           | Component-based user interface          |
| JavaScript (ES6+)  | Application logic and interactivity     |
| Vite               | Development server and production build |
| HTML5              | Web page structure                      |
| CSS3               | Styling, layouts, and responsive design |
| GSAP               | Animations and transitions              |
| GSAP ScrollTrigger | Scroll-based animations                 |
| @gsap/react        | GSAP integration with React             |
| Git & GitHub       | Version control                         |

### Backend Technologies

| Technology | Purpose                                      |
| ---------- | -------------------------------------------- |
| Node.js    | Server-side JavaScript runtime               |
| Express.js | Backend framework and REST API development   |
| MongoDB    | Database for storing portfolio information   |
| Mongoose   | MongoDB schema modelling and data management |
| JWT        | Authentication and protected API access      |
| bcrypt     | Secure password hashing                      |
| REST API   | Communication between frontend and backend   |

*Note: The backend stack represents the planned implementation. Backend functionality will be added as development progresses.*

## System Architecture

The application will follow a client-server architecture.

```text
                 PUBLIC VISITORS
                       |
                       v
              REACT PORTFOLIO
                       |
          +------------+------------+
          |            |            |
          v            v            v
        Skills       Projects    Experience
                       |
                       |
                 DASHBOARD BUTTON
                       |
                       v
                 ADMIN LOGIN
                       |
                Authentication
                       |
                       v
                ADMIN DASHBOARD
                       |
             Protected REST APIs
                       |
                       v
                 EXPRESS SERVER
                       |
                       v
                   MONGODB
                       |
          +------------+------------+
          |                         |
          v                         v
    Project Collection      Experience Collection
          |                         |
          +------------+------------+
                       |
                       v
               Updated Portfolio
```

### How It Works

1. Visitors open the public portfolio and explore the available information.
2. The portfolio fetches project and experience information from the backend.
3. The Dashboard button provides access to the admin login page.
4. The administrator authenticates before accessing dashboard functionality.
5. The dashboard communicates with protected REST APIs.
6. The backend validates authentication and authorization before processing requests.
7. Changes are stored in MongoDB and reflected on the public portfolio.

## Key Technical Concepts

The project will demonstrate practical implementation of the following concepts:

- **Component-Based Architecture:** Building reusable React components.
- **RESTful API Development:** Creating structured API endpoints for portfolio management.
- **CRUD Operations:** Implementing Create, Read, Update, and Delete functionality.
- **Authentication & Authorization:** Restricting dashboard access to authenticated administrators.
- **Database Management:** Storing and retrieving project and experience information using MongoDB.
- **Protected Routes:** Securing frontend dashboard routes and backend API endpoints.
- **Client-Server Communication:** Connecting React with Express APIs.
- **Animation Management:** Integrating GSAP with React.
- **Dynamic Content Rendering:** Displaying portfolio information directly from database records.

## Project Structure

### Current Frontend Structure

```text
avijitroy-portfolio/
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── RequestPath/
│   │   ├── Stack/
│   │   ├── Experience/
│   │   ├── Projects/
│   │   ├── Education/
│   │   ├── Contact/
│   │   └── Footer/
│   │
│   ├── data/
│   │   └── portfolio.js
│   │
│   ├── hooks/
│   │   └── useReveal.js
│   │
│   ├── lib/
│   │   └── gsap.js
│   │
│   ├── styles/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### Planned Backend Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── adminController.js
│   ├── projectController.js
│   └── experienceController.js
│
├── models/
│   ├── Admin.js
│   ├── Project.js
│   └── Experience.js
│
├── routes/
│   ├── adminRoutes.js
│   ├── projectRoutes.js
│   └── experienceRoutes.js
│
├── middleware/
│   └── authMiddleware.js
│
├── utils/
│
├── .env
├── server.js
└── package.json
```

*The backend directory represents the proposed structure and will be updated as implementation progresses.*

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- MongoDB (when running the backend)

### Frontend Installation

**1. Clone the repository**

```bash
git clone https://github.com/developeravijit/avijitroy-portfolio.git
```

**2. Navigate to the project directory**

```bash
cd avijitroy-portfolio
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Extra Feature Development

The following features are planned for upcoming development:

- [ ] Backend integration using Node.js and Express.js.
- [ ] MongoDB database integration.
- [ ] Secure admin login and authentication.
- [ ] Protected admin dashboard.
- [ ] Add, edit, and delete projects.
- [ ] Add, edit, and delete professional experience.
- [ ] Dynamic project and experience management through REST APIs.
- [ ] Connect public portfolio sections with database records.
- [ ] Production deployment of frontend and backend.

## Learning Objectives

This project is an opportunity to demonstrate and improve my understanding of:

- Full-stack application development.
- React frontend architecture.
- Node.js and Express backend development.
- RESTful API design.
- MongoDB database modelling.
- Authentication and authorization.
- CRUD operations.
- Secure API development.
- Frontend and backend integration.
- Real-world application architecture.

## Connect With Me

I am a Backend Developer specializing in Node.js and Express.js, interested in developing scalable applications, RESTful APIs, database-driven systems, and secure backend architectures.

I am open to Backend Developer opportunities, technical collaborations, and learning new technologies.

**Avijit Roy**

Backend Developer | Node.js

- GitHub: [https://github.com/developeravijit](https://github.com/developeravijit)
- Email: [roysidharth1996@gmail.com](mailto\:roysidharth1996@gmail.com)
- Call: [8910806300] (tel\:8910806300)

---

\<p align="center">
&#x20; \<strong>Built with React, JavaScript, and a passion for backend development.\</strong>
\</p>
