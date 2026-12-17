## Repo Quickstart for AI coding agents

This repository is a small Express/EJS web app backed by MongoDB (Mongoose). The goal of this file is to give AI coding agents the concrete, discoverable knowledge needed to be immediately productive here.

### Big picture
- **Server:** `app.js` — Express app, EJS views, static files in `public/`.
- **Data:** Primary persistence is MongoDB (Mongoose models in `models/`). `package.json` includes `mysql` but Mongo is the current DB.
- **Auth/session:** `express-session` with `connect-mongo` storing sessions in MongoDB (see `app.js` session store). Agents should assume `req.session.user` stores the logged-in user's Mongo ObjectId.
- **Views:** EJS templates in `views/` with partials under `views/partials`.
- **Routing & controllers:** Route definitions live in `routes/` and delegate to controllers in `controllers/` (pattern: `routes/XRoutes.js` -> `controllers/XController.js`).

### Key files to inspect
- [app.js](app.js) — app bootstrap, DB connection string: `mongodb://localhost:27017/emrs`, session setup, error-handling middleware.
- [package.json](package.json) — dependency list and scripts (no test script provided).
- [routes/](routes/) — route wiring and middleware usage (e.g., `userRoutes.js`).
- [controllers/](controllers/) — request handlers and view rendering patterns (use of `req.session`, `req.flash`, and `res.render`).
- [models/](models/) — Mongoose schemas, model methods (see `models/user.js` for pre-save bcrypt and `comparePassword`).
- [middlewares/validator.js](middlewares/validator.js) — validation chains and `validateResult` pattern used across routes.

### Project-specific conventions and patterns
- Session identity: `req.session.user` holds the logged-in user's `_id`. Controllers commonly read `let id = req.session.user` and use Mongoose `findById(id)`.
- Flash messages: `req.flash('success'|'error', ...)` are used and exposed to views via a middleware in `app.js` (`res.locals.successMessages`, `res.locals.errorMessages`).
- Validation: Routes call `validate*` middleware from `middlewares/validator.js` and then `validateResult` to add errors to flash and `redirect('back')` on validation failure.
- Authorization: Use middleware from `middlewares/auth.js` (`isGuest`, `isLoggedIn`, `isAdmin`, `isCreator`). Follow the same pattern when adding new protected routes.
- Naming/legacy: Several modules retain historical names — e.g., controllers/models reference `trade` but routes are now `appts`. Check controller comments and filenames before renaming.

### Error & response conventions
- Errors are propagated via `next(err)` with `err.status` set (404/400/401/429/500). Final handler renders `views/error.ejs` (see `app.js`).
- Validation errors are translated to flash messages and route back to the origin with `res.redirect('back')`.

### Run & debug notes (how to get the app running locally)
- Start a local MongoDB instance and ensure `mongodb://localhost:27017/emrs` is reachable.
- Start the app: `node app.js` (no npm start script). Expect the app to listen on port 8000 by default.
- Static assets served from `public/`; templates in `views/`.

### Common pitfalls to watch for (found in code)
- `routes/mainRoutes.js` contains a likely typo: `router.get('patients/:id', ...)` — missing leading `/`. Fixing routes should be done carefully and validated by running the app.
- `package.json` lists `mysql` though the code uses MongoDB — confirm before adding MySQL work.
- Validation chains sometimes disable `.escape()` for fields that accept apostrophes (see `validateAppointment`). Follow existing rationale.

### How to add code (explicit examples)
- Add route: create `routes/fooRoutes.js` and corresponding `controllers/fooController.js`, then mount in `app.js` like existing routes (`app.use('/foo', fooRoutes)`).
- Use session and flashes: set `req.session.user = user._id` on login; then `req.flash('success', '...')` and redirect. Views already expect `res.locals.user`, `res.locals.successMessages`, `res.locals.errorMessages`.
- Add validation: add a validator chain in `middlewares/validator.js` and reference it in the route before the controller, then call `validateResult`.

### External integrations & assumptions
- Local MongoDB required for development. Session store uses the same Mongo instance via `connect-mongo`.
- No automated tests or CI scripts detected — agents should avoid assuming test runners exist.

### What to avoid changing without checking runtime
- DB connection string and session store — changing these impacts all auth and session behavior.
- Model names / field names — controllers and views expect current schema shapes (e.g., `user.firstName`).

If anything above is unclear or you want the file to emphasize a particular workflow (testing, CI, refactor rules), tell me which sections to expand or revise.
