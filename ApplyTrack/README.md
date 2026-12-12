# ApplyTrack — MERN Job Application Tracker

ApplyTrack is a full-stack web application that helps students and job seekers organize job applications, monitor hiring progress, and keep interview notes in one place.

## Features

- Register and log in with email and password.
- Password hashing with bcryptjs and JWT-based authentication.
- Create, view, edit, and delete job applications.
- Track Applied, Shortlisted, Interview, Selected, and Rejected statuses.
- Search by company or role, filter by status, and sort by applied date.
- Dashboard with status counts and recent applications.
- User-owned records: authenticated users can access only their own applications.
- Server-side validation, API error handling, and basic authentication rate limiting.

## Technology

- MongoDB Atlas / MongoDB
- Express.js and Node.js
- React.js with Vite
- Mongoose, Axios, React Router
- JWT, bcryptjs, express-validator
- CSS, Lucide React icons

## Architecture

`React browser app → Axios HTTP requests → Express routes/controllers → Mongoose models → MongoDB`

The backend is organized into `config`, `controllers`, `middleware`, `models`, and `routes`. The frontend is organized into `components`, `context`, `pages`, and `services`.

## Requirements

- Node.js 18 or newer (Node.js 20 LTS recommended)
- npm
- MongoDB Atlas account or a local MongoDB server
- Modern browser

## Setup

### 1. Get the source

```bash
git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
cd ApplyTrack
```

Or download and extract the ZIP.

### 2. Configure MongoDB

Create a free MongoDB Atlas cluster, create a database user, and allow your development IP address in Network Access. Copy the MongoDB connection string. Replace the username, password, and cluster details with your own values. URL-encode special characters in the password if necessary.

In `server`, '.env' set:

```env
PORT=5000

MONGODB_URI=mongodb://127.0.0.1:27017/applytrack

JWT_SECRET=qwertyuiop12345

CLIENT_URL=http://localhost:5173
```

Use a long, random JWT secret. Never commit `.env` or publish database credentials.

### 3. Install and run the backend

Open a terminal:

```bash
cd server
npm install
npm run dev
```

The API connects to MongoDB and listens on `http://localhost:5000`.

Check `http://localhost:5000/api/health` for the health response. The server requires a valid MongoDB URI to start.

### 4. Configure and run the frontend

Open a second terminal:

```bash
cd client
npm install
```

(the default API URL is suitable for local development):

```env
VITE_API_URL=http://localhost:5000/api
```

Start Vite:

```bash
npm run dev
```

Open `http://localhost:5173`.

## Basic workflow

1. Register an account.
2. Sign in.
3. Add an application with company, role, status, and date.
4. Search, filter, or sort applications.
5. Edit or delete an application.
6. Review dashboard statistics.

## API overview

All application routes require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health |
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current user |
| GET | `/api/applications` | List current user's applications |
| POST | `/api/applications` | Create application |
| GET | `/api/applications/:id` | Get one application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |
| GET | `/api/applications/stats` | Status counts |

Optional list query parameters: `search`, `status`, and `sort=newest|oldest`.

## Testing checklist

- [ ] Register with valid details.
- [ ] Confirm duplicate email registration is rejected.
- [ ] Confirm passwords shorter than 8 characters are rejected.
- [ ] Log in with correct and incorrect credentials.
- [ ] Create, list, edit, and delete an application.
- [ ] Search by company and role; filter by status; sort by date.
- [ ] Confirm dashboard counts update after changes.
- [ ] Confirm unauthenticated application API requests return 401.
- [ ] Create a second user and verify the first user's application IDs cannot be read, changed, or deleted by that user.
- [ ] Verify the app displays a useful message when the API is unavailable.

Automated test suites are not included yet; use the checklist and Postman/manual browser testing before submission.


## Screenshots / demonstration

Add your own screenshots after running the application:

- `docs/screenshots/login.png`
- `docs/screenshots/dashboard.png`
- `docs/screenshots/applications.png`

Add a short screen recording or hosted demo URL here when available.

## Known limitations

- No password reset, email verification, or multi-factor authentication.
- JWT is stored in browser localStorage; this is convenient for a demonstration but a production deployment should consider secure, httpOnly cookie-based sessions and a stronger threat model.
- No pagination or export functionality yet.
- No automated integration/end-to-end tests are included.
- No deployment configuration is included; production CORS, environment variables, and database access must be configured for the chosen hosting provider.
- The dashboard is intentionally lightweight and does not include advanced analytics.

## Security notes

- Never commit `.env` files or real credentials.
- Use a unique, strong `JWT_SECRET`.
- Restrict MongoDB Atlas network access appropriately.
- Configure production CORS to the exact deployed frontend origin.
- Use HTTPS in production.

## AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development of ApplyTrack. It helped analyse the project structure, understand the frontend and backend architecture, review API implementations, and identify potential issues in the code.

I used Code0 to:
- Understand the overall MERN stack architecture and the interaction between React, Express, Node.js and MongoDB.
- Analyse backend API routes, controllers and database models.
- Review user authentication, JWT implementation and password hashing.
- Understand frontend and backend integration and API request handling.
- Identify potential bugs and receive suggestions for code improvements.

Code0 helped improve development efficiency and understand unfamiliar parts of the codebase. I independently reviewed the suggested changes, inspected the relevant source files and tested the implemented functionality to ensure the application worked as expected.

**My approach:** Code0 was used as a development assistant, while implementation decisions, code review and functional verification were performed independently.


# Code0-Assisted Development Activities

**Project:** ApplyTrack – MERN Stack Job Application Tracker

### 1. Project Architecture Analysis
- **Development activity:** Analysed the overall architecture and folder structure of the MERN application.
- **How Code0 helped:** Assisted in understanding the React frontend, Express backend, MongoDB database, API routes and their interactions.
- **Independent verification:** Manually inspected the source files, folder structure, backend routes and database models.
- **Final outcome:** Gained a clear understanding of the application's architecture and data flow.

### 2. Backend API Development
- **Development activity:** Reviewed the backend APIs responsible for managing job applications.
- **How Code0 helped:** Assisted in understanding CRUD operations, API endpoints and backend controller logic.
- **Independent verification:** Tested create, read, update and delete operations and checked the stored records in MongoDB Compass.
- **Final outcome:** Verified the job application management functionality.

### 3. User Authentication
- **Development activity:** Reviewed the registration and login functionality.
- **How Code0 helped:** Explained password hashing, JWT token generation and authentication middleware.
- **Independent verification:** Tested valid and invalid login credentials, checked password hashing and verified protected API access.
- **Final outcome:** Improved understanding and verification of the application's authentication mechanism.

### 4. Frontend and Backend Integration
- **Development activity:** Examined communication between the React frontend and Express backend.
- **How Code0 helped:** Helped trace API requests, response handling and authentication-related communication.
- **Independent verification:** Tested frontend operations, inspected browser network requests and checked backend responses.
- **Final outcome:** Verified the integration between the frontend and backend.

### 5. Debugging and Validation
- **Development activity:** Reviewed the application for bugs, missing validations and possible errors.
- **How Code0 helped:** Assisted in identifying potential issues and suggesting code corrections.
- **Independent verification:** Ran the application, inspected browser and terminal errors, and tested invalid inputs and existing functionality.
- **Final outcome:** Improved code reliability and identified areas requiring further improvements.

### Conclusion
Code0 was used as a development assistance tool throughout the ApplyTrack project. It helped with understanding the codebase, analysing backend APIs, reviewing authentication, tracing frontend-backend integration and identifying potential bugs. All suggested changes and functionality were independently reviewed and tested to ensure that the final implementation met the project requirements.