# CareerPilot – MERN Career Guidance Platform

An interactive career guidance platform built using the MERN stack to help students and fresh graduates explore career opportunities, analyse their skills, identify skill gaps and create learning roadmaps.

CareerPilot provides resume-based skill extraction, career recommendations, personalised learning guidance and sample job matching through a user-friendly web application.

---

## 1. Project Overview

Choosing the right career and understanding the skills required for a particular job role can be challenging for students and fresh graduates.

CareerPilot aims to simplify this process by providing a platform where users can upload their resumes, explore different career roles, analyse missing skills and follow a structured learning roadmap.

The application uses rule-based and keyword-based logic for resume skill extraction and career recommendations.

## 2. Key Features

- **User Authentication:** User registration and login using JWT authentication.
- **Secure Password Storage:** Password hashing using bcrypt.
- **Resume Upload:** Upload PDF resumes for skill extraction and analysis.
- **Career Exploration:** Browse available career roles and their required skills.
- **Career Recommendations:** Get career role recommendations based on available skills.
- **Skill Gap Analysis:** Identify missing skills for a selected career role.
- **Learning Roadmap:** Generate a learning roadmap based on the selected career role and skill gaps.
- **Job Matching:** View sample job matches based on career-related information.
- **Protected Dashboard:** Access personalised dashboard features after authentication.
- **Input Validation:** Backend validation and error handling for API requests.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| File Upload | Multer |
| Logging | Morgan |
| Testing | Vitest, Supertest |
| Development Tools | VS Code, Git, GitHub, Code0 |

## 4. Application Architecture

CareerPilot follows a client-server architecture.

- **Frontend:** React and Vite provide the user interface.
- **Backend:** Node.js and Express handle API requests and business logic.
- **Authentication:** JWT verifies users accessing protected endpoints.
- **Database:** MongoDB stores user profiles, resume information and career roles.
- **Resume Processing:** Uploaded PDF resumes are processed to extract relevant skills.
- **Career Guidance:** Rule-based logic supports career recommendations, skill-gap analysis and learning roadmaps.

### Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React + Vite Frontend]
    B --> C[Express REST API]
    C --> D[JWT Authentication]
    C --> E[Backend Routes and Business Logic]
    E --> F[(MongoDB Database)]
    E --> G[Resume Upload and Skill Extraction]
    E --> H[Career Recommendation Engine]
    H --> I[Skill Gap Analysis]
    I --> J[Learning Roadmap]
    E --> K[Sample Job Matching]
    F --> E
    E --> B
```

## 5. Project Folder Structure

```text
CareerPilot_MERN_Pro/
│
├── backend/
│   ├── src/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   ├── uploads/
│   ├── tests/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── styles.css
│   ├── package.json
│   └── index.html
│
├── screenshots/
│
├── CODE0_ACTIVITY_LOG_TEMPLATE.md
├── README.md
└── .gitignore
```


## 6. Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js 20 or above
- npm
- MongoDB Community Server or MongoDB Atlas
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/CareerPilot-MERN.git
cd CareerPilot-MERN
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 2: Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file by copying `.env.example`.

Configure the required environment variables using your own values. For example:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Use the actual variable names required by your backend `.env.example` file.

Start the backend:

```bash
npm run seed
npm run dev
```

The backend API runs at:

`http://localhost:8000`

### Step 3: Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL shown in your terminal, usually:

`http://localhost:5173`

### Step 4: Database Setup

You can use either:

- Local MongoDB Community Server.
- MongoDB Atlas cloud database.

Make sure MongoDB is running and the connection string is correctly configured in the backend environment file.

## 7. Main API Endpoints

| Method | API Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve current user |
| GET | `/api/dashboard` | Retrieve dashboard overview |
| POST | `/api/resumes` | Upload PDF resume |
| GET | `/api/resumes/latest` | Retrieve latest resume analysis |
| GET | `/api/careers` | Browse career roles |
| POST | `/api/careers/recommend` | Get career recommendations |
| POST | `/api/skills/gap` | Analyse skill gaps |
| GET | `/api/roadmap` | Retrieve learning roadmap |
| GET | `/api/jobs/matches` | Retrieve sample job matches |

Protected endpoints require a valid JWT authentication token.

## 8. Application Screenshots

The following screenshots demonstrate the application's main interfaces.

### Registration

![Registration Page](screenshots/Registration.png)

### Login Page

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

![Job Matches ](screenshots/Job-matches.png)


## 9. Testing

The project includes backend testing support using Vitest and Supertest.

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Production Build

```bash
cd frontend
npm run build
```

### Important Workflows to Verify

1. Register a new user account.
2. Login using valid credentials.
3. Verify protected routes reject unauthenticated requests.
4. Upload a valid PDF resume.
5. Verify extracted resume skills.
6. Explore available career roles.
7. Generate career recommendations.
8. Perform skill-gap analysis.
9. Generate a learning roadmap.
10. View available sample job matches.

**Test Results:** Add the actual test output and frontend build result after executing the commands. Do not claim that tests passed unless verified.

## 10. Known Limitations

- Resume skill extraction uses keyword-based processing rather than a trained machine learning model.
- Career recommendations use rule-based logic and predefined career skill requirements.
- Job matches use sample/demo data and do not represent live job vacancies.
- The application does not currently integrate with an external live job-search API.
- Resume analysis accuracy depends on the text extracted from the uploaded PDF.
- Further improvements can include advanced resume parsing, live job integration and more comprehensive automated testing.

## 11. Code0 Usage Experience

Code0 was used during development to assist with code analysis, implementation review, validation and documentation.

The following activities describe the intended development work. Final details and results should reflect the activities actually completed and independently verified.

### Activity 1: Project Architecture Analysis

**Task:** Analyse the CareerPilot MERN project architecture.

**How Code0 Helped:**
- Identified frontend and backend architecture.
- Analysed MongoDB models and API routes.
- Reviewed JWT authentication flow.
- Identified potential validation, security and testing issues.

**Independent Verification:** Reviewed project source files, routes, models and API configuration.

**Outcome:** Improved understanding of the project architecture and identified areas requiring improvement.

### Activity 2: Frontend and Backend Integration Testing

**Task:** Review frontend API calls and backend integration.

**How Code0 Helped:**
- Checked frontend API requests against backend routes.
- Reviewed authentication and protected routes.
- Analysed dashboard and resume upload workflows.
- Reviewed career recommendations, skill-gap analysis and roadmap integration.

**Independent Verification:** Reviewed API integration code and manually tested the affected workflows.

**Outcome:** Improved understanding and reliability of frontend-backend communication.

### Activity 3: Frontend Validation and User Experience

**Task:** Review frontend form validation and user experience.

**How Code0 Helped:**
- Reviewed registration and login validation.
- Checked resume upload validation.
- Reviewed loading indicators and error messages.
- Checked empty states and form feedback.
- Reviewed duplicate form submission prevention.

**Independent Verification:** Reviewed modified React components and manually tested affected forms.

**Outcome:** Improved frontend usability and user feedback.


### Activity 4: Project Documentation and Setup Verification

**Task:** Review and improve project documentation.

**How Code0 Helped:**
- Reviewed project structure and technologies.
- Improved README documentation.
- Checked setup and execution instructions.
- Reviewed environment configuration instructions.
- Documented project features and limitations.

**Independent Verification:** Compared README instructions with actual project files and configuration.

**Outcome:** Improved project documentation and prepared the repository for assessment submission.

## 12. Security Considerations

- Passwords are hashed using bcrypt.
- JWT authentication protects private API endpoints.
- Environment variables are used for sensitive configuration.
- Uploaded resumes are excluded from Git tracking.
- Do not commit `.env` files, database credentials, JWT secrets, real resumes or personal information.
- Use a strong JWT secret and configure production settings securely.

## 13. Future Enhancements

- AI-powered resume analysis.
- Advanced career recommendation algorithms.
- Integration with live job-search APIs.
- Course and learning-resource recommendations.
- Resume scoring and improvement suggestions.
- More comprehensive automated testing.
- Deployment with production-ready security and monitoring.


Thank you for reviewing CareerPilot!