# PrepPortal – Placement Preparation Portal

A full-stack web application designed to help students prepare for campus placements through aptitude practice, coding problems, mock tests, learning resources, and performance tracking.

## Project Overview

PrepPortal provides a centralized platform where students can improve their placement preparation skills and track their learning progress. It also includes an admin panel to manage questions, coding problems, mock tests, and users.

## Features

### Student Features
- Student registration and login
- Secure authentication using JWT
- Student dashboard
- Aptitude practice with questions
- Mock tests and score calculation
- Coding practice
- Coding submission history
- Learning resources for placement preparation
- Progress tracking and test history
- Student profile and logout

### Admin Features
- Admin dashboard
- Manage aptitude questions
- Manage mock test questions
- Manage coding problems
- View and manage registered users

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript |
| Backend | Java, Spring Boot |
| Database | MySQL |
| Authentication | Spring Security, JWT |
| Build Tool | Maven |
| Frontend Tool | Vite |
| Version Control | Git and GitHub |

## Project Structure

```text
placement-preparation-portal/
│
├── backend/
│   └── placement-portal/
│       └── placement-portal/
│           ├── src/
│           │   ├── main/
│           │   │   ├── java/com/placement/
│           │   │   │   ├── controller/
│           │   │   │   ├── dto/
│           │   │   │   ├── entity/
│           │   │   │   ├── repository/
│           │   │   │   ├── security/
│           │   │   │   └── service/
│           │   │   └── resources/
│           │   │       └── application.properties
│           │   └── test/
│           ├── pom.xml
│           └── mvnw
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Requirements

Install the following before running the project:

- Java JDK
- Node.js and npm
- MySQL Server
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ButhiNikitha/placement-preparation-portal.git
cd placement-preparation-portal
```

### 2. Database Setup

1. Start MySQL Server.
2. Create a database named:

```sql
CREATE DATABASE placement_portal;
```

3. Configure your database username and password using environment variables.

### 3. Backend Setup

Open a terminal and navigate to:

```bash
cd backend/placement-portal/placement-portal
```

Configure the required environment variables before starting the backend.

Example for Windows PowerShell:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/placement_portal"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="your_secure_jwt_secret"
```

Start the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Frontend Setup

Open another terminal and navigate to:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## Main API Endpoints

| Module | Endpoint |
|---|---|
| User Authentication | `/api/users` |
| Aptitude Questions | `/api/aptitude/questions` |
| Mock Test Questions | `/api/mock-test/questions` |
| Coding Problems | `/api/coding/problems` |
| Test Results | `/api/results/user/{userId}` |

*Note: Authentication and other operations use the corresponding endpoints implemented in the backend.*

## Project Objective

The main objective of PrepPortal is to provide students with an organized and accessible platform for placement preparation. It combines aptitude practice, coding exercises, mock tests, learning resources, and performance monitoring in one application.

## Developer

**Burthi Nikitha**

GitHub: https://github.com/ButhiNikitha

LinkedIn: https://www.linkedin.com/in/burthi-nikitha-8206ba38b/
