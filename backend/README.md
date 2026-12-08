# StudyHub backend

The backend is an Express API. It handles login, courses, lessons, enrollments,
quizzes, payments, certificates, and the other data used by the frontend.

## Start it

Run commands from the project root:

```bash
npm install
npm run dev
```

The API listens on `http://localhost:5000` by default. The frontend's Vite
server forwards `/api` requests to this address. Set `PORT` to use a different
port.

Before starting the server, set these values in the root `.env` file:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/studyhub
MONGODB_DB_NAME=studyhub
JWT_SECRET=use_a_random_secret_at_least_32_characters_long
GOOGLE_CLIENT_ID=your_google_web_client_id
RESEND_API_KEY=re_your_api_key
EMAIL_FROM=StudyHub <onboarding@resend.dev>
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Cloudinary values are required to upload lesson video files. Set them in the
root `.env` file; keep the API secret on the backend and out of frontend code.
Google sign-in requires a Web OAuth client ID. Set the same ID as
`VITE_GOOGLE_CLIENT_ID` in the frontend environment and add your local and
deployed frontend origins to its authorized JavaScript origins in Google Cloud.
Resend values are required for password reset emails. The sandbox sender
`onboarding@resend.dev` only delivers to the email address on your Resend
account. Sending to other users requires a verified domain.

Check that the server is running at `http://localhost:5000/api/health`.

## Where things live

- `server.js` starts Express and connects to MongoDB.
- `server/routes/` contains separate route modules for each API feature. The
  server mounts each module under `/api`.
- `server/controllers/` contains the work for each feature, such as courses
  and enrollments.
- `server/middleware/` contains shared request checks, including login,
  permissions, input validation, uploads, and error responses.
- `server/config/config.js` reads environment settings.
- `server/db/store.js` reads and writes the app's MongoDB collections.
- `server/services/` contains integrations such as auth email delivery and
  Cloudinary video storage.

## How a request works

1. A feature route in `server/routes/` receives the request.
2. Middleware checks the request, for example by validating its input or
   confirming the user's role.
3. The controller performs the feature's work and uses `db` for stored data.
4. The controller sends a JSON response. Unexpected errors go to the shared
   error handler.

When adding an API feature, put its main logic in a controller and register its
URL in the matching file under `server/routes/`. Keep authentication and role
checks on the route, beside the handler they protect.
