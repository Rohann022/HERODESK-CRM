# HeroDesk CRM

A modern Full Stack CRM (Customer Relationship Management) application built with React, Node.js, Express, Prisma, and PostgreSQL.

The application allows businesses to collect leads from a public website and manage them through a secure admin dashboard.

---

## Live Demo

Frontend (Vercel)

https://YOUR-VERCEL-LINK.vercel.app

Backend (Render)

https://herodesk-crm-backend.onrender.com

GitHub Repository

https://github.com/Rohann022/HERODESK-CRM

---

## Features

### Public Website

- Responsive landing page
- Hero section
- Services section
- Why Choose Us section
- Contact form
- Lead submission

### Admin Dashboard

- Secure JWT Login
- Protected Routes
- Dashboard Statistics
- Lead Management
- View all leads
- Update lead status
- Delete leads
- Responsive UI

---

## Dashboard Features

- Total Leads
- New Leads
- Qualified Leads
- Closed Leads
- Status Chart
- Lead Table

---

## Authentication

- JWT Authentication
- Protected Dashboard Routes
- Login using Admin Credentials
- Logout functionality
- Token stored in Local Storage

---

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS v4
- React Hot Toast
- Recharts
- React Icons

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (Neon)
- JWT
- Zod Validation
- Bcrypt

### Deployment

Frontend

- Vercel

Backend

- Render

Database

- Neon PostgreSQL

---

## Folder Structure

```
client/
server/
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Rohann022/HERODESK-CRM.git
```

### Install Client

```bash
cd client
npm install
npm run dev
```

### Install Server

```bash
cd server
npm install
npm run dev
```

---

## Environment Variables

### Server (.env)

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
PORT=5000
```

### Client (.env)

```env
VITE_API_URL=https://herodesk-crm-backend.onrender.com/api
```

---

## API Endpoints

### Authentication

POST

```
/api/auth/login
```

### Leads

GET

```
/api/leads
```

POST

```
/api/leads
```

PATCH

```
/api/leads/:id
```

DELETE

```
/api/leads/:id
```

GET

```
/api/leads/stats
```

---

## Admin Credentials

Email

```
admin@example.com
```

Password

```
your_admin_password
```

Replace with your seeded credentials.

---

## Features Implemented

- Public Landing Page
- Contact Form
- Lead Creation
- JWT Login
- Protected Dashboard
- Dashboard Statistics
- Lead Management
- Update Lead Status
- Delete Lead
- Prisma ORM
- PostgreSQL Database
- API Validation using Zod
- Activity Logging
- Responsive Design
- Deployment on Vercel & Render

---

## Future Improvements

- Search and Filter Leads
- Pagination
- Admin Profile
- Multiple Admin Roles
- Email Notifications
- Lead Notes
- Export Leads to CSV
- Dark/Light Theme

---

## Author

Rohan

GitHub

https://github.com/Rohann022
