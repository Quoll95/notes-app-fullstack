# App per Appunti — Full-Stack Notes App

A full-stack notes application: a React single-page front end backed by an
Express + MongoDB API, with file/image storage via GridFS.

## Architecture

```
frontend/   # React SPA (Create React App)
backend/    # Express REST API + MongoDB (monk / mongodb driver) + GridFS
```

## Features

- **Notes UI** — React with client-side routing (`react-router`) and animated
  transitions (`react-transition-group`)
- **Modal & navigation** — reusable `Modal` and `NavMenu` components
- **REST API** — Express backend with `cors`, `helmet`, `morgan`, body parsing
- **MongoDB storage** — notes persisted in MongoDB; **GridFS** for file/image
  attachments

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 16, React Router, CRA |
| Backend | Node.js, Express |
| Database | MongoDB (monk / native driver) + GridFS |
| Middleware | helmet, cors, morgan |

## Getting Started

You need a local MongoDB running (default `127.0.0.1:10000`, database `Appunti`).

```bash
# Backend
cd backend
npm install
node index.js          # serves API on http://localhost:8000

# Frontend (separate terminal)
cd frontend
npm install
npm start              # http://localhost:3000
```

> Database connection is configured in `backend/index.js`. For deployment, move
> the connection string to an environment variable and add a `.env` (git-ignored).

## License

Personal/portfolio project. All rights reserved.
