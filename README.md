# 💜 PLACVORA
### The Future of Campus Careers

**A Smart Campus Placement & Recruitment Management System**

Connecting Students, Recruiters and Training & Placement Officers through one centralized platform.

---

# 🎓 PROJECT INFORMATION

| Academic Detail | Information |
|---|---|
| Project Title | Placvora – The Future of Campus Careers |
| Developed By | Alaysha Gupta |
| Roll Number | 2501010113 |
| Programme | B.Tech |
| Branch | Computer Science & Engineering (Core) |
| Section | A |
| Course | Web Development 3 |
| Project Type | Capstone Project |

**GitHub Repository:**  
https://github.com/alayshagupta07/Placvora---the-future-of-campus-careers

---

# A. PROBLEM STATEMENT

## 1. Introduction

Campus placement is an important part of a student's academic journey. However, managing the complete recruitment process can become complicated when students, recruiters and Training & Placement Officers (TPOs) use separate systems or depend on manual coordination.

Traditional placement processes often involve scattered job information, manual application tracking, difficulty in managing shortlisted candidates, interview scheduling challenges and limited centralized placement monitoring.

These issues can lead to delays, communication gaps, duplicate work and difficulty in maintaining accurate placement records.

## 2. Problem Definition

The absence of a unified placement management platform creates difficulties for all participants:

- **Students** may struggle to find relevant job opportunities and track their application progress.
- **Recruiters** may find it difficult to manage job postings, review applications, shortlist candidates and schedule interviews efficiently.
- **TPOs** may face challenges in monitoring students, companies, placement drives and interview activities from a centralized location.

## 3. Target Users

Placvora is designed for three primary actors:

1. Students seeking internships and placement opportunities.
2. Recruiters and companies hiring students.
3. Training & Placement Officers responsible for managing campus recruitment activities.

## 4. Need for the Application

A centralized digital platform is needed to:

- Organize placement-related activities.
- Reduce manual coordination.
- Improve transparency in application tracking.
- Simplify communication between students and recruiters.
- Make interview scheduling easier.
- Provide placement officers with a centralized overview of recruitment activities.

**Placvora addresses these challenges through a unified web-based campus placement management system.**

---

# B. SOLUTION & TECHNOLOGY STACK

## 1. Proposed Solution

Placvora provides a centralized platform with three role-based portals: Student, Recruiter and TPO.

Each actor gets access to a dedicated dashboard and features according to their role.

The application uses a React frontend, a Node.js and Express backend, and MongoDB for database management. REST APIs connect the frontend with the backend, while JWT-based authentication protects authorized operations.

## 2. Features and Functionalities

### 🎓 Student Portal

- Student registration and login.
- Personalized student dashboard.
- Browse active job opportunities.
- Apply for available jobs.
- View personal applications.
- Track application status.
- View scheduled interviews.
- Access interview details such as date, time, mode, meeting link or location.

### 🏢 Recruiter Portal

- Recruiter registration and login.
- Personalized recruiter dashboard.
- Post new job opportunities.
- View and manage posted jobs.
- View applicants for recruiter-owned jobs.
- Shortlist candidates.
- Reject candidates.
- Schedule interviews for applicants.
- View scheduled interviews.

### 🛡️ TPO / Administrator Portal

- Secure TPO login.
- Centralized placement overview.
- View total registered students.
- View registered recruiters and companies.
- Monitor active job postings.
- Track total applications.
- Monitor scheduled interviews.
- View student and company information.
- Access placement reports.

## 3. Technology Stack

| Technology | Purpose in Placvora |
|---|---|
| React.js | Builds the interactive frontend and role-based dashboards. |
| Vite | Provides frontend development and build tooling. |
| JavaScript | Implements application logic and API communication. |
| CSS | Styles the user interface and dashboard layouts. |
| Lucide React | Provides interface icons. |
| Node.js | Runs the backend JavaScript environment. |
| Express.js | Creates REST API routes and handles HTTP requests. |
| MongoDB | Stores students, recruiters, jobs, applications, interviews and TPO data. |
| Mongoose | Defines database schemas and manages MongoDB operations. |
| JSON Web Token | Handles authenticated access to protected APIs. |
| bcryptjs | Hashes passwords before storing them. |
| Git & GitHub | Provides source-code version control and project hosting. |
| MongoDB Compass | Provides a graphical interface to inspect and manage the database. |

## 4. System Architecture

Placvora follows a client-server architecture.

```text
             STUDENT / RECRUITER / TPO
                         |
                         v
                 REACT FRONTEND
                   (Vite + CSS)
                         |
                    REST APIs
                         |
                         v
                NODE.JS + EXPRESS
                         |
              Authentication Middleware
                         |
              Controllers and Business Logic
                         |
                         v
                   MONGOOSE ODM
                         |
                         v
                     MONGODB
```

## 5. Database Models

The application uses MongoDB collections managed through Mongoose models.

| Model | Purpose |
|---|---|
| Student | Stores student account and profile information. |
| Recruiter | Stores recruiter and company information. |
| TPO | Stores authorized TPO account information. |
| Job | Stores job postings created by recruiters. |
| Application | Stores student job applications and their statuses. |
| Interview | Stores interview schedules and related information. |

### Main Relationships

- A recruiter can create multiple job postings.
- A student can apply for multiple jobs.
- Each application is associated with a student and a job.
- An interview is associated with an application, student and recruiter.

## 6. Application Workflow

1. A student registers and logs into the platform.
2. The student explores active job postings.
3. The student applies for a suitable job.
4. The recruiter views applications for their own jobs.
5. The recruiter shortlists or rejects applicants.
6. The recruiter schedules an interview for an applicant.
7. The student views interview information in their dashboard.
8. The TPO monitors placement activities through the administrator dashboard.

---

# C. HOW TO RUN THE APPLICATION

Follow the instructions below to clone and run Placvora locally.

## 1. Prerequisites

Install the following software:

- Node.js and npm
- Git
- MongoDB Community Server
- MongoDB Compass (recommended)
- Visual Studio Code (recommended)

## 2. Clone the Repository

```bash
git clone https://github.com/alayshagupta07/Placvora---the-future-of-campus-careers.git
```

Open the cloned project folder in Visual Studio Code.

## 3. Backend Setup

Open a terminal from the project root:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/placvora
JWT_SECRET=your_long_random_secret
```

Replace `your_long_random_secret` with a strong, private secret.

### Database Setup

1. Install and start MongoDB Community Server.
2. Open MongoDB Compass.
3. Connect using:

```text
mongodb://127.0.0.1:27017
```

4. The application uses the database name `placvora`.
5. Mongoose creates the database and collections when data is first written.

### Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

## 4. Frontend Setup

Open a second terminal from the project root.

Navigate to the frontend directory:

```bash
cd Placvora/frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Vite will display the frontend URL, usually:

```text
http://localhost:5173
```

## 5. Application Routes

| Portal | Local URL |
|---|---|
| Landing Page | http://localhost:5173/ |
| Student Login | http://localhost:5173/student-auth |
| Student Dashboard | http://localhost:5173/student |
| Recruiter Login | http://localhost:5173/recruiter-auth |
| Recruiter Dashboard | http://localhost:5173/recruiter |
| TPO Login | http://localhost:5173/tpo-auth |
| TPO Dashboard | http://localhost:5173/tpo |

**Note:** A valid account and authentication token are required to access protected dashboards. TPO accounts are not publicly registered through the application.

---

# D. ACTORS / USER ROLES

Placvora consists of three primary actors. Each actor has separate authentication and role-specific permissions.

## 1. Student

**Purpose:** To explore job opportunities and manage the placement application journey.

### Responsibilities and Permissions

- Register a student account.
- Log into the student portal.
- View active job postings.
- Apply for jobs.
- View personal applications.
- Track application status.
- View scheduled interviews.

### Restricted Operations

- Cannot create or manage recruiter job postings.
- Cannot view other students' private application information.
- Cannot shortlist or reject applicants.
- Cannot access TPO administrative APIs.

## 2. Recruiter

**Purpose:** To manage recruitment activities and select suitable candidates.

### Responsibilities and Permissions

- Register a recruiter account.
- Log into the recruiter portal.
- Create job postings.
- View their own job postings.
- View applicants for their jobs.
- Shortlist or reject candidates.
- Schedule interviews.
- View scheduled interviews.

### Restricted Operations

- Cannot access another recruiter's private job management data.
- Cannot access student-only or TPO-only protected operations.
- Cannot access TPO administrative APIs.

## 3. TPO / Administrator

**Purpose:** To monitor and manage the overall placement activities of the institution.

### Responsibilities and Permissions

- Log into the TPO portal.
- View placement statistics.
- Monitor student records.
- Monitor recruiter and company records.
- View job postings.
- Monitor applications and interviews.
- Access placement reports.

### Restricted Operations

- TPO access requires an authorized account.
- Public TPO registration is not exposed by the application.

---

# E. ACTOR-WISE API DOCUMENTATION

The backend exposes REST APIs under the `/api` prefix.

**Base Backend URL:**

```text
http://localhost:5000
```

## API Authentication

Protected endpoints use JWT-based Bearer authentication.

Include the following HTTP headers:

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

A valid token for the relevant role is required.

**Important:** Student, Recruiter and TPO tokens are role-specific. A token for one role should not be used to access another role's protected APIs.

## 1. Student APIs

**Base URL:**

```text
http://localhost:5000/api/auth
```

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new student. | Public |
| POST | `/api/auth/login` | Authenticate a student. | Public |
| GET | `/api/auth/profile` | Retrieve the logged-in student's profile. | Student JWT |

### 1.1 Student Registration

**Endpoint:** `POST /api/auth/register`

**Purpose:** Creates a student account.

**Example Request:**

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "password": "Student@123",
  "course": "B.Tech CSE"
}
```

**Example Success Response (201):**

```json
{
  "message": "Registration successful!",
  "token": "JWT_TOKEN",
  "student": {
    "id": "STUDENT_ID",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "course": "B.Tech CSE"
  }
}
```

### 1.2 Student Login

**Endpoint:** `POST /api/auth/login`

**Purpose:** Authenticates an existing student.

**Example Request:**

```json
{
  "email": "aarav@example.com",
  "password": "Student@123"
}
```

**Example Success Response (200):**

```json
{
  "message": "Login successful!",
  "token": "JWT_TOKEN",
  "student": {
    "id": "STUDENT_ID",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "course": "B.Tech CSE"
  }
}
```

### 1.3 Get Student Profile

**Endpoint:** `GET /api/auth/profile`

**Purpose:** Retrieves the authenticated student's profile.

**Authentication:** Student JWT required.

**Example Request:**

```http
GET /api/auth/profile
Authorization: Bearer STUDENT_JWT_TOKEN
```

**Example Success Response (200):**

```json
{
  "student": {
    "_id": "STUDENT_ID",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "course": "B.Tech CSE"
  }
}
```

The profile response contains the student's database fields except the password. Optional profile fields depend on the stored student record.

---

## 2. Recruiter APIs

**Base URL:**

```text
http://localhost:5000/api/recruiter
```

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/recruiter/register` | Register a recruiter. | Public |
| POST | `/api/recruiter/login` | Authenticate a recruiter. | Public |

### 2.1 Recruiter Registration

**Endpoint:** `POST /api/recruiter/register`

**Purpose:** Creates a recruiter account.

**Example Request:**

```json
{
  "recruiterName": "Rahul Verma",
  "companyName": "Tech Solutions",
  "email": "rahul@techsolutions.com",
  "password": "Recruiter@123",
  "companyWebsite": "https://example.com",
  "industry": "Information Technology"
}
```

**Example Success Response (201):**

```json
{
  "message": "Recruiter account created successfully!",
  "token": "RECRUITER_JWT_TOKEN",
  "recruiter": {
    "id": "RECRUITER_ID",
    "recruiterName": "Rahul Verma",
    "companyName": "Tech Solutions",
    "email": "rahul@techsolutions.com"
  }
}
```

### 2.2 Recruiter Login

**Endpoint:** `POST /api/recruiter/login`

**Purpose:** Authenticates a registered recruiter.

**Example Request:**

```json
{
  "email": "rahul@techsolutions.com",
  "password": "Recruiter@123"
}
```

**Example Success Response (200):**

```json
{
  "message": "Login successful!",
  "token": "RECRUITER_JWT_TOKEN",
  "recruiter": {
    "id": "RECRUITER_ID",
    "recruiterName": "Rahul Verma",
    "companyName": "Tech Solutions",
    "email": "rahul@techsolutions.com"
  }
}
```

---

## 3. Job Management APIs

These APIs support job discovery for students and job management for recruiters.

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| GET | `/api/jobs/active` | View active job postings. | Public |
| POST | `/api/jobs` | Create a job posting. | Recruiter JWT |
| GET | `/api/jobs` | View jobs posted by the authenticated recruiter. | Recruiter JWT |

### 3.1 View Active Jobs

**Endpoint:** `GET /api/jobs/active`

**Purpose:** Returns active job opportunities available to students.

**Example Request:**

```http
GET /api/jobs/active
```

**Example Success Response (200):**

```json
{
  "jobs": [
    {
      "_id": "JOB_ID",
      "title": "Frontend Developer",
      "department": "Engineering",
      "location": "Delhi",
      "type": "Full-time",
      "description": "React development opportunity",
      "status": "Active"
    }
  ]
}
```

### 3.2 Create a Job

**Endpoint:** `POST /api/jobs`

**Purpose:** Allows an authenticated recruiter to publish a job.

**Authentication:** Recruiter JWT required.

**Example Request:**

```http
POST /api/jobs
Authorization: Bearer RECRUITER_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "title": "Frontend Developer",
  "department": "Engineering",
  "location": "Delhi",
  "type": "Full-time",
  "description": "Looking for a React developer."
}
```

**Example Success Response (201):**

```json
{
  "message": "Job posted successfully!",
  "job": {
    "_id": "JOB_ID",
    "title": "Frontend Developer",
    "department": "Engineering",
    "location": "Delhi",
    "type": "Full-time",
    "description": "Looking for a React developer.",
    "status": "Active"
  }
}
```

### 3.3 View Recruiter's Jobs

**Endpoint:** `GET /api/jobs`

**Purpose:** Retrieves jobs belonging to the authenticated recruiter.

**Authentication:** Recruiter JWT required.

**Example Request:**

```http
GET /api/jobs
Authorization: Bearer RECRUITER_JWT_TOKEN
```

**Example Success Response (200):**

```json
{
  "jobs": [
    {
      "_id": "JOB_ID",
      "title": "Frontend Developer",
      "department": "Engineering",
      "location": "Delhi",
      "type": "Full-time",
      "status": "Active"
    }
  ]
}
```

---

## 4. Application Management APIs

**Base URL:**

```text
http://localhost:5000/api/applications
```

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/applications/:jobId` | Apply for a job. | Student JWT |
| GET | `/api/applications/my` | View personal applications. | Student JWT |
| GET | `/api/applications/recruiter` | View applicants for recruiter's jobs. | Recruiter JWT |
| PATCH | `/api/applications/:applicationId/status` | Update an applicant's status. | Recruiter JWT |

### 4.1 Apply for a Job

**Endpoint:** `POST /api/applications/:jobId`

**Purpose:** Submits an application for a selected active job.

**Authentication:** Student JWT required.

**Example Request:**

```http
POST /api/applications/JOB_ID
Authorization: Bearer STUDENT_JWT_TOKEN
```

No request body is required. The job ID is passed through the URL and the student ID is obtained from the authenticated token.

**Example Success Response (201):**

```json
{
  "message": "Application submitted successfully!",
  "application": {
    "_id": "APPLICATION_ID",
    "job": "JOB_ID",
    "student": "STUDENT_ID",
    "status": "Pending"
  }
}
```

### 4.2 View My Applications

**Endpoint:** `GET /api/applications/my`

**Purpose:** Retrieves applications submitted by the logged-in student.

**Authentication:** Student JWT required.

**Example Request:**

```http
GET /api/applications/my
Authorization: Bearer STUDENT_JWT_TOKEN
```

**Example Success Response (200):**

```json
{
  "applications": [
    {
      "_id": "APPLICATION_ID",
      "status": "Pending",
      "job": {
        "_id": "JOB_ID",
        "title": "Frontend Developer",
        "department": "Engineering",
        "location": "Delhi"
      }
    }
  ]
}
```

### 4.3 View Recruiter Applicants

**Endpoint:** `GET /api/applications/recruiter`

**Purpose:** Retrieves applications for jobs owned by the authenticated recruiter.

**Authentication:** Recruiter JWT required.

**Example Request:**

```http
GET /api/applications/recruiter
Authorization: Bearer RECRUITER_JWT_TOKEN
```

**Example Success Response (200):**

```json
{
  "applications": [
    {
      "_id": "APPLICATION_ID",
      "status": "Pending",
      "student": {
        "_id": "STUDENT_ID",
        "name": "Aarav Sharma",
        "email": "aarav@example.com",
        "course": "B.Tech CSE"
      },
      "job": {
        "_id": "JOB_ID",
        "title": "Frontend Developer",
        "department": "Engineering"
      }
    }
  ]
}
```

### 4.4 Update Application Status

**Endpoint:** `PATCH /api/applications/:applicationId/status`

**Purpose:** Allows a recruiter to shortlist or reject an applicant.

**Authentication:** Recruiter JWT required.

**Example Request:**

```http
PATCH /api/applications/APPLICATION_ID/status
Authorization: Bearer RECRUITER_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "status": "Shortlisted"
}
```

Supported status values:

- `Pending`
- `Shortlisted`
- `Rejected`

**Example Success Response (200):**

```json
{
  "message": "Application status updated successfully!",
  "application": {
    "_id": "APPLICATION_ID",
    "status": "Shortlisted"
  }
}
```

---

## 5. Interview Management APIs

**Base URL:**

```text
http://localhost:5000/api/interviews
```

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/interviews/:applicationId` | Schedule an interview. | Recruiter JWT |
| GET | `/api/interviews/my` | View student's interviews. | Student JWT |
| GET | `/api/interviews/recruiter` | View recruiter's interviews. | Recruiter JWT |

### 5.1 Schedule an Interview

**Endpoint:** `POST /api/interviews/:applicationId`

**Purpose:** Schedules an interview for an applicant belonging to the authenticated recruiter's job.

**Authentication:** Recruiter JWT required.

**Example Request:**

```http
POST /api/interviews/APPLICATION_ID
Authorization: Bearer RECRUITER_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "date": "2026-12-15",
  "time": "10:30",
  "mode": "Online",
  "meetingLink": "https://meet.example.com/interview",
  "location": ""
}
```

For an offline interview, the mode can be `Offline` and a physical location can be provided.

**Example Success Response (201):**

```json
{
  "success": true,
  "message": "Interview scheduled successfully!",
  "interview": {
    "_id": "INTERVIEW_ID",
    "application": "APPLICATION_ID",
    "date": "2026-12-15",
    "time": "10:30",
    "mode": "Online",
    "status": "Scheduled"
  }
}
```

The returned interview also includes populated student, recruiter and application/job information.

### 5.2 View Student Interviews

**Endpoint:** `GET /api/interviews/my`

**Purpose:** Retrieves interviews scheduled for the authenticated student.

**Authentication:** Student JWT required.

**Example Request:**

```http
GET /api/interviews/my
Authorization: Bearer STUDENT_JWT_TOKEN
```

**Example Success Response (200):**

```json
{
  "success": true,
  "interviews": [
    {
      "_id": "INTERVIEW_ID",
      "date": "2026-12-15",
      "time": "10:30",
      "mode": "Online",
      "status": "Scheduled",
      "meetingLink": "https://meet.example.com/interview"
    }
  ]
}
```

### 5.3 View Recruiter Interviews

**Endpoint:** `GET /api/interviews/recruiter`

**Purpose:** Retrieves interviews scheduled by the authenticated recruiter.

**Authentication:** Recruiter JWT required.

**Example Request:**

```http
GET /api/interviews/recruiter
Authorization: Bearer RECRUITER_JWT_TOKEN
```

**Example Success Response (200):**

```json
{
  "success": true,
  "interviews": [
    {
      "_id": "INTERVIEW_ID",
      "date": "2026-12-15",
      "time": "10:30",
      "mode": "Online",
      "status": "Scheduled"
    }
  ]
}
```

The interview endpoints also return populated related records where available.

---

## 6. TPO / Administrator APIs

**Authentication Base URL:**

```text
http://localhost:5000/api/tpo-auth
```

**Dashboard Base URL:**

```text
http://localhost:5000/api/tpo
```

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/tpo-auth/login` | Authenticate an authorized TPO account. | Public login |
| GET | `/api/tpo/overview` | Retrieve placement overview and dashboard information. | TPO JWT |

**Note:** Public TPO registration is disabled. TPO accounts must be provisioned through an authorized setup process.

### 6.1 TPO Login

**Endpoint:** `POST /api/tpo-auth/login`

**Purpose:** Authenticates an authorized TPO account.

**Example Request:**

```http
POST /api/tpo-auth/login
Content-Type: application/json
```

```json
{
  "email": "tpo@example.com",
  "password": "YOUR_TPO_PASSWORD"
}
```

**Example Success Response (200):**

```json
{
  "success": true,
  "message": "TPO login successful.",
  "token": "TPO_JWT_TOKEN",
  "tpo": {
    "id": "TPO_ID",
    "name": "Placement Officer",
    "email": "tpo@example.com"
  }
}
```

### 6.2 Get TPO Dashboard Overview

**Endpoint:** `GET /api/tpo/overview`

**Purpose:** Retrieves centralized placement statistics and related records.

**Authentication:** TPO JWT required.

**Example Request:**

```http
GET /api/tpo/overview
Authorization: Bearer TPO_JWT_TOKEN
```

**Example Success Response (200):**

```json
{
  "success": true,
  "stats": {
    "totalStudents": 120,
    "totalRecruiters": 15,
    "activeJobs": 8,
    "totalApplications": 75,
    "scheduledInterviews": 20
  },
  "students": [],
  "recruiters": [],
  "jobs": [],
  "interviews": [],
  "recentApplications": []
}
```

The actual statistics and records depend on the data stored in the database.

---

# API STATUS & SECURITY NOTES

- Public endpoints do not require a JWT.
- Protected endpoints require a valid Bearer token.
- Student APIs use student authentication.
- Recruiter APIs use recruiter authentication.
- TPO APIs use TPO authentication.
- Recruiters can manage only their own job-related recruitment activities.
- Students can access their own applications and interviews.
- Application statuses are `Pending`, `Shortlisted` and `Rejected`.
- Interview statuses include `Scheduled`, `Completed` and `Cancelled`.
- Job status includes `Active` and `Closed`.
- Duplicate applications for the same job by the same student are prevented by a unique database index.

**Response examples in this document are illustrative API examples.** Dynamic IDs, database records and optional populated fields vary according to the actual database state.

---

# 🔐 SECURITY & CONFIGURATION

- Passwords are hashed using bcryptjs.
- JWT is used for authenticated API access.
- Role-specific middleware protects student, recruiter and TPO routes.
- Sensitive configuration is stored in environment variables.
- `.env` files and `node_modules` are excluded through `.gitignore`.

Never publish database credentials, JWT secrets, private account passwords or production environment variables in a public GitHub repository.

---

# 🚀 FUTURE ENHANCEMENTS

Possible future improvements include:

- Resume upload and parsing.
- AI-based job recommendations.
- Automated email notifications.
- Advanced placement analytics.
- Online aptitude assessments.
- Interview feedback management.
- Company verification and approval workflows.

---

# 🎯 PROJECT OBJECTIVES

1. Digitize the campus placement process.
2. Build a centralized recruitment management system.
3. Improve communication between students and recruiters.
4. Simplify application and interview tracking.
5. Help TPOs monitor placement activities.
6. Provide an organized and efficient recruitment workflow.

---

# 📸 PROJECT SCREENSHOTS

The following screenshots showcase the Placvora user interface and role-based dashboards.

### Landing Page

![Placvora Homepage](output/homepage.png)

![Landing Page 2](output/landingpage2.png)

![Landing Page 3](output/landingpage3.png)

![Landing Page 4](output/landingpage4.png)

![Landing Page 5](output/landingpage5.png)

![Landing Page 6](output/landingpage6.png)

### Authentication Pages

![Login Page](output/loginpagee.png)

![Registration Page](output/registerpage.png)

### Student Dashboard

![Student Dashboard](output/studentdashboard.png)

![Student Dashboard 2](output/studentdashboard2.png)

### Recruiter Dashboard

![Recruiter Dashboard](output/recruiterdashboard.png)

### TPO Dashboard

![TPO Dashboard](output/TPOdashboard.png)

---

# 👩‍💻 DEVELOPED BY

## Alaysha Gupta

**Roll Number:** 2501010113  
**Programme:** B.Tech  
**Branch:** Computer Science & Engineering (Core)  
**Section:** A  
**Course:** Web Development 3

**Project:** Placvora – The Future of Campus Careers

**GitHub Repository:**  
https://github.com/alayshagupta07/Placvora---the-future-of-campus-careers

---

<p align="center">

💜 **PLACVORA**

*Connecting Talent. Empowering Careers. Transforming Campus Placements.*
</p>