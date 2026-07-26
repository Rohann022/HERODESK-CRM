# HeroDesk CRM

HeroDesk CRM is a Full Stack Customer Relationship Management (CRM) application that enables businesses to collect leads through a public landing page and manage them through a secure admin dashboard.

The project is built using React, Node.js, Express.js, Prisma ORM, and PostgreSQL, with JWT-based authentication for secure access.

---

# Live Demo

### Frontend (Vercel)

https://YOUR-VERCEL-LINK.vercel.app

### Backend (Render)

https://herodesk-crm-backend.onrender.com

### GitHub Repository

https://github.com/Rohann022/HERODESK-CRM

---

# Features

## Public Website

- Modern responsive landing page
- Hero Section
- Services Section
- Why Choose Us Section
- Contact Form
- Lead Generation Form

## Admin Dashboard

- Secure Admin Login
- JWT Authentication
- Protected Routes
- Dashboard Overview
- Dashboard Statistics
- Lead Management
- Responsive Admin Panel

## Lead Management

- View all leads
- Create new leads from landing page
- Update lead status
- Delete leads
- Activity logging

## Dashboard Analytics

- Total Leads
- New Leads
- Qualified Leads
- Closed Leads
- Statistics Chart

---

# Tech Stack

## Frontend

- React
- Vite
- React Router
- Axios
- Tailwind CSS v4
- Recharts
- React Hot Toast
- React Icons

## Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (Neon)
- JWT Authentication
- Bcrypt
- Zod Validation

---

# Database

PostgreSQL hosted on Neon

Database Models

- Admin
- Lead
- ActivityLog

---

# Authentication

- JWT Login
- Protected Routes
- Token stored in Local Storage
- Logout Support

---

# API Endpoints

## Authentication

### Login

```
POST /api/auth/login
```

---

## Leads

### Get All Leads

```
GET /api/leads
```

### Create Lead

```
POST /api/leads
```

### Update Lead Status

```
PATCH /api/leads/:id
```

### Delete Lead

```
DELETE /api/leads/:id
```

### Dashboard Statistics

```
GET /api/leads/stats
```

---

# Project Structure

```
HERODESK-CRM

│
├── client
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── server
│   ├── controllers
│   ├── middleware
│   ├── prisma
│   ├── routes
│   ├── validations
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Rohann022/HERODESK-CRM.git
```

---

## Client Setup

```bash
cd client

npm install

npm run dev
```

---

## Server Setup

```bash
cd server

npm install

npm run dev
```

---

# Environment Variables

## Server (.env)

```env
DATABASE_URL=YOUR_DATABASE_URL

JWT_SECRET=YOUR_SECRET

PORT=5000
```

## Client (.env)

```env
VITE_API_URL=https://herodesk-crm-backend.onrender.com/api
```

---

# Admin Credentials

Use the admin credentials created during database seeding.

Example

Email

```
admin@example.com
```

Password

```
********
```

---

# Deployment

## Frontend

- Vercel

## Backend

- Render

## Database

- Neon PostgreSQL

---

# Features Implemented

- Responsive Landing Page
- Lead Collection Form
- JWT Authentication
- Protected Dashboard
- Dashboard Statistics
- Lead Management
- View Leads
- Update Lead Status
- Delete Lead
- Activity Logs
- Prisma ORM
- PostgreSQL Database
- Zod Validation
- Vercel Deployment
- Render Deployment

---

# Future Improvements

- Search Leads
- Filter Leads
- Pagination
- Lead Notes
- Export Leads (CSV / Excel)
- Multiple Admin Roles
- Email Notifications
- Profile Management
- Dark Mode

---

# Author

**Rohan**

GitHub

https://github.com/Rohann022

---

# License

This project was developed for learning and assessment purposes.