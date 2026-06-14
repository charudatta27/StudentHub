# 🎓 StudentHub

StudentHub is a secure, modern, multi-role course portal and student management system built with **Spring Boot** (REST API Backend) and **React** (Vite Frontend). It allows Students, Institute Admins, and Super Admins to manage profiles, course registrations, enrollments, and view insightful statistic dashboards in real-time.

---

## 🌟 Key Features

### 🔒 Core Security & Session Management
- **Stateless JWT Authentication:** Generates cryptographically signed JSON Web Tokens (using HMAC-SHA256) on login to secure REST endpoints.
- **Role-Based Access Control (RBAC):** Restricts route access dynamically at URL and method-level using Spring Security directives (`ROLE_STUDENT`, `ROLE_ADMIN`, `ROLE_SUPER_ADMIN`).
- **Secure Password Storage:** One-way password hashing using `BCryptPasswordEncoder` with strength-configured salting.
- **Request Validation:** Robust form input sanitation and server-side constraints (Jakarta validation annotations like `@NotBlank`, `@Email`, and `@Size`) handled by a global error handler.

### 🏫 Multi-Role Portals
- **Super Admin Dashboard:** Manage global stats, CRUD register/delete institutes, and monitor site-wide usage metrics.
- **Institute Admin (Faculty) Dashboard:** Add/update/delete courses, review pending enrollments, track registered student rosters, and view custom analytics dashboards.
- **Student Dashboard:** Explore available course catalogs, request enrollments, view current active courses, and update personal profiles.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Backend Core** | Java 17/21, Spring Boot 3.x |
| **Security** | Spring Security, JJWT (Java JWT Library), BCrypt |
| **Persistence** | Spring Data JPA, Hibernate, MySQL Database |
| **Frontend UI** | React.js, Vite, Vanilla CSS / TailwindCSS |
| **Utilities** | Lombok, Jakarta Bean Validation |

---

## 📂 Project Structure

```text
StudentHub/
├── backend/                  # Spring Boot REST API
│   ├── src/main/java/        # Source code files (Controllers, Services, Repositories, Entities)
│   ├── src/main/resources/   # Application configurations (application.properties, schema.sql)
│   └── pom.xml               # Maven dependencies declaration
│
├── frontend/                 # React Vite application
│   ├── src/pages/            # View views (Home, Login, Student/Admin Dashboards)
│   ├── src/context/          # State managers (AuthContext for storing session tokens)
│   ├── src/services/         # API services for fetching from backend
│   └── package.json          # Node dependencies configuration
```

---

## ⚙️ Local Setup and Run Instructions

### 1. Prerequisites
- Installed **Java Development Kit (JDK) 17** or above.
- Installed **Node.js** (v18+ recommended) and **npm**.
- Running instance of **MySQL Server**.

---

### 2. Backend Setup
1. Open MySQL Command Line or Workbench and create the database (if not auto-created):
   ```sql
   CREATE DATABASE studenthub_db;
   ```
2. Open [backend/src/main/resources/application.properties](file:///d:/StudentHub/backend/src/main/resources/application.properties) and update the datasource credentials:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=your_mysql_password
   ```
3. Run the backend application from the `backend/` directory:
   ```bash
   mvnw spring-boot:run
   ```
   *The backend server will spin up on **`http://localhost:8080`**.*

---

### 3. Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
   *The React interface will boot up on **`http://localhost:5173`**.*

---

## 📡 API Endpoints Overview

### Public Endpoints (`/api/auth/**`)
- `POST /api/auth/register` - Register a new student or institute.
- `POST /api/auth/login` - Authenticate credentials and receive a signed JWT.

### Student Endpoints (`/api/students/**` & `/api/enrollments/**`)
- `GET /api/courses` - Search and page active courses.
- `POST /api/enrollments` - Submit a new enrollment request.

### Admin/Institute Endpoints (`/api/admin/**`)
- `GET /api/admin/stats` - Access course/student enrollment analytics.
- `GET /api/admin/students` - Retrieve lists of students registered to this institute.
- `DELETE /api/admin/students/{id}` - Revoke student access from the portal.
