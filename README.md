# 🎓 College Student Information Portal

A production-quality full-stack web application for displaying student information in a dynamic card-based gallery interface.

---

## 🏗 Tech Stack

| Layer     | Technology                     |
|-----------|-------------------------------|
| Frontend  | React 18, Functional Components + Hooks |
| Styling   | Custom CSS (Playfair Display + DM Sans) |
| Backend   | Node.js + Express.js           |
| API       | RESTful JSON endpoints         |

---

## 📁 Project Structure

```
student-portal/
│
├── backend/
│   ├── server.js                  # Express app entry point
│   ├── routes/
│   │   └── students.js            # Route definitions
│   └── controllers/
│       └── studentController.js   # Business logic
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── StudentGallery.jsx  # Reusable student card
│       │   ├── LoadingSpinner.jsx  # Loading state
│       │   └── ErrorBanner.jsx     # Error state
│       ├── pages/
│       │   └── Dashboard.jsx       # Main page
│       ├── services/
│       │   └── studentService.js   # API layer
│       ├── styles.css              # Global styles
│       ├── App.jsx                 # Root component
│       └── index.js                # React entry point
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v16 or higher
- **npm** v7 or higher

---

### 1. Clone the repository
```bash
git clone https://github.com/your-username/student-portal.git
cd student-portal
```

---

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev       # uses nodemon for hot-reload
# OR
npm start         # production start
```

The API will run at **http://localhost:5000**

Verify it's working:
```
GET http://localhost:5000/api/health
GET http://localhost:5000/api/students
```

---

### 3. Start the Frontend

Open a **new terminal tab/window**:

```bash
cd frontend
npm install
npm start
```

The React app will open at **http://localhost:3000**

> The `"proxy": "http://localhost:5000"` in `frontend/package.json` forwards API calls automatically during development.

---

## 🌐 API Reference

### `GET /api/students`
Returns all student records.

**Response:**
```json
{
  "success": true,
  "count": 8,
  "data": [
    { "id": 1, "name": "Rahul Sharma", "branch": "CSE", "year": 2, "avatar": "RS", "gpa": "8.4" },
    ...
  ]
}
```

---

### `GET /api/students/:id`
Returns a single student by ID.

**Response:**
```json
{
  "success": true,
  "data": { "id": 1, "name": "Rahul Sharma", "branch": "CSE", "year": 2, "avatar": "RS", "gpa": "8.4" }
}
```

---

## ✨ Features

- **Dynamic card gallery** — Students fetched from the backend API
- **Conditional rendering** — "Senior Student" badge for year > 3, "Junior Student" otherwise
- **Default props** — Missing `branch` displays "Branch Not Assigned"
- **Search** — Filter students by name in real time
- **Year filter** — Dropdown to filter by academic year
- **Statistics** — Live total/senior/junior counts in the header
- **Loading state** — Spinner while the API call is in flight
- **Error handling** — Error banner with Retry button on API failure
- **Hover animations** — Cards lift with shadow on hover
- **Responsive** — Works on mobile, tablet, and desktop

---

## 🔧 Environment Variables

Create a `.env` file in `frontend/` to override the API base URL:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🚀 Optional Improvements for Scalability

1. **Database** — Replace the in-memory array with MongoDB or PostgreSQL
2. **Authentication** — Add JWT-based auth with role-based access (admin/student)
3. **Pagination** — Server-side pagination for large student datasets
4. **Search API** — Move search/filter logic to the backend with query params
5. **State management** — Use React Query or Zustand for caching & re-fetching
6. **Deployment** — Docker Compose for containerised dev/prod environments
7. **Testing** — Jest + React Testing Library for unit/integration tests
8. **CI/CD** — GitHub Actions pipeline for automated testing and deployment

---

## 📝 License

MIT © 2024 Student Portal Project
