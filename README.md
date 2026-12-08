# PrepPortal – Placement Preparation Portal

A web-based platform designed to help students prepare for campus placements through aptitude practice, coding challenges, mock tests, and performance tracking.

## 🚀 Features

### 👨‍🎓 Student Module
- Student Registration and Login
- Interactive Student Dashboard
- Aptitude Practice
- Mock Tests
- Coding Practice
- Coding Submission History
- Performance and Progress Tracking
- Learning Resources
- Student Profile Management

### 👨‍💻 Admin Module
- Admin Dashboard
- Manage Aptitude Questions (Add, Edit, Delete)
- Manage Mock Test Questions (Add, Edit, Delete)
- Manage Coding Problems (Add, Edit, Delete)
- View Registered Users

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM

**Backend**
- Java
- Spring Boot
- REST APIs
- Maven

🗄️ Database
- MySQL
- Used for storing student accounts, aptitude questions, mock test questions, coding problems, submissions, and test results.
**Tools**
- Visual Studio Code
- IntelliJ IDEA / Eclipse
- Postman
- Git and GitHub

## 📂 Project Structure

```text
placement-preparation-portal/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── backend/
│   └── placement-portal/
│       └── placement-portal/
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ButhiNikitha/placement-preparation-portal.git
```

### 2. Frontend Setup

```bash
cd placement-preparation-portal/frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

### 3. Backend Setup

Open another terminal:

```bash
cd placement-preparation-portal/backend/placement-portal/placement-portal
```

Run the Spring Boot application:

```bash
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

Make sure your database configuration is correct before starting the backend.

## 🔗 Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/aptitude/questions` | Get aptitude questions |
| GET | `/api/mock-test/questions` | Get mock test questions |
| GET | `/api/coding/problems` | Get coding problems |
| POST | `/api/coding/submissions` | Submit coding solution |
| GET | `/api/admin/users` | View registered users |
| GET | `/api/results/user/{userId}` | Get student results |
| POST | `/api/results` | Save test results |

## 🎯 Project Objective

The main objective of PrepPortal is to provide students with a single platform to improve their technical and aptitude skills, practice coding problems, attend mock tests, and monitor their placement preparation progress.

## 👩‍💻 Developer

**Burthi Nikitha**

B.Tech – Computer Science and Engineering

GitHub: [ButhiNikitha](https://github.com/ButhiNikitha)

LinkedIn: [Burthi Nikitha](https://linkedin.com/in/burthi-nikitha-8206ba38b/)
