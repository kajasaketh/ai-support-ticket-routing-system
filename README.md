# 🎫🤖 AI-Powered Support Ticket Routing System

An end-to-end full-stack MERN application that allows users to submit support tickets and automatically routes them using Google Gemini AI based on ticket priority and category. Admins can securely manage tickets, update workflow status, and analyze real-time metrics through an interactive dashboard.

---

## 📌 Project Overview

This project simulates a real-world customer support system where:

- Users submit issues
- AI classifies and prioritizes tickets
- Admins manage and resolve tickets
- Analytics provide insights into support operations

---

## 🔹 Features

### 👤 User Side

- Submit support tickets with name, email, title, and description
- Automatic AI-based classification
- Clean and simple ticket submission UI

### 🧑‍💼 Admin Side

- Secure admin login (password stored in environment variables)
- Protected admin routes using React Router
- View all tickets with user details
- Update ticket status (Open → In Progress → Closed)
- Auto-refresh dashboard metrics
- Visual analytics using charts
- Logout with session handling

---

## 🧠 AI Integration (Google Gemini)

- Uses Google Gemini AI to:
  - Classify ticket category
  - Assign priority
  - Route tickets to appropriate support queues
- Includes fallback logic to ensure system reliability

---

## 🛠 Tech Stack

### Frontend

- React.js
- Axios
- React Router DOM
- Chart.js
- react-chartjs-2

### Backend

- Node.js
- Express.js
- MongoDB (Mongoose)
- Google Gemini AI API
- dotenv
- cors

---

## 📊 Admin Dashboard Metrics

- Total tickets
- Tickets by category
- Tickets by priority
- Tickets by status

---

## 🔐 Authentication

- Simple admin authentication using protected routes
- Admin password stored securely in `.env`
- Session handling with logout

---

## ▶️ How to Run the Project

### Backend

```bash
cd backend
npm install
node server.js

### frontend
```bash 
cd frontend
npm install
npm start
