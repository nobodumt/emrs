# EMRS - Electronic Medical Records System

A full-stack web application for **NovoCare**, a primary care clinic. The current React application supports staff authentication, appointment management, and patient browsing.

## Features

- **Appointment Management** - Create, view, and edit appointments; creators and the receptionist can manage them
- **Receptionist Dashboard** - View the all-appointments list
- **Patient Browsing** - View the patient list and patient details
- **User Authentication** - Session-based signup, login, and logout

## Project guide and roadmap

See [`PROJECT_GUIDE.html`](PROJECT_GUIDE.html) for the visual project overview, architecture, functionality, sprint roadmap, and proposed backlog ideas. The guide is a standalone HTML document and can be opened directly in a browser.

## Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** express-session with bcrypt password hashing
- **Page delivery:** React single-page application; Express provides JSON API routes

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** react-router-dom v6

## Project Structure

```
emrs-react/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Shared UI components (Toast)
│   │   ├── pages/           # Home, auth, profile, appointment, and patient pages
│   │   ├── AppShell.jsx     # React app shell and client-side routes
│   │   ├── index.css        # Global React app styles
│   │   └── main.jsx         # React entry point
│   ├── index.html           # Vite HTML entry point
│   ├── vite.config.js       # Vite config and /api development proxy
│   └── package.json         # React/Vite dependencies and scripts
├── controllers/
│   ├── apiController.js     # Active JSON API handlers
│   └── ...                  # Legacy server-rendered controllers (not mounted)
├── middlewares/             # Express auth, validation, and rate-limit middleware
├── models/                  # Mongoose models (appointment, patient, user, watch)
├── routes/
│   ├── apiRoutes.js         # Active Express routes, mounted at /api
│   └── ...                  # Legacy server-rendered routes (not mounted)
├── public/                  # Legacy static assets; React app uses client/src styles
├── app.js                   # Express server, session setup, API and SPA delivery
├── EMRSfunctionScripts.sql  # Legacy SQL utility scripts
├── createEMRS.sql           # Legacy SQL schema and seed data
└── package.json             # Backend dependencies and root scripts
```

Express mounts only the JSON API router; React Router owns the application pages in both development and production.

## Database

The active server uses MongoDB database `emrs` through Mongoose. MongoDB stores users, appointments, patients, watches, and session data. The SQL files in the repository are legacy scripts and are not used by the current Express application.

## Getting Started

### Prerequisites

- Node.js
- MongoDB

### Database Setup

Start MongoDB locally and ensure `mongodb://localhost:27017/emrs` is reachable.

### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The Express server runs on `http://localhost:8000`

### Frontend Setup

#### Development Mode
```bash
cd client
npm install
npm run dev
```
The Vite dev server typically runs on `http://localhost:5173`

#### Production Build
```bash
npm run client:build
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create an account
- `POST /api/auth/login` - Log in
- `POST /api/auth/logout` - Log out
- `GET /api/users/me` - Get the current session user

### Appointments
- `GET /api/my/appts` - List the current user's appointments (requires login)
- `GET /api/appts` - List all appointments (receptionist only)
- `GET /api/appts/:id` - Get appointment details
- `POST /api/appts` - Create an appointment (requires login)
- `PUT /api/appts/:id` - Update an appointment (creator or receptionist)
- `DELETE /api/appts/:id` - Delete an upcoming appointment (creator or receptionist)

### Patients
- `GET /api/patients` - List patients
- `GET /api/patients/:id` - Get patient details

## Routes

| Path | Component | Description |
|------|------------|-------------|
| `/` | Home | Dashboard/Home page |
| `/login` | Login | User authentication |
| `/signup` | Signup | Create an account |
| `/profile` | Profile | User profile page |
| `/appts` | Appts | All appointments (receptionist only) |
| `/appts/new` | ApptNew | Create an appointment |
| `/appts/:id` | ApptDetail | Appointment details |
| `/appts/:id/edit` | ApptEdit | Edit an appointment |
| `/patients` | Patients | Patient list |
| `/patients/:id` | PatientDetail | Patient details |

## Security Features

- Session-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation with express-validator

## License

ISC

## Author

Noble Obodum
