# EMRS - Electronic Medical Records System

A full-stack web application for **NovoCare**, a primary care clinic serving patients of all ages. EMRS provides comprehensive management of patient records, appointments, prescriptions, and billing.

## Features

- **Patient Management** - Add, view, and manage patient records including personal info, insurance details, and medical history
- **Appointment Scheduling** - Schedule and manage appointments between patients and doctors at different facilities
- **Doctor Management** - Track doctors by specialty and facility location
- **Medical Records** - Document diagnoses, treatments, and health status for each patient visit
- **Prescription System** - Prescribe medications with dosage instructions linked to health records
- **Service Orders** - Order lab tests, exams, and other services for patients
- **Billing & Invoices** - Track service fees, payments, and outstanding balances
- **User Authentication** - Secure login for staff and administrators

## Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL (primary data), MongoDB (Mongoose for additional models)
- **Authentication:** express-session with bcrypt password hashing
- **Validation:** express-validator
- **Rate Limiting:** express-rate-limit
- **Templating:** EJS

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** react-router-dom v6

## Project Structure

```
emrs-react/
├── client/                  # React frontend
│   ├── src/
│   │   ├── pages/           # Page components (Home, Login, Profile, Appts, Patients)
│   │   ├── App.jsx          # Main React app with routing
│   │   ├── index.css        # Global styles
│   │   └── main.jsx         # React entry point
│   └── package.json
├── controllers/             # Express route handlers
│   ├── apiController.js
│   ├── apptController.js
│   ├── mainController.js
│   ├── userController.js
│   └── watchController.js
├── middlewares/             # Express middleware
│   ├── auth.js
│   ├── rateLimiters.js
│   └── validator.js
├── models/                  # Mongoose/MongoDB models
│   ├── patient.js
│   ├── trade.js
│   ├── user.js
│   └── watch.js
├── routes/                  # Express route definitions
│   ├── apiRoutes.js
│   ├── apptRoutes.js
│   ├── mainRoutes.js
│   ├── patientRoutes.js
│   ├── userRoutes.js
│   └── watchRoutes.js
├── views/                   # EJS templates
│   ├── appt/
│   ├── patient/
│   ├── user/
│   └── partials/
├── public/                  # Static assets
├── app.js                   # Main Express server entry point
├── createEMRS.sql           # MySQL database schema and seed data
└── package.json             # Root dependencies
```

## Database Schema

The MySQL database (`emrs`) includes the following tables:

| Table | Description |
|-------|-------------|
| `patients` | Patient personal information and insurance |
| `doctors` | Doctor information with specialty and facility |
| `facilities` | Clinic locations (Durham, Raleigh) |
| `appointments` | Scheduled appointments linking patients to doctors |
| `meds` | Available medications with pricing |
| `healthRecords` | Visit notes, diagnoses, and status |
| `prescriptions` | Medication prescriptions linked to visits |
| `services` | Billable services (tests, exams, labs) |
| `orders` | Service orders placed by doctors |
| `invoices` | Billing and payment tracking |

## Getting Started

### Prerequisites

- Node.js (v14+)
- MySQL (v5.7+)

### Database Setup

1. Create the database:
```bash
mysql -u root -p < createEMRS.sql
```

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
- `POST /users/login` - User login
- `GET /users/logout` - User logout

### Patients
- `GET /patients` - List all patients
- `GET /patients/:id` - Get patient details
- `POST /patients` - Create new patient

### Appointments
- `GET /appointments` - List appointments
- `POST /appointments` - Create appointment
- `PUT /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Cancel appointment

### Health Records
- `GET /health-records/:patientId` - Get patient health history
- `POST /health-records` - Add new health record

### Prescriptions
- `POST /prescriptions` - Create prescription

### API JSON Endpoints
- `GET /api/patients` - JSON API for patient data
- `GET /api/doctors` - JSON API for doctor data

## Routes

| Path | Component | Description |
|------|------------|-------------|
| `/` | Home | Dashboard/Home page |
| `/login` | Login | User authentication |
| `/profile` | Profile | User profile page |
| `/appts` | Appts | Appointment management |
| `/patients` | Patients | Patient list and details |

## Security Features

- Session-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation with express-validator

## License

ISC

## Author

Noble Obodum
