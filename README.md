# 📸 InstaVision  

An **Instagram-inspired full-stack web app** where users can upload photos and instantly get **AI-powered captions**.  
Built with **React (frontend)** and **Node.js + Express + MongoDB (backend)**, with real-time updates and secure file uploads.  

---

## 🚀 Features  
- 🔑 **Authentication** – Secure signup & login with JWT  
- 📂 **Photo Uploads** – Upload & store images via Multer + ImageKit  
- 🤖 **AI Captions** – Auto-generate captions using Google GenAI  
- ⚡ **Real-time Updates** – Socket.io integration  
- 🎨 **Frontend** – React + Vite + React Router for smooth UI/UX  
- 🛠️ **Backend** – Express + MongoDB + Mongoose for APIs  

---

## 📂 Project Structure  
InstaVision/
│── backend/                   # Node.js + Express + MongoDB + AI Caption API
│   │── src/
│   │   │── config/             # DB & cloud configs (MongoDB, ImageKit, etc.)
│   │   │── controllers/        # Request handlers (auth, posts, captions)
│   │   │── middlewares/        # Auth & validation middlewares
│   │   │── models/             # Mongoose models (User, Post, Comment, Like)
│   │   │── routes/             # Express routes (auth, posts, uploads)
│   │   │── services/           # AI service, storage service, etc.
│   │   │── utils/              # Helper functions (token, error handling)
│   │   │── app.js              # Express app setup
│   │   └── server.js           # Server entry point
│   │
│   ├── .env.example            # Example environment variables
│   ├── package.json
│   └── README.md
│
│── frontend/                  # React + Vite client app
│   │── src/
│   │   │── assets/             # Static assets (images, icons)
│   │   │── components/         # Reusable UI components (Navbar, Card, etc.)
│   │   │── pages/              # App pages (Home, Login, Profile, Upload)
│   │   │── hooks/              # Custom React hooks
│   │   │── context/            # Context API for auth, posts
│   │   │── services/           # API calls (Axios / Fetch wrappers)
│   │   │── App.jsx             # Main React component
│   │   └── main.jsx            # React entry point
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
│
│── README.md                  # Root documentation (for GitHub)
