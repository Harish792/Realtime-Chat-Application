# Realtime Chat Application

A modern, responsive, and secure full-stack Realtime Chat Application built with the MERN stack (MongoDB, Express, React, Node.js), powered by Socket.io for instant messaging, Cloudinary for media uploads, and enhanced with Arcjet security.

---

## 🚀 Features

- **Real-time Messaging**: Instant message delivery and receipt using Socket.io.
- **User Authentication**: Secure signup and login with JSON Web Tokens (JWT) stored in HTTP-only cookies and password hashing with bcryptjs.
- **Media Sharing**: Image uploading and sharing in chat threads via Cloudinary integration.
- **User Profiles**: Custom user avatars, profile customization, and status management.
- **Active Status Tracking**: See who is online or offline in real-time.
- **Arcjet Security Integration**: Advanced protection including rate limiting, bot protection, and request inspect features.
- **Responsive UI/UX**: Sleek, modern interface built with React, Vite, and Tailwind CSS.
- **Email Notifications**: Integrated email features using Resend.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (if configured)
- **Icons**: Lucide React (or equivalent)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose ODM)
- **Real-time Communication**: Socket.io
- **Security & Rate Limiting**: Arcjet
- **File Storage**: Cloudinary
- **Email Delivery**: Resend
- **Authentication**: JWT, cookie-parser, bcryptjs

---

## 📂 Project Structure

```
Real Time Chat App/
├── backend/            # Express.js Server
│   ├── src/
│   │   ├── controllers/# Route controller logic
│   │   ├── emails/     # Email template configs
│   │   ├── lib/        # Database and external connections
│   │   ├── middleware/ # Auth & validation middlewares
│   │   ├── models/     # Mongoose Schemas
│   │   ├── routes/     # API Endpoints
│   │   └── server.js   # Express and Socket.io setup entry point
│   ├── package.json
│   └── .env            # Backend Environment Variables (ignored by Git)
├── frontend/           # React + Vite Client
│   ├── src/            # React Components, Pages, Assets
│   ├── public/
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
├── .gitignore          # Root Gitignore file
└── README.md           # Project Documentation (this file)
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** (v16+ recommended)
- **npm** (comes with Node.js)
- **MongoDB** (local installation or MongoDB Atlas URI)

---

### Setup Instructions

#### 1. Clone the Repository
```bash
git clone https://github.com/Harish792/Realtime-Chat-Application.git
cd "Real Time Chat App"
```

#### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` root directory and fill in your credentials:
   ```env
   PORT=5001
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   RESEND_API_KEY=your_resend_api_key
   ARCJET_KEY=your_arcjet_api_key
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

#### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```

---

## 🔒 Security Best Practices

- **HTTP-Only Cookies**: JWTs are stored in HTTP-only cookies to mitigate XSS (Cross-Site Scripting) attacks.
- **Arcjet Protection**: The backend is protected against malicious bots, spam, and rate-limited to avoid abuse.
- **Environment Variables**: Sensitive configuration keys are safely managed via environment variables and excluded from source control.

---

## 📝 License

This project is licensed under the [ISC License](backend/package.json). See package configs for more details.
