# 💬 Real-Time Chat Application

A simple real-time chat application built with **Node.js**, **Express**, and **Socket.IO** following the **MVC architecture**. This project is developed for learning backend development, real-time communication, and clean project organization.

---

## ✨ Features

- 👤 Join chat with a username
- 💬 Real-time messaging
- ⌨️ Typing indicator
- 🟢 Online user list
- 📢 User join/leave notifications
- 🏗️ MVC architecture
- 📦 Service & Store separation

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Socket.IO
- JavaScript (CommonJS)

---

## 📂 Project Structure

```
chat-app/
│
├── controllers/
├── services/
├── stores/
├── socket/
├── public/
├── server.js
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/duynguyen1312004/realtime-chat-app.git
```

### 2. Move into the project

```bash
cd realtime-chat-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the project

Development mode

```bash
npm run dev
```

Production mode

```bash
npm start
```

The server will run at:

```
http://localhost:3000
```

---

## 🏛️ Architecture

This project follows the MVC pattern with additional layers to improve maintainability.

```
Socket
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Store
```

### Responsibilities

- **Socket**: Register Socket.IO events
- **Controller**: Receive requests and delegate work
- **Service**: Business logic
- **Store**: Manage in-memory data
- **Client**: User interface

---

## 📸 Demo

> Screenshots and GIF demonstrations will be added soon.

---

## 📌 Future Improvements

- Chat Rooms
- MongoDB Integration
- User Authentication (JWT)
- Private Messaging
- Image & File Sharing
- Message History
- Read Receipts
- Emoji Support
- Docker Deployment
- Redis Integration

---

## 📖 Learning Objectives

This project is built to practice:

- Express.js
- Socket.IO
- MVC Architecture
- Clean Code
- Layered Architecture
- Backend Development

---

## 👨‍💻 Author

**Nguyễn Hữu Duy**

GitHub: https://github.com/duynguyen1312004