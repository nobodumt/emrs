Client Quickstart

- Install dependencies for the React client:

  ```bash
  cd client
  npm install
  ```

- Start dev server:

  ```bash
  npm run dev
  ```

- Or build a production bundle and serve with the existing Express app:

  ```bash
  npm run build
  # then from project root
  npm run start
  ```

The React app calls server JSON endpoints under `/api/*` and uses existing auth routes like `/users/login` for session-based login.
