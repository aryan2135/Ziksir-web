# Ziksir — Research, Testing & Consultancy Platform

Ziksir is being developed as a B2B platform for laboratory discovery, intelligent requirement matching, testing requests, and consultancy. The goal is to make it easier for researchers and organizations to find relevant facilities and coordinate work with laboratories.

This repository contains the web application, split into a React frontend and a Node.js/Express backend.

## Application Structure

```text
Ziksir-web/
├── frontend/   # React + Vite + TypeScript web application
└── backend/    # Node.js + Express + TypeScript API
```

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express 5, TypeScript |
| Data | MongoDB via Mongoose |
| Authentication | Passport Google OAuth, JWT, bcrypt |
| Supporting services | Multer uploads, Nodemailer, rate limiting |

## Current Application Areas

- Laboratory and service discovery workflows.
- User requests and equipment-related workflows.
- Image attachments for requests, with file-type and size validation.
- A separate frontend and API backend for independent development.

## Local Development

Use two terminals from the repository root.

### Backend

```bash
cd backend
npm install
npm run dev
```

Configure the environment variables required by the backend before starting it; do not commit real credentials.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend package defines Vite development, production build, lint, and preview scripts.

## Build Checks

```bash
# Frontend production build
cd frontend
npm run build
npm run lint

# Backend TypeScript build
cd ../backend
npm run build
```

## Repository Notes

- Keep credentials and local environment files out of version control.
- Use `.env.example` files containing placeholders when documenting required configuration.
- Product capabilities and performance numbers should only be documented when they are available to verify and share.
