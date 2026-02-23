# React Blog Website

A full-stack blog platform built with **React (Vite)**, **Express**, and **MongoDB**.

The project supports full CRUD operations for blog posts, including the new **Edit Post** workflow.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Frontend Routes](#frontend-routes)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Installation](#installation)
- [Run Locally](#run-locally)
- [Scripts](#scripts)
- [Troubleshooting](#troubleshooting)

## Project Overview

This project is a full-stack blogging application where users can create, read, edit, and delete posts.

It includes:
- A React frontend with client-side routing
- An Express REST API backend
- MongoDB persistence with Mongoose
- EmailJS-powered contact form
- Bootstrap styling and a persistent light/dark theme toggle

## Tech Stack

| Layer | Technologies | Purpose |
| --- | --- | --- |
| Frontend | React 19, Vite, React Router, Axios, Bootstrap 5 | UI rendering, routing, API requests, responsive styling |
| Backend | Node.js, Express 5 | REST API and server-side logic |
| Database | MongoDB, Mongoose | Data storage and schema-based modeling |
| Utilities | dotenv, cors | Environment configuration and cross-origin support |
| External Service | EmailJS | Contact form email delivery |

## Features

- Paginated post listing on the home page
- Create new blog posts
- View full post details
- Edit existing posts
- Delete posts directly from post cards
- Contact form integration with EmailJS
- About page
- Light/Dark theme toggle with `localStorage`

## Frontend Routes

| Route | Description |
| --- | --- |
| `/` | Home page with paginated posts |
| `/create` | Create a new post |
| `/posts/:id` | View a single post |
| `/edit/:id` | Edit an existing post |
| `/about` | About page |
| `/contact` | Contact form |

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/posts?page=1&limit=10` | Get paginated posts |
| `GET` | `/posts/:id` | Get a single post by ID |
| `POST` | `/posts` | Create a new post |
| `PUT` | `/posts/:id` | Update an existing post |
| `DELETE` | `/posts/:id` | Delete a post |

## Project Structure

```text
React-Blog-Website/
├─ backend/
│  ├─ controllers/
│  ├─ models/
│  ├─ routes/
│  ├─ .env.example
│  ├─ package.json
│  └─ server.js
├─ src/
│  ├─ components/
│  ├─ Pages/
│  ├─ App.jsx
│  └─ main.jsx
├─ .env.example
├─ package.json
└─ vite.config.js
```

## Environment Variables

Create environment files for frontend and backend:

```powershell
# from project root (PowerShell)
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
```

```bash
# from project root (macOS/Linux)
cp .env.example .env
cp backend/.env.example backend/.env
```

### Frontend (`.env`)

| Variable | Description |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |

### Backend (`backend/.env`)

| Variable | Description |
| --- | --- |
| `PORT` | Backend server port (default: `5000`) |
| `MONGODB_URI` | MongoDB connection string |
| `DB_NAME` | MongoDB database name |
| `COLLECTION_NAME` | MongoDB collection name |

## Installation

Install dependencies for both frontend and backend:

```bash
# from project root
npm install

cd backend
npm install
cd ..
```

## Run Locally

Run backend and frontend in separate terminals.

1. Start backend server:

```bash
cd backend
npm start
```

Backend: `http://localhost:5000`

2. Start frontend dev server:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

## Scripts

### Root (`package.json`)

- `npm run dev` - Start Vite dev server
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend (`backend/package.json`)

- `npm start` - Start Express server

## Troubleshooting

- If frontend requests to `/api/*` fail, confirm backend is running on `http://localhost:5000`.
- If MongoDB connection fails, verify `MONGODB_URI` and `DB_NAME` values.
- If contact form submission fails, verify all `VITE_EMAILJS_*` variables and your EmailJS template setup.
