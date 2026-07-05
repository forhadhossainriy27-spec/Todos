# 📝 MERN Todo App

A full-stack Todo Application built with the MERN Stack (MongoDB, Express.js, React, Node.js). Users can create, read, update, delete, and mark todos as completed.

---

## 🚀 Features

### Backend

- ✅ Create Todo
- ✅ Get All Todos
- ✅ Get Single Todo
- ✅ Update Todo
- ✅ Delete Todo
- ✅ Toggle Complete/Incomplete
- ✅ MongoDB Integration
- ✅ RESTful API
- ✅ Error Handling
- ✅ Mongoose Validation

### Frontend

- ✅ React + Vite
- ✅ Axios API Integration
- ✅ Tailwind CSS
- ✅ Add Todo
- ✅ View Todos
- ✅ Edit Todo
- ✅ Delete Todo
- ✅ Complete / Incomplete Toggle
- ✅ Responsive Layout

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- Axios

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- Dotenv

---

# 📂 Project Structure

```
todo-app/
│
├── backend/
│   ├── controllers/
│   │     todoController.js
│   ├── models/
│   │     Todo.js
│   ├── routes/
│   │     todoRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │     TodoForm.jsx
    │   │     TodoItem.jsx
    │   │     TodoList.jsx
    │   ├── pages/
    │   │     Home.jsx
    │   ├── services/
    │   │     todoService.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── package.json
```

---

# ⚙️ Installation

## 1. Clone the repository

```bash
git clone <repository-url>
```

---

## 2. Install Backend

```bash
cd backend

npm install
```

Create `.env`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run backend

```bash
npm run dev
```

---

## 3. Install Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend URL

```
http://localhost:5173
```

Backend URL

```
http://localhost:5000
```

---

# 📡 API Endpoints

## Create Todo

```
POST /api/todos
```

Body

```json
{
  "title": "Learn MERN"
}
```

---

## Get All Todos

```
GET /api/todos
```

---

## Get Single Todo

```
GET /api/todos/:id
```

---

## Update Todo

```
PUT /api/todos/:id
```

Body

```json
{
  "title": "Learn React",
  "completed": true
}
```

---

## Delete Todo

```
DELETE /api/todos/:id
```

---

# 📌 Todo Schema

```javascript
{
  title: String,
  completed: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

# 🔄 Application Flow

```
User

↓

React Form

↓

Axios

↓

Express API

↓

MongoDB

↓

Response

↓

React UI Update
```

---

# 📷 Current UI

```
------------------------------------

📝 Todo App

[ Enter Todo........ ] [ Add ]

☐ Learn React

            Edit Delete

☑ Learn Express

            Edit Delete

------------------------------------
```

---

# 🎯 Current Features Completed

- [x] Backend Setup
- [x] MongoDB Connection
- [x] Todo Model
- [x] Create API
- [x] Get All API
- [x] Get Single API
- [x] Update API
- [x] Delete API
- [x] React Setup
- [x] Tailwind CSS
- [x] Axios Setup
- [x] Todo Form
- [x] Todo List
- [x] Add Todo
- [x] Edit Todo
- [x] Delete Todo
- [x] Toggle Complete

---

# 🚀 Future Improvements (Upcoming)

- Search Todo
- Filter Todos
- Pagination
- Toast Notifications
- Loading Spinner
- Authentication (JWT)
- User Login/Register
- Dark Mode
- Due Date
- Priority
- Categories
- Deploy on Vercel + Render

---

# 👨‍💻 Author

**Forhad Hossain**

Learning MERN Stack step by step 🚀

---

## ⭐ If you like this project

Give this project a ⭐ on GitHub.