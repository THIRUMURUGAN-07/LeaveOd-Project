# Leave and OD Approval System

A MERN stack application for managing student leave and on-duty requests with approval workflows for staff and HOD users.

## Stack

- Frontend: React, React Router, Axios
- Backend: Node.js, Express, MongoDB, Mongoose
- Auth: JWT
- Uploads: Multer

## Structure

- `backend` - Express API, authentication, approvals, uploads
- `frontend` - React UI with role-based dashboards

## Features

- JWT signup/login with role-based access
- Student leave/OD application form with document upload
- Staff review dashboard with remarks and status filters
- HOD final approval dashboard with analytics overview
- Personal and global application history views

## Setup

### 1. Backend environment

Create `backend/.env` from `backend/.env.example`.

### 2. Frontend environment

Create `frontend/.env` from `frontend/.env.example`.

### 3. Install dependencies

```bash
npm run install:all
```

### 4. Run development servers

```bash
npm run dev
```

Frontend runs on `http://localhost:5173` and backend on `http://localhost:5000` by default.
