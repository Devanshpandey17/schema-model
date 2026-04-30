# CourseHub — Lab Exam Project

## Prerequisites
- Node.js v18+
- MongoDB running locally on port 27017

## Setup

```bash
npm install
node app.js
```

Visit: http://localhost:3000

---

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/register` | Register form |
| POST | `/register` | Create user |
| GET | `/login` | Login form |
| POST | `/login` | Authenticate user |
| GET | `/logout` | Destroy session & logout |
| GET | `/courses` | List all courses |
| GET | `/course/new` | New course form (auth required) |
| POST | `/courses` | Create course (auth required) |
| GET | `/courses/:id` | Show single course |
| GET | `/courses/:id/edit` | Edit course form (auth required) |
| PUT | `/courses/:id` | Update course (auth required) |
| DELETE | `/courses/:id/delete` | Delete course (auth required) |

---

## Models

### User (userSchema)
- `name` — String, required
- `email` — String, required, unique
- `password` — String, required (bcrypt hashed)
- `gender` — String, required (Male/Female/Other)
- `number` — Number, required
- `coursesEnrolled` — Array of `{ courseName: String }`

### Course (courseSchema)
- `courseName` — String, required, trim *(cannot be edited)*
- `price` — Number, required
- `image` — String, required (file path)
- `duration` — String, required
- `courseStartDate` — Date, required

---

## Notes
- `courseName` is **locked** after creation — the edit form disables this field
- Session-based authentication using `express-session`
- Passwords hashed with `bcryptjs`
- Image uploads handled by `multer` (saved to `public/uploads/`)
- Flash messages for feedback on every action
- `method-override` used for PUT/DELETE from HTML forms
