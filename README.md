# Admin Dashboard Web Application

## Overview

This project is a full-stack web application developed as part of a Web Application Developer internship assessment.

The application provides a secure admin dashboard that allows authenticated users to manage user accounts through Create, Read, Update, and Delete (CRUD) operations.

The project demonstrates:

- Frontend development using Next.js and React
- Backend API development using ASP.NET Core Web API
- JWT Authentication and Authorization
- PostgreSQL database integration using Entity Framework Core
- RESTful API design
- Full-stack communication between frontend and backend

---

## Technologies Used

### Frontend

- Next.js
- React
- Axios
- JavaScript
- CSS

### Backend

- ASP.NET Core Web API
- C#
- Entity Framework Core
- JWT Authentication

### Database

- PostgreSQL

### Development Tools

- Visual Studio Code
- PostgreSQL
- Git
- GitHub

---

## Application Architecture

```

Frontend (Next.js)

- Login Page
- Dashboard
- User Management

Backend (.NET API)

- AuthController
- UsersController

Entity Framework Core

PostgreSQL Database

---
## Installation Guide

### Prerequisites

Ensure the following software is installed:

- Node.js
- .NET SDK
- PostgreSQL

Verify installations:

```bash
node -v
npm -v
dotnet --version
psql --version
```

---

### Clone Repository

``` bash
git clone https://github.com/Thinh0/test.git
cd YOUR_REPOSITORY
```

---

### Database Setup

Connect to PostgreSQL:

```bash
psql -U postgres
```

Create the database:

```sql
CREATE DATABASE "AdminDashboard";
```

Exit PostgreSQL:

```sql
\q
```

---

### Backend Setup

Navigate to the backend project:

```bash
cd backend
```

Restore dependencies:

```bash
dotnet restore
```

Update the connection string in:

```text
backend/appsettings.json
```

Example:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=AdminDashboard;Username=postgres;Password=PASSWORD"
  }
}
```

Replace `PASSWORD` with your PostgreSQL password.

Apply database migrations:

```bash
dotnet ef database update
```

Run the backend API:

```bash
dotnet run
```

The API should start on:

```text
http://localhost:5174
```

---

### Frontend Setup

Open a new terminal and navigate to the frontend project:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm run dev
```

The frontend should start on:

```text
http://localhost:3000
```

---

### Access the Application

Open:

```text
http://localhost:3000
```

Login using:

```text
Username: admin
Password: 123456
```

---

### Verify Database Connection

Create a user through the application.

Connect to PostgreSQL:

```bash
psql -U postgres -d AdminDashboard
```

Verify the data:

```sql
SELECT * FROM "Users";
```

The newly created user should be stored in the database.

---

### Troubleshooting

#### PostgreSQL Connection Issues

Verify PostgreSQL is running:

```bash
pg_isready
```

Expected output:

```text
localhost:5432 - accepting connections
```

#### Migration Issues

Ensure the database exists:

```sql
CREATE DATABASE "AdminDashboard";
```

Then rerun:

```bash
dotnet ef database update
```

#### Frontend Cannot Connect to Backend

Verify:

- Backend is running
- Frontend is running
- The connection string is configured correctly
- CORS is enabled in `Program.cs`