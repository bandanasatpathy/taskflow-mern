# TaskFlow MERN

TaskFlow is a full-stack task and project management application built with React, Node.js, Express, and MongoDB. It includes separate administrator and employee workflows, authentication, project membership, task assignment, task status updates, comments, profile requests, and password recovery.

## Live Demo

Frontend: https://taskflow-frontend-bandana.vercel.app

Backend API: https://taskflow-api-nc1l.onrender.com

Backend health check: https://taskflow-api-nc1l.onrender.com/health

## Demo Accounts

Use the following accounts to inspect both application roles:

```text
Admin
Email: taskflow.admin@example.com
Password: TaskFlowAdmin@2026!

Employee
Email: taskflow.employee@example.com
Password: TaskFlowEmployee@2026!
```

These are demo credentials for sample data only. The email addresses are not real inboxes, so password reset is not available for these accounts. Use the credentials directly on the login page.

## Features

- JWT-based authentication
- Role-based access control for admin and employee workflows
- Admin dashboard and employee dashboard
- Employee creation, editing, activation, and deactivation
- Project creation, membership management, updates, and archiving
- Task assignment, filtering, pagination, and status progression
- Task comments and task-detail views
- Employee profile-update requests and admin review
- Password recovery for users with a real email address
- Light and dark theme support
- Responsive React interface

## Technology

- React 19 and React Router
- Node.js and Express
- MongoDB and Mongoose
- JWT and bcryptjs
- Axios
- Nodemailer with Brevo SMTP relay
- Vercel for the frontend
- Render for the backend

## Repository Structure

```text
taskflow-mern/
  backend/
    config/
    src/
    server.js
    package.json
  frontend/
    public/
    src/
    vercel.json
    package.json
  render.yaml
  API_DESIGN.md
  frontend-design.md
```

## Local Setup

From the repository root, install dependencies:

```powershell
cd backend
npm install

cd ..\frontend
npm install
```

Create `backend/.env`:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
FRONTEND_URL=http://localhost:3000
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_brevo_smtp_login
SMTP_PASS=your_brevo_smtp_key
EMAIL_FROM=your_verified_sender_email
```

Create `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:4000
```

Run the backend:

```powershell
cd backend
npm run dev
```

Run the frontend in a second terminal:

```powershell
cd frontend
npm start
```

## Deployment

The backend uses `render.yaml` with `backend` as its root directory. The frontend uses `frontend/vercel.json` and the Vercel project root directory should be set to `frontend`.

Production frontend environment variable:

```text
REACT_APP_API_URL=https://taskflow-api-nc1l.onrender.com
```

Production backend environment variable:

```text
FRONTEND_URL=https://taskflow-frontend-bandana.vercel.app
```

Keep MongoDB, JWT, SMTP, and other secrets in the hosting provider environment settings. Do not commit `.env` files or secret values.

## Documentation

- [API design](API_DESIGN.md)
- [Frontend design](frontend-design.md)
