# 🏡 HouseRent – House Rental Management System

A full-stack web application designed to simplify the house rental process by connecting property owners and tenants through a user-friendly platform.

## 🌐 Live Demo

**Live Website:** https://house-rent-k18jrauwo-myamuna007.vercel.app/

**GitHub Repository:** https://github.com/myamuna007/HouseRent

**Backend API:** https://houserent-api-1tj2.onrender.com/

## 📌 Project Overview

HouseRent is a MERN-based house rental management system that allows property owners to list their rental properties and tenants to explore available houses and submit rental requests.

The application provides a simple and convenient platform for managing house listings and rental interactions.

## ✨ Features

- User Registration and Login
- Owner and Tenant user roles
- Browse available rental properties
- View detailed house information
- Add new house listings
- Manage rental requests
- Dashboard for users
- Responsive and user-friendly interface
- Backend API integration
- MongoDB database connectivity

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| CSS | Styling and layout |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling |
| JWT | Authentication |
| Axios | API communication |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Git & GitHub | Version control |

## 🏗️ Project Structure

```text
HouseRent/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── api.js
│   ├── App.jsx
│   └── App.css
│
├── public/
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/myamuna007/HouseRent.git
cd HouseRent
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure frontend environment

Create a `.env` file in the frontend project directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start the frontend

```bash
npm run dev
```

### 5. Configure backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
CLIENT_URL=http://localhost:5173
```

### 6. Start the backend

```bash
npm start
```

The application will run locally with the frontend and backend connected.

## 🚀 Deployment

- Frontend deployed using Vercel.
- Backend deployed using Render.
- Database hosted using MongoDB Atlas.

## 👩‍💻 Developed By

**Yamuna M**

MERN Stack Developer

GitHub: https://github.com/myamuna007

---

⭐ If you find this project useful, feel free to explore the repository!
