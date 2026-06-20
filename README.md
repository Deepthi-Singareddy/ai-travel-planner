# ✈️ AI Travel Planner

An intelligent full-stack travel planning application that generates personalized travel itineraries, budget estimations, hotel recommendations, and travel packing suggestions using AI.

## 🌍 Overview

AI Travel Planner helps travelers plan trips effortlessly by generating complete day-by-day travel schedules based on their destination, duration, budget, and interests.

The application supports multiple users, secure authentication, personalized dashboards, AI-powered itinerary generation, budget estimation, hotel recommendations, and travel preparation assistance.

---

## 🚀 Live Demo

### Frontend

https://ai-travel-planner-two-gold.vercel.app

### Backend API

https://ai-travel-planner-pjfe.onrender.com

### GitHub Repository

https://github.com/Deepthi-Singareddy/ai-travel-planner

---

## ✨ Features

### 🔐 Authentication & Authorization

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* User-Specific Data Access
* Secure Password Hashing using bcrypt

### 🧳 AI Travel Planning

Generate personalized travel plans using:

* Destination
* Number of Days
* Budget Preference
* Personal Interests

### 📅 Smart Itinerary Generator

Creates structured day-by-day plans.

Example:

Day 1

* City Exploration
* Local Food Experience

Day 2

* Tourist Attractions
* Shopping & Cultural Activities

Day 3

* Adventure Activities
* Local Experiences

### 💰 Budget Estimation

Generates estimated trip expenses:

* Flights
* Accommodation
* Food
* Activities
* Total Cost

### 🏨 Hotel Recommendations

Provides hotel suggestions based on:

* Budget Type
* Destination
* Travel Preferences

### 📦 Travel Packing Assistant

Smart travel checklist generation including:

* Passport
* Travel Documents
* Clothing Essentials
* Electronics
* Travel Accessories

### 👥 Multi-User Support

Every user's trips are completely isolated.

Users cannot:

* Access other users' itineraries
* Modify other users' data
* View other users' trips

---

## 🛠 Tech Stack

### Frontend

* Next.js
* React
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Security

* JWT Authentication
* bcrypt Password Hashing

### AI Integration

* Google Gemini AI

### Deployment

* Vercel (Frontend)
* Render (Backend)

---

## 🏗 Project Architecture

Frontend (Next.js)
↓
REST API
↓
Express.js Backend
↓
Authentication Middleware
↓
MongoDB Atlas
↓
AI Service Layer
↓
Gemini AI

---

## 📂 Project Structure

```bash
ai-travel-planner
│
├── backend
│   ├── config
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   └── server.js
│
├── frontend
│   ├── app
│   ├── components
│   └── public
│
└── README.md
```

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Deepthi-Singareddy/ai-travel-planner.git
```

### Backend Setup

```bash
cd backend

npm install

npm start
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🔒 Security Considerations

* Passwords are hashed using bcrypt.
* JWT-based authentication is used.
* Protected API routes.
* User data isolation enforced.
* Environment variables secured.

---

## 🎯 Key Engineering Decisions

### Why JWT?

Provides stateless authentication and scalable session management.

### Why MongoDB?

Flexible schema design suitable for dynamic AI-generated travel plans.

### Why Gemini AI?

Fast response generation with structured itinerary outputs.

### Why Next.js?

Improved performance, scalability, and deployment experience.

---

## 🚧 Future Enhancements

* Real-Time Weather Integration
* Flight Search Integration
* Interactive Maps
* PDF Trip Export
* Calendar Synchronization
* AI Travel Chat Assistant
* Multi-Language Support

---


## 👩‍💻 Author

**Singareddy Deepthi**

B.Sc Agriculture Graduate → MERN Stack Developer

Skills:

* React.js
* Node.js
* Express.js
* MongoDB
* JavaScript
* REST APIs
* AI Integrations

---

## ⭐ Thank You

Thank you for reviewing this project.

This application demonstrates:

* Full Stack Development
* Authentication & Authorization
* Database Design
* API Development
* AI Integration
* Deployment
* Clean Architecture
* Problem Solving

Built with ❤️ using MERN + AI.
