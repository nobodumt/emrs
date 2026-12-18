## Repository Quickstart for AI Coding Agents

This project is a React single-page application served by Vite in development and by Express in production. Express provides the JSON API and session authentication; EJS templates have been removed.

### Architecture
- **Frontend:** `client/` contains the React 18/Vite app. Page components are in `client/src/pages/`, shared UI components in `client/src/components/`, routes and navigation in `client/src/AppShell.jsx`, and global styling in `client/src/index.css`.
- **Backend:** `app.js` connects to MongoDB, configures sessions, mounts the API router at `/api`, and serves the React build for non-API requests in production.
- **API:** Active route definitions are in `routes/apiRoutes.js`; handlers are in `controllers/apiController.js`.
- **Persistence:** Mongoose models are in `models/`. MongoDB database URL is `mongodb://localhost:27017/emrs`.
- **Sessions:** `express-session` uses `connect-mongo`; `req.session.user` stores the authenticated user's MongoDB ObjectId.
- **Legacy files:** `routes/apptRoutes.js`, `routes/mainRoutes.js`, `routes/userRoutes.js`, `routes/watchRoutes.js`, their legacy controllers, and `public/` assets may remain in the repository, but `app.js` does not mount or serve them. Do not add React page routing through these legacy modules. SQL scripts are also legacy and are not used by the active app.

### Key files
- `app.js` — MongoDB/session setup, API mounting, production React SPA fallback, and API error responses.
- `client/src/AppShell.jsx` — React Router page routes, top-level layout, and authentication-aware navigation. This is the React shell; `app.js` is the Express server.
- `client/src/pages/` — Home, Login, Signup, Profile, appointment, and patient screens.
- `client/vite.config.js` — development server proxies `/api` to Express; React Router owns page URLs.
- `routes/apiRoutes.js` and `controllers/apiController.js` — active JSON API.
- `middlewares/auth.js` — authentication, appointment ownership, receptionist/admin authorization, and delete status checks.
- `models/appointment.js`, `models/patient.js`, `models/user.js`, `models/watch.js` — active Mongoose models. Use `models/appointment.js` for appointment data.
- `package.json` — backend scripts; `client/package.json` — frontend scripts.

### API conventions and access rules
- React pages should call `/api/...` endpoints and use React Router `<Link>`/navigation for internal page navigation. Avoid plain links to server page routes.
- Auth endpoints: `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/logout`; current user: `GET /api/users/me`.
- `GET /api/my/appts` requires login and returns the signed-in user's appointments.
- `GET /api/appts` is restricted to the receptionist/admin (`isAdmin` in `middlewares/auth.js`).
- Appointment update and delete permissions are enforced server-side. The creator or receptionist can edit; only upcoming appointments can be deleted, by the creator or receptionist.
- Patient JSON endpoints are `GET /api/patients` and `GET /api/patients/:id`.
- Current implementation note for roadmap work: `GET /api/appts/:id` and both patient GET endpoints currently have no `isLoggedIn` middleware. Keep frontend route guards and API authorization aligned; hiding links or protecting only React routes is not sufficient.
- Current role checks in `middlewares/auth.js` and `client/src/AppShell.jsx` use a hardcoded ObjectID. The planned role-based access work must move authorization to persisted user roles and enforce it on the server; client checks should only shape navigation and UX.
- Signup currently creates a user and immediately establishes a session. Planned onboarding should restrict user creation to authorized staff and avoid leaving a public signup path unintentionally.
- API handlers should return JSON errors with appropriate HTTP status codes. Do not use `res.render`, EJS, or flash-message redirects for new API behavior.
- Keep session identity and authorization checks on the server; client-side visibility checks are only for UX and do not replace middleware.

### Run and validate
- Start local MongoDB and ensure `mongodb://localhost:27017/emrs` is reachable.
- Backend: run `npm install` once, then `npm start` from the repository root (Express listens on port 8000).
- Frontend development: run `npm install` once in `client/`, then `npm run dev` from `client/` (Vite usually listens on port 5173 and proxies `/api` to Express).
- Production frontend build: run `npm run client:build` from the repository root, then `npm start`.
- There is no configured automated test suite. Run `npm run client:build` after frontend changes and inspect diagnostics for touched files.

### Important constraints
- Do not change the MongoDB URL, session store, or cookie behavior without checking login and session flows.
- Preserve existing model fields expected by the UI (for example `user.firstName`, and appointment `creator`, `status`, and display fields).
- Do not reintroduce EJS templates, legacy server-rendered page routes, or `/users`, `/appts`, `/patients` backend page proxies. Express should serve the API at `/api`; React/Vite owns page URLs.

### Roadmap and documentation maintenance
- `README.md` contains the sprint backlog and suggested ideas; `PROJECT_GUIDE.html` is the visual project overview and roadmap. Treat unchecked sprint tasks as planned, not implemented.
- When a sprint is completed, mark its tasks complete in both files and update descriptions of current functionality. Update these Copilot instructions when architecture, routes, data models, authorization, or development conventions change.
- Additional codebase-review ideas are listed separately for owner review. Do not silently promote those suggestions to committed sprint scope.
- Preserve the user's requested manual commit workflow: prepare changes and provide staging, commit, and push commands, but do not commit or push unless explicitly asked.
