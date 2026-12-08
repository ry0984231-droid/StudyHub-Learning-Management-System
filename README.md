# StudyHub — Full MERN Learning Management System

StudyHub is a full-stack MERN-style Learning Management System with a React/Vite frontend and Node.js/Express backend backed by MongoDB.

## Included Features

### Student
- Register / Login / Logout
- Google sign-in and account creation
- JWT authentication
- Profile update and password change
- Forgot password + OTP flow
- Browse and search courses
- Category filtering
- Course details
- Course enrollment
- Lesson/video learning
- Lesson completion and progress tracking
- Quizzes and quiz submission/results
- Course reviews and ratings
- Wishlist
- Payment history
- Razorpay checkout integration
- Course certificates
- Public certificate verification
- Notifications
- Study activity

### Instructor
- Instructor dashboard
- Course creation/update/delete
- Course management
- Lesson creation/update/delete/reordering
- Quiz management
- Student analytics
- Instructor student list

### Admin
- Admin dashboard and metrics
- User management
- Role management
- User deletion
- Course/payment metrics
- Payment history

### Platform
- Responsive React UI
- Dark mode
- Protected role-based API routes
- MongoDB persistence
- Helmet security headers
- CORS
- API rate limiting
- Central error handling
- Resend HTTP API integration for password reset OTPs
- Razorpay integration hook

Public registration creates student accounts only. An administrator can promote trusted accounts to instructor through user management.

## Project Structure

```text
StudyHub/
├── backend/
│   ├── server/       # routes, controllers, database, middleware
│   └── server.js     # Express API server
├── frontend/
│   ├── src/          # React pages, components and services
│   ├── index.html
│   └── vite.config.js
├── docker-compose.yml
├── package.json      # shared install and run scripts
└── .env.example
```

## Requirements

- Node.js 18+
- MongoDB local or MongoDB Atlas
- npm

Optional integrations:
- Google OAuth web client ID for Google sign-in
- Razorpay account for real payments
- Resend API key for email delivery

## Installation

```bash
npm install
```

Create `.env` from `.env.example`:

```bash
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Set at minimum:

```env
APP_URL=http://localhost:5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
PORT=5000

MONGODB_URI=mongodb://127.0.0.1:27017/studyhub
MONGODB_DB_NAME=studyhub

JWT_SECRET=replace_this_with_a_long_random_secret_at_least_32_characters
```

For Google sign-in, set the same Web OAuth client ID in `GOOGLE_CLIENT_ID` and
`VITE_GOOGLE_CLIENT_ID`. Add `http://localhost:5173` and your deployed frontend
origin to the client's authorized JavaScript origins in Google Cloud Console.
For a deployed frontend, configure `VITE_GOOGLE_CLIENT_ID` in its hosting
provider before building.

For password reset emails, create a Resend API key:

```env
RESEND_API_KEY=re_your_api_key
EMAIL_FROM=StudyHub <onboarding@resend.dev>
```

The sandbox sender only delivers to the email address on your Resend account.
Sending password reset emails to other users requires a verified sender domain.
These values are only used by the backend.

## Run

```bash
npm run dev:all
```

Open the frontend at `http://localhost:5173`. The API runs at `http://localhost:5000`; Vite forwards `/api` requests to it.

To run them separately in two terminals:

```bash
npm run dev
npm run dev:frontend
```

Health check: `http://localhost:5000/api/health`.

## Production Build

```bash
npm run build
npm start
```

## Important

Real Razorpay, Resend email delivery, and Google sign-in require their respective credentials in `.env`. AI chat has been removed from the application.

## Docker deployment

1. Copy `.env.example` to `.env` and set a unique `JWT_SECRET` of at least 32 characters. Add Google, Razorpay, Resend, and Cloudinary values only for integrations you use.
2. Start the app and MongoDB with `docker compose up --build -d`.
3. Check `http://localhost:5000/api/health` and open `http://localhost:5173`.
4. View service logs with `docker compose logs -f app` and stop the stack with `docker compose down`.

The Compose app service connects to its private MongoDB service and stores uploaded videos in a persistent volume. For a public production deployment, terminate TLS at a reverse proxy/load balancer and set `APP_URL` and `CLIENT_URL` to the public HTTPS origin.

Never commit `.env` or production secrets to GitHub.


## Frontend file extensions
React source files use `.jsx`; backend and API utility files remain `.js`.
