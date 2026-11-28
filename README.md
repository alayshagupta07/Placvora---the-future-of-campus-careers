# 💜 PLACVORA
### The Future of Campus Careers

<p align="center">
  <strong>Bridging the Gap Between Talent and Opportunity</strong>
</p>

<p align="center">
  A Smart Campus Placement & Recruitment Management System
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-Academic%20Capstone-8B5CF6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
</p>

---

## 🎓 Project Information

| Detail | Information |
|:---|:---|
| **Project Name** | Placvora – The Future of Campus Careers |
| **Developed By** | Alaysha Gupta |
| **Roll Number** | 2501010113 |
| **Degree** | B.Tech |
| **Department** | Computer Science & Engineering (Core) |
| **Section** | A |
| **Project Type** | Capstone Project |

---

## 🌟 About The Project

**Placvora** is a web-based Campus Placement and Recruitment Management System developed to simplify and digitize the campus recruitment process.

Traditional placement activities often involve multiple platforms, manual coordination, scattered student records, and time-consuming communication between students, recruiters, and placement officers.

Placvora brings all these activities together into one centralized platform.

It creates a common digital environment where:

- Students can discover job opportunities and track their applications.
- Recruiters can publish job openings, manage applicants, and schedule interviews.
- Training & Placement Officers can monitor placement activities and access centralized reports.

**Our Vision:** To make campus recruitment smarter, simpler, more transparent, and more organized.

---

## ✨ Core Features

### 🎓 01. Student Portal

A dedicated space for students to manage their placement journey.

- Secure student registration and login.
- Personalized student dashboard.
- Explore available job opportunities.
- Apply for active placement drives.
- Track application status.
- View shortlisted and rejected applications.
- Check scheduled interviews and interview details.

### 🏢 02. Recruiter Portal

A recruitment management workspace for companies and hiring teams.

- Recruiter registration and login.
- Personalized recruiter dashboard.
- Create and publish job openings.
- Manage existing job postings.
- View student applications.
- Shortlist or reject applicants.
- Schedule candidate interviews.
- View scheduled interview details.

### 🛡️ 03. TPO / Administrator Portal

A centralized administrative dashboard for placement monitoring.

- Secure TPO authentication.
- Overview of placement activities.
- Monitor registered students.
- View registered companies and recruiters.
- Track placement drives and job postings.
- Monitor scheduled interviews.
- Access placement reports.
- Search and refresh dashboard information.

---

## 🔄 How Placvora Works

```text
              PLACVORA PLATFORM
                     |
        +------------+------------+
        |            |            |
     STUDENT      RECRUITER       TPO
        |            |            |
   Explore Jobs   Post Jobs    Monitor Data
        |            |            |
   Apply for Job  View Applicants Reports
        |            |            |
   Track Status   Shortlist     Placement
        |            |          Overview
        +------------+------------+
                     |
              INTERVIEW PROCESS
                     |
            Interview Scheduling
                     |
             Student Notification
              Through Dashboard
```

---

## 🧰 Technology Stack

Placvora uses modern web technologies to provide a full-stack application.

| Technology | Application |
|:---|:---|
| React.js | Interactive frontend |
| Vite | Frontend development and build tool |
| CSS | User interface styling |
| Lucide React | Interface icons |
| Node.js | Server-side runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JSON Web Token (JWT) | Authentication |
| bcryptjs | Password hashing |

---

## 🏗️ System Architecture

Placvora follows a client-server architecture.

**Frontend Layer**
- React-based user interface.
- Separate portals for Students, Recruiters, and TPO.
- API communication with the backend.

**Backend Layer**
- Express.js REST APIs.
- Authentication and authorization middleware.
- Controllers for jobs, applications, interviews, and dashboards.

**Database Layer**
- MongoDB collections for students, recruiters, TPOs, jobs, applications, and interviews.
- Mongoose models for structured data management.

---

## 📂 Project Structure

```text
Placvora/
│
├── backend/
│   ├── controllers/
│   │   ├── applicationController.js
│   │   ├── authController.js
│   │   ├── interviewController.js
│   │   ├── jobController.js
│   │   ├── recruiterController.js
│   │   ├── tpoAuthController.js
│   │   └── tpoController.js
│   │
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── Placvora/
│   └── frontend/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── pages/
│       │   │   ├── LandingPage.jsx
│       │   │   ├── StudentAuth.jsx
│       │   │   ├── StudentDashboard.jsx
│       │   │   ├── RecruiterAuth.jsx
│       │   │   ├── RecruiterDashboard.jsx
│       │   │   ├── TPOAuth.jsx
│       │   │   └── TPODashboard.jsx
│       │   ├── App.jsx
│       │   ├── App.css
│       │   └── index.css
│       └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these instructions to run the project on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- MongoDB Community Server
- MongoDB Compass (for database management)

### Step 1 — Clone the Repository

```bash
git clone https://github.com/alayshagupta07/Placvora---the-future-of-campus-careers.git
```

### Step 2 — Backend Setup

Open a terminal and execute:

```bash
cd Placvora---the-future-of-campus-careers/backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/placvora
JWT_SECRET=your_long_random_secret
```

Start the backend server:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### Step 3 — Frontend Setup

Open another terminal:

```bash
cd Placvora---the-future-of-campus-careers/Placvora/frontend
npm install
npm run dev
```

Open the local URL shown in your terminal, usually:

`http://localhost:5173`

---

## 🔐 Security & Authentication

Security is an important part of Placvora.

- Passwords are hashed using bcryptjs.
- JWT-based authentication is implemented.
- Protected API routes verify user authorization.
- Separate authentication flows are provided for different user roles.
- Environment variables are used for sensitive configuration.
- `.env` files and `node_modules` are excluded from Git tracking.

**Note:** Never publish database credentials, JWT secrets, or private demo account passwords in a public repository.

---

## 🎯 Project Objectives

1. Digitize the campus placement process.
2. Provide a centralized recruitment platform.
3. Simplify communication between students and recruiters.
4. Improve application and interview tracking.
5. Help placement officers monitor recruitment activities.
6. Reduce manual placement coordination.

---

## 🚀 Future Enhancements

The platform can be extended with:

- Resume upload and parsing.
- AI-powered job recommendations.
- Automated email notifications.
- Advanced placement analytics.
- Online aptitude assessments.
- Interview feedback management.
- Company verification and approval workflows.

---

## 👩‍💻 Developed By

### Alaysha Gupta

**Roll Number:** 2501010113  
**B.Tech – Computer Science & Engineering (Core)**  
**Section:** A

Academic Capstone Project

---

<p align="center">
  <strong>💜 PLACVORA</strong>
  <br/>
  <em>Connecting Talent. Empowering Careers. Transforming Campus Placements.</em>
</p>