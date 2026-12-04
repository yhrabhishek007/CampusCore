# 🎓 CampusCore – Full Stack Student Management System

**A modern full-stack web application for managing student information with a React.js frontend, Spring Boot backend, and MySQL database.**


<p align="center">
  <img src="https://img.shields.io/badge/Java-Backend-orange?style=for-the-badge&logo=openjdk" />
  <img src="https://img.shields.io/badge/Spring_Boot-Backend-6DB33F?style=for-the-badge&logo=springboot" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
</p>

---

## 📌 About the Project

**CampusCore** is a Full Stack Student Management System developed to provide a centralized platform for managing student-related information.

The application follows a frontend-backend architecture, where React.js handles the user interface, Spring Boot manages backend business logic and REST API operations, and MySQL stores application data.

The project is organized into separate frontend and backend modules, making the application easier to develop, maintain, and extend.

## ✨ Key Highlights

- 🎨 Interactive frontend built with React.js.
- ⚙️ Backend development using Java and Spring Boot.
- 🔗 REST API-based frontend and backend communication.
- 🗄️ MySQL database integration.
- 📁 Separate frontend and backend architecture.
- 🛠️ Maven-based backend project management.

## 🧰 Tech Stack

| Category        | Technologies                      |
| --------------- | --------------------------------- |
| Frontend        | React.js, JavaScript, HTML5, CSS3 |
| Backend         | Java, Spring Boot                 |
| Database        | MySQL                             |
| Build Tool      | Maven                             |
| API Testing     | Postman                           |
| Version Control | Git, GitHub                       |
| IDE             | VS Code, Eclipse / IntelliJ IDEA  |

## 📂 Project Structure

```text
CampusCore/
│
├── 📁 student-management-frontend/
│   ├── 📁 public/
│   ├── 📁 src/
│   ├── 📄 package.json
│   ├── 📄 package-lock.json
│   └── 📄 .gitignore
│
├── 📁 studentportal/
│   ├── 📁 src/
│   │   └── 📁 main/
│   │       ├── 📁 java/
│   │       │   └── 📁 com.vcube.studentportal/
│   │       │       ├── 📁 controller/
│   │       │       ├── 📁 model/
│   │       │       ├── 📁 repo/
│   │       │       └── 📁 service/
│   │       │
│   │       └── 📁 resources/
│   │           └── 📄 application.properties
│   │
│   ├── 📄 pom.xml
│   ├── 📄 mvnw
│   └── 📄 .gitignore
│
├── 📄 .gitignore
└── 📄 README.md
```

## 🏗️ Application Architecture

```text
             👤 User
                |
                v
       🎨 React.js Frontend
                |
                | HTTP / REST API
                |
                v
       ⚙️ Spring Boot Backend
                |
                | Database Operations
                |
                v
          🗄️ MySQL Database
```

## 🚀 Getting Started

Follow these steps to run CampusCore on your local machine.

### 📋 Prerequisites

Make sure you have the following installed:

- ☕ Java JDK (version compatible with the project)
- 🟢 Node.js and npm
- 🐬 MySQL Server
- 🛠️ Maven (or use the included Maven Wrapper)
- 🔧 Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yhrabhishek007/CampusCore.git
```

Navigate to the project directory:

```bash
cd CampusCore
```

### 2️⃣ Configure the Database

Start your MySQL server and create the required database.

Example:

```sql
CREATE DATABASE springboot_db;
```

Configure the following environment variables according to your local MySQL setup:

```text
DB_URL=jdbc:mysql://localhost:3306/springboot_db
DB_USERNAME=root
DB_PASSWORD=your_local_password
```

Make sure these variables match the placeholders configured in the backend's `application.properties` file.

⚠️ **Important:** Never upload database passwords, API keys, or other sensitive credentials to GitHub.

### 3️⃣ Run the Backend ⚙️

Navigate to the backend folder:

```bash
cd studentportal
```

Run the Spring Boot application:

**Windows:**

```bash
mvnw.cmd spring-boot:run
```

**Git Bash / Linux / macOS:**

```bash
./mvnw spring-boot:run
```

Alternatively, if Maven is installed:

```bash
mvn spring-boot:run
```

The backend will start on its configured application port.

### 4️⃣ Run the Frontend 🎨

Open another terminal and navigate to the frontend folder:

```bash
cd CampusCore/student-management-frontend
```

Install the required dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## 🔄 Git Workflow

To get the latest project changes:

```bash
git pull origin main
```

To upload your changes:

```bash
git add .
git commit -m "Describe your changes"
git push origin main
```

## 🔮 Future Enhancements

- 🔐 User authentication and role-based authorization.
- 📊 Student dashboard and reporting.
- ✅ Improved form validation and error handling.
- 🎨 Enhanced UI and user experience.
- 🚀 Additional student management features.

*Future enhancements are planned ideas, not necessarily implemented features.*

## 👨‍💻 Author

**Abhishek**

🔗 GitHub: [@yhrabhishek007](https://github.com/yhrabhishek007)

📌 Project: [CampusCore – Full Stack Student Management System](https://github.com/yhrabhishek007/CampusCore)

---

---

<p align="center">

⭐ **If you find this project interesting, consider giving it a star!**

**Built with ❤️ using Java, Spring Boot, React.js and MySQL.**

</p>
