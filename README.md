# CareerPilot – MERN Career Guidance Platform

An interactive career guidance platform built with the MERN stack to help students and fresh graduates explore career options, analyse their skills, identify skill gaps and follow a learning roadmap.

CareerPilot provides resume-based skill extraction, career recommendations, skill-gap analysis, a personalised learning roadmap and sample job matching.

---

## 1. Project Overview

Choosing a career and knowing which skills a role requires can be difficult for students and fresh graduates. CareerPilot lets users upload a PDF resume, explore career roles, see which skills they are missing for a chosen role, and follow a week-by-week learning roadmap.

Resume skill extraction, career recommendations, skill-gap analysis and roadmaps use **transparent rule-based / keyword-based logic**. They are not a trained machine-learning model.

## 2. Key Features

- **User Authentication:** Registration and login using JWT.
- **Secure Password Storage:** Passwords hashed with bcrypt (12 salt rounds).
- **Resume Upload:** PDF-only upload (max 5 MB) with text and skill extraction.
- **Career Exploration:** Browse seeded career roles and their required skills.
- **Career Recommendations:** Top role matches based on the user's skills.
- **Skill Gap Analysis:** Select a target role and see matched skills, missing skills and a readiness percentage.
- **Learning Roadmap:** Missing skills turned into a weekly plan.
- **Job Matching:** Sample (demo) job listings ranked against the user's skills.
- **Protected Dashboard:** Private pages available only after login.
- **Validation and Error Handling:** `express-validator` on auth inputs, JSON error responses, ObjectId and missing-user checks on the skill-gap endpoint.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router, Axios, lucide-react |
| Styling | Plain CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| File Upload / Parsing | Multer, pdf-parse |
| Security / Logging | Helmet, CORS, Morgan |
| Validation | express-validator |
| Testing | Jest, Supertest |
| Development Tools | VS Code, GitHub, Code0 |

## 4. Application Architecture

CareerPilot follows a client–server architecture.

- **Frontend:** React and Vite provide the UI. A single Axios client attaches the JWT from `localStorage` to every request.
- **Backend:** Express exposes a REST API. Routes handle feature logic; authentication has a dedicated controller; a central error handler returns JSON errors.
- **Authentication:** On login the server issues a JWT (7-day expiry). Middleware verifies the token on protected routes and sets `req.userId`.
- **Database:** MongoDB stores users, resumes and career roles.
- **Resume Processing:** Uploaded PDFs are saved with Multer, parsed with `pdf-parse`, and matched against a keyword list.
- **Career Guidance:** Rule-based comparison of user skills with each role's required skills.

### Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React + Vite Frontend]
    B --> C[Express REST API]
    C --> D[JWT Authentication Middleware]
    D --> E[Route Handlers and Business Logic]
    E --> F[(MongoDB)]
    E --> G[Resume Upload and Skill Extraction]
    E --> H[Career Recommendation]
    H --> I[Skill Gap Analysis]
    I --> J[Learning Roadmap]
    E --> K[Sample Job Matching]
```

### Data Models

- **User:** name, unique email, hashed password (`select: false`), skills, education, targetRole.
- **Resume:** user reference, original and stored file names, extracted text, extracted skills, file size.
- **CareerRole:** unique title, description, category, required skills, learning resources.

## 5. Project Folder Structure

```text
CareerPilot-MERN/
├── backend/
│   ├── scripts/
│   │   └── seed.js
│   ├── src/
│   │   ├── controllers/
│   │   │   └── authController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── models/
│   │   │   ├── CareerRole.js
│   │   │   ├── Resume.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   ├── utils/
│   │   │   └── skills.js
│   │   └── app.js
│   ├── tests/
│   │   ├── health.test.js
│   │   └── validation.test.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── index.html
├── screenshots/
├── README.md
└── .gitignore
```

## 6. Installation and Setup

### Prerequisites

- Node.js 20 or above
- npm
- MongoDB Community Server or MongoDB Atlas
- Visual Studio Code and Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/pathanekhara/CareerPilot-MERN.git
cd CareerPilot-MERN
```

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set your own values:

```env
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/careerpilot_mern
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Seed the career roles and start the API:

```bash
npm run seed
npm run dev
```

The API runs at `http://localhost:8000`.

### Step 3: Frontend Setup

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL, usually `http://localhost:5173`. The frontend uses `http://localhost:8000/api` by default; override it with `VITE_API_URL` if needed (see `frontend/.env.example`).

## 7. Main API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | No | Service health check |
| POST | `/api/auth/register` | No | Register a new user |
| POST | `/api/auth/login` | No | Log in and receive a JWT |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/dashboard` | Yes | Dashboard overview |
| POST | `/api/resumes` | Yes | Upload a PDF resume |
| GET | `/api/resumes/latest` | Yes | Latest resume analysis |
| GET | `/api/careers` | Yes | Browse career roles |
| POST | `/api/careers/recommend` | Yes | Role recommendations |
| POST | `/api/skills/gap` | Yes | Skill-gap analysis for a role |
| GET | `/api/roadmap` | Yes | Learning roadmap |
| GET | `/api/jobs/matches` | Yes | Sample job matches |

### Authentication Flow

1. Register: input is validated, the password is hashed with bcrypt and the user is saved. The frontend then redirects to the login page.
2. Login: credentials are checked and a JWT is returned and stored in `localStorage`.
3. Every request sends `Authorization: Bearer <token>`.
4. The auth middleware verifies the token and rejects missing or invalid tokens with `401`.
5. On app start the frontend calls `/api/auth/me` to restore the session.

## 8. Application Screenshots

### Registration
![Registration Page](screenshots/Registration.png)

### Login
![Login Page](screenshots/Login.png)

### Resume Analysis
![Resume Analysis](screenshots/Resume-lab.png)

### Career Recommendations
![Career Recommendations](screenshots/Career-explorer.png)

### Skill Gap Analysis
![Skill Gap Analysis](screenshots/Skill-gap-analysis.png)

### Learning Roadmap
![Learning Roadmap](screenshots/Learning-roadmap.png)

### Job Matches
![Job Matches](screenshots/Job-matches.png)

## 9. Testing

### Automated backend tests (Jest + Supertest)

```bash
cd backend
npm test
```

**Result (run locally):**

```text
Test Suites: 2 passed, 2 total
Tests:       5 passed, 5 total
```

**What is covered:**

- Health endpoint returns 200.
- Unknown route returns a JSON 404.
- `GET /api/dashboard` without a token returns 401.
- Registration with a too-short password returns 400.
- `POST /api/skills/gap` with a malformed `roleId` returns a 4xx JSON error instead of a 500.

### Frontend production build

```bash
cd frontend
npm run build
```

**Result:**

```text
✓ 1641 modules transformed.
dist/index.html                   0.42 kB │ gzip:  0.29 kB
dist/assets/index-dWTlkBwS.css   10.02 kB │ gzip:  3.13 kB
dist/assets/index-RguDu5Tn.js   249.68 kB │ gzip: 83.06 kB
```

The build completes with no warnings after fixing a CSS typo (`.@media`) found in an earlier build.

### Manual testing

The following workflows were exercised manually in the browser: registration, login, protected-route redirect, PDF resume upload, career recommendations, skill-gap analysis, roadmap and job matches.

### Not yet automated

Successful register/login, resume upload validation, recommendations, roadmap and frontend component tests. The frontend has no test files yet.

## 10. Known Limitations

- Resume skill extraction is keyword/substring matching, not a trained model, so it can produce false positives and negatives.
- Career recommendations use predefined role skill lists.
- Job matches are sample/demo data, not live vacancies; no external job API is integrated.
- Uploading a new resume replaces the user's stored skill list instead of merging it.
- Skill-gap analysis requires choosing a role; the roadmap uses the user's saved target role, and there is no UI yet to set it, so it falls back to the first seeded role.
- Invalid-ObjectId and missing-user handling has so far only been added to the skill-gap endpoint; other routes still need the same checks.
- Multer file-size and file-type errors currently fall through to the generic error handler.
- No rate limiting on login/registration, and the JWT is stored in `localStorage`.
- Uploaded PDF files are not deleted after processing.
- Most of the UI is in a single `App.jsx` file and should be split into pages and components.
- Automated test coverage is limited (see Section 9).

## 11. Code0 Usage Experience

Code0 (VS Code extension) was used as an analysis, planning and implementation assistant. All its output was reviewed before being kept. The first Code0 attempt to execute its own plan failed because the project folder was not open as the workspace; I fixed the setup and re-ran with a focused prompt (Activity 3).

### Activity 1: Architecture and risk analysis (read-only)

- **Task:** Asked Code0 to explain the frontend, backend, models, routes and authentication flow, and to identify problems, without modifying files.
- **How Code0 helped:** It mapped the project structure and produced a list of potential issues (no ObjectId validation, Multer errors falling to a generic 500, no login rate limiting, resume upload overwriting all skills, token stored in `localStorage`, minimal test coverage).
- **What I verified independently:** I compared its findings against the source code. Most points were accurate (for example, `skillRoutes.js` did not validate `roleId`, and `resumeRoutes.js` replaced the user's whole skill list on every upload). One point was inaccurate: it described `/api/roadmap` as taking a `roleId` query parameter, but `roadmapRoutes.js` actually uses the user's saved `targetRole` (or the first seeded role), so I did not act on that point.
- **Outcome:** A prioritised list of improvements, which became the Known Limitations and Future Enhancements sections.

### Activity 2: Planning backend validation fixes

- **Task:** Asked Code0 to plan fixes for invalid ObjectIds, resume upload validation, Multer error handling, consistent error responses and missing-user handling, without changing existing response structures.
- **How Code0 helped:** It produced a three-task plan naming the files to change (`app.js`, `resumeRoutes.js`, `careerRoutes.js`, `skillRoutes.js`, `roadmapRoutes.js`, `dashboardRoutes.js`, `jobRoutes.js`) plus tests.
- **What I verified independently:** I reviewed the plan against the code and approved it before any change.
- **Outcome:** The plan was approved, but execution failed because the repository was not recognised as the open workspace. Only part of that plan has been implemented (see Activity 3); the rest is listed under Known Limitations.

### Activity 3: Validation tests and skill-gap hardening

- **Task:** Asked Code0 to add Jest/Supertest tests for a missing token, invalid registration input and a malformed `roleId`, without changing API response structures.
- **How Code0 helped:** It added `backend/tests/validation.test.js` and modified `backend/src/routes/skillRoutes.js` to return `400` for a malformed `roleId` and `404` when the authenticated user no longer exists.
- **What I verified independently:** I re-ran `npm test` myself (2 suites, 5 tests passing), read the `git diff`, and checked that each new test asserts a specific status code and JSON error shape.
- **Outcome:** Three new automated tests and a skill-gap endpoint that returns a clear JSON error instead of a 500 on bad input.

## 12. Security Considerations

- Passwords are hashed with bcrypt.
- JWT authentication protects private endpoints; `password` is excluded from queries by default.
- Helmet sets security headers and CORS is limited to the configured client origin.
- PDF-only uploads with a 5 MB limit.
- Secrets live in environment variables; `.env`, `uploads/` and `node_modules/` are git-ignored.
- Never commit `.env` files, credentials, real resumes or personal data. Use a strong `JWT_SECRET`.

## 13. Future Enhancements

- Apply ObjectId and missing-user validation to every route, and handle Multer errors as 400/413.
- More automated tests (auth success paths, upload, roadmap) and frontend tests.
- Split `App.jsx` into pages and components; add a target-role selector and editable skills.
- Merge skills across resumes instead of replacing them; delete processed uploads.
- Rate limiting on auth endpoints.
- Live job-search API integration and richer resume analysis.

Thank you for reviewing CareerPilot!