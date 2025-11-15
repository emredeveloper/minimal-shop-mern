# Minimal Shop (MERN)

A lightweight e-commerce demo built with **MongoDB, Express, React, and Node** plus **Bootstrap 5** for styling. It showcases a product catalog, cart management, and a simple checkout form backed by a REST API.

## Features
- Sample product seeding with MongoDB for quick demos.
- REST API (`/api/products`, `/api/orders`) powered by Express and Mongoose.
- React + Vite frontend with React-Bootstrap components and an offcanvas cart.
- Axios-based client helpers and shared TypeScript models.

## Getting Started
### Backend
```bash
cd server
copy .env.example .env   # or: cp .env.example .env
npm install
npm run dev
```
Requires a running local MongoDB instance (defaults to `mongodb://127.0.0.1:27017/mern_ecommerce`).

### Frontend
```bash
cd client
copy .env.example .env
npm install
npm run dev
```
Open the Vite dev server URL (default `http://localhost:5173`) and ensure the backend runs on port 5000.

## Tech Stack
- **Backend:** Node.js, Express, Mongoose, dotenv, cors, nodemon.
- **Frontend:** React 18, TypeScript, Vite, Axios, Bootstrap 5, React-Bootstrap.

## Project Structure
```
mern-project/
├─ server/    # Express API, Mongo models, seed data
└─ client/    # React UI, components, hooks, styles
```
