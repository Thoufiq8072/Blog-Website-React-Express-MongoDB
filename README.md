# React Blog Website

A full-stack blog application built with React + Vite on the frontend and Express + MongoDB on the backend.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Installation](#installation)
- [Run the App Locally](#run-the-app-locally)
- [Available Scripts](#available-scripts)
- [API Endpoints](#api-endpoints)
- [Troubleshooting](#troubleshooting)

## Project Overview

This project includes:

- A React frontend (Vite) for listing, creating, viewing, and deleting blog posts.
- An Express backend API connected to MongoDB.
- EmailJS integration for the contact form.
- Bootstrap-based responsive UI and light/dark theme toggle.

## Tech Stack

- Frontend: React 19, Vite 7, React Router, Axios, Bootstrap 5
- Backend: Node.js, Express 5, Mongoose
- Database: MongoDB
- Other: EmailJS

## Features

- Paginated post listing (`/`)
- Create new post (`/create`)
- Read single post (`/posts/:id`)
- Delete post from post cards
- Contact form with EmailJS (`/contact`)
- Theme toggle with `localStorage` persistence

## Project Structure

```text
React-Blog-Website/
├─ backend/
│  ├─ controllers/
│  ├─ models/
│  ├─ routes/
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

## Prerequisites

- Node.js (LTS recommended)
- npm
- MongoDB instance (local or cloud)
- EmailJS account (for contact form)

## Environment Variables

Create environment files for both frontend and backend:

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

Use these keys:

- `PORT` - Backend server port (default: `5000`)
- `MONGODB_URI` - MongoDB connection URI
- `DB_NAME` - MongoDB database name
- `COLLECTION_NAME` - MongoDB collection name
- `VITE_EMAILJS_SERVICE_ID` - EmailJS service ID
- `VITE_EMAILJS_TEMPLATE_ID` - EmailJS template ID
- `VITE_EMAILJS_PUBLIC_KEY` - EmailJS public key

Important:
- Vite only exposes variables prefixed with `VITE_` to frontend code.
- Backend reads variables from `backend/.env` when started using `cd backend ` then `node server.js`.
- The frontend is configured to call `/api/*`, and Vite proxies it to `http://localhost:5000`.

## Installation

Install dependencies for both frontend and backend:

```bash
# from project root
npm install

# install backend dependencies
cd backend
npm install
cd ..
```

## Run the App Locally

Run backend and frontend in separate terminals.

1. Start backend server (Express API)

```bash
cd backend
npm start
```

Backend runs on: `http://localhost:5000`

2. Start frontend dev server (Vite)

```bash
# from project root
npm run dev
```

Frontend runs on: `http://localhost:5173` (default Vite port)

## Available Scripts

Root (`package.json`):

- `npm run dev` - Start Vite dev server
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

Backend (`backend/package.json`):

- `npm start` - Start Express server

## API Endpoints

Base URL: `http://localhost:5000/api`

- `GET /posts?page=1&limit=10` - Get paginated posts
- `GET /posts/:id` - Get one post by ID
- `POST /posts` - Create a post  
  Required body fields:
  - `title` (string)
  - `content` (string, min length 10)
- `DELETE /posts/:id` - Delete a post by ID

## Troubleshooting

- If frontend requests fail with `404` on `/api/*`, confirm backend is running on port `5000`.
- If MongoDB connection fails, verify `MONGODB_URI` and `DB_NAME`.
- If contact form fails, verify all `VITE_EMAILJS_*` values and your EmailJS template configuration.
