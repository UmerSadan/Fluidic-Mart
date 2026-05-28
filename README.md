# 🛒 JK — Product Store

**A full-stack MERN product management application with an editorial, luxury design.**

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-v5-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![React](https://img.shields.io/badge/React-v19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-v8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Chakra UI](https://img.shields.io/badge/Chakra_UI-v3-319795?style=flat-square&logo=chakraui&logoColor=white)](https://chakra-ui.com/)


---

## 📖 Table of Contents

1. [About The Project](#-about-the-project)
2. [Tech Stack](#-tech-stack)
3. [Project Structure](#-project-structure)
4. [Features](#-features)
5. [Getting Started](#-getting-started)
   - [Prerequisites](#prerequisites)
   - [Installation](#installation)
   - [Environment Variables](#environment-variables)
   - [Running the App](#running-the-app)
6. [API Reference](#-api-reference)
7. [Frontend Pages](#-frontend-pages)
8. [Scripts Reference](#-scripts-reference)
9. [Contributing](#-contributing)


---

## 📌 About The Project

**Luminate** is a full-stack MERN (MongoDB, Express, React, Node.js) product management application. It allows users to **create**, **view**, **update**, and **delete** products through a clean REST API, presented via a luxury editorial-style frontend inspired by high-end product catalogues.

The project was built as a first introduction to the MERN stack, demonstrating how a React frontend communicates with an Express/Node.js backend through a REST API, with MongoDB Atlas used as the cloud database.

---

## 🛠 Tech Stack

### Backend

| Technology | Purpose |
|---|---|
| **Node.js** | JavaScript runtime environment |
| **Express v5** | Web server framework & REST API |
| **Mongoose v9** | MongoDB object modeling (ODM) |
| **dotenv** | Loading environment variables from `.env` |
| **nodemon** | Auto-restarting server during development |
| **cross-env** | Cross-platform environment variable setting |

### Frontend

| Technology | Purpose |
|---|---|
| **React v19** | UI component library |
| **Vite v8** | Development server & bundler |
| **Chakra UI v3** | Component library & design system |
| **Zustand** | Lightweight global state management |
| **React Router v7** | Client-side page routing |
| **React Icons** | Icon library (Lucide set) |

### Database

| Technology | Purpose |
|---|---|
| **MongoDB Atlas** | Cloud-hosted NoSQL database |

---

## 📁 Project Structure

```
1st Proj/
│
├── backend/                        # Express + Node.js server
│   ├── config/
│   │   └── db.js                   # MongoDB connection logic
│   ├── controller/
│   │   └── product.controller.js   # Business logic for all CRUD operations
│   ├── model/
│   │   └── Product.model.js        # Mongoose schema & model definition
│   ├── routes/
│   │   └── product.route.js        # API route definitions (URLs → controllers)
│   └── server.js                   # App entry point — Express setup & server start
│
├── frontend/                       # React + Vite application
│   ├── public/                     # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                 # Chakra UI provider & color-mode utilities
│   │   │   ├── EditModal.jsx       # Inline product edit modal
│   │   │   ├── Navbar.jsx          # Top navigation bar
│   │   │   └── ProductCard.jsx     # Individual product display card
│   │   ├── pages/
│   │   │   ├── CreatePage.jsx      # Add new product form (with live preview)
│   │   │   └── HomePage.jsx        # Product grid listing
│   │   ├── store/
│   │   │   └── useProductStore.js  # Zustand store — all API calls & product state
│   │   ├── App.jsx                 # Root component — routing & layout
│   │   └── main.jsx                # React entry point
│   ├── index.html                  # HTML shell with Google Fonts
│   ├── vite.config.js              # Vite config — alias & /api proxy to backend
│   └── package.json                # Frontend dependencies
│
├── .env                            # Environment variables (NOT committed to git)
├── .gitignore
├── package.json                    # Root scripts & backend dependencies

```

---

## ✨ Features

- 📦 **Full CRUD** — Create, Read, Update, and Delete products
- 🎨 **Editorial UI** — Warm cream palette, bold Playfair Display typography, and gold accents
- 🌙 **Dark / Light Mode** — Toggle between themes, persisted via Chakra UI
- 👁 **Live Preview** — Create Product page shows a real-time preview card as you type
- ✏️ **Inline Editing** — Edit any product in a focused modal without leaving the page
- 🗑️ **Instant Delete** — Remove products with instant UI feedback, no page reload
- 📱 **Responsive Layout** — Works on mobile, tablet, and desktop
- ⚡ **Zustand State** — Global product state with no prop drilling
- 🔁 **Vite API Proxy** — Frontend `/api` calls are proxied to the backend, eliminating CORS issues in development

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier is enough)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/luminate-product-store.git
cd luminate-product-store
```

**2. Install all dependencies**

```bash
npm run build
```

> This installs dependencies for both the root (backend) and the frontend auto-matically.

### Running the App

You need **two terminals** running simultaneously.

**Terminal 1 — Backend**

```bash
npm run dev
```

**Terminal 2 — Frontend **

```bash
cd frontend
npm run dev
```

---

### Create a Product

```http
POST /api/products
```

**Request Body:**

```json
{
  "name": "Marble Table Lamp",
  "price": "299",
  "image": "https://example.com/lamp.jpg"
}
```

| Field | Type | Required |
|---|---|---|
| `name` | String | Yes |
| `price` | String | Yes |
| `image` | String (URL) | Yes |

### Update a Product

```http
PUT /api/products/:id
```

| Parameter | Type | Description |
|---|---|---|
| `id` | String | MongoDB ObjectId of the product |

**Request Body:** Same fields as Create — send only the fields you want to update.

### Delete a Product

```http
DELETE /api/products/:id
```

| Parameter | Type | Description |
|---|---|---|
| `id` | String | MongoDB ObjectId of the product |

---

## 🖥 Frontend Pages

| Route | Page | Description |
|---|---|---|
| `/` | **Home Page** | Displays all products in a responsive grid with Edit and Delete actions |
| `/create` | **Create Page** | Form to add a new product with a live preview card that updates as you type |

---

## 📜 Scripts Reference

| Script | Command | Description |
|---|---|---|
| Dev server (backend) | `npm run dev` | Starts Express with nodemon (hot-reload) |
| Production server | `npm start` | Starts Express in production mode |
| Install & build all | `npm run build` | Installs deps for root + frontend, then builds the React app |
| Frontend dev server | `cd frontend && npm run dev` | Starts the Vite dev server |
| Build frontend only | `cd frontend && npm run build` | Produces optimized bundle in `frontend/dist/` |

---


---

Built with **MERN Stack** — MongoDB · Express · React · Node.js
