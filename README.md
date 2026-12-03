# DataLens

**A smart data reliability assessment, monitoring and remediation platform.** DataLens helps users decide whether a dataset can be trusted before it is used for analysis: upload a CSV, see what is wrong with it, fix it with explainable treatments, and keep a version history.

Stack: **MongoDB · Express · React (Vite) · Node.js**

> Looking for where something lives in the code? See **[docs/CODE_MAP.md](docs/CODE_MAP.md)**.

## Features

- **Authentication** – register / login with bcrypt-hashed passwords and JWT sessions; every dataset is private to its owner.
- **Dataset management** – upload CSVs, search, filter by date, sort, paginate, open and delete.
- **Automatic profiling** – column types, missing values, duplicates, statistics and IQR outlier detection.
- **Quality score** – transparent dataset quality and ML-readiness scores, dashboard charts and distribution.
- **Schema validation** – check any column against an expected type; mismatches flow straight into invalid-value treatment.
- **Cleaning workflow** – missing-value, invalid-value and outlier treatments (mean / median / mode / custom / remove rows), per-row exclusions, duplicate removal.
- **Column management** – add (including formula columns), rename, remove and restore columns.
- **Versioning & export** – every change creates a version with metrics; download the current or any version as CSV.
- **Open Data explorer** – search Irish public datasets from data.gov.ie.
- **Polished UI** – dark mode, task activity dock, responsive layout.

## Project structure

```
client/                 React + Vite single-page app
  src/components/       UI by area (pages, layout, dashboard, dataset, cleaning, issues, common)
  src/hooks/            State and logic (auth, datasets, cleaning, schema, open data, …)
  src/styles/           CSS split by area (imported in order from App.jsx)
  src/constants/        API URL, page sizes, support email
  server.js             Static server for the production build
server/                 Express API
  src/routes/           URL → controller
  src/controllers/      Request handlers (auth, dataset/*, cleaning/*, open data)
  src/services/         Profiling and cleaning business logic
  src/utils/            Pure helpers
  src/models/           Mongoose models (User, Dataset, DatasetVersion)
docs/                   Documentation (CODE_MAP.md, requirements)
testDatasets/           Sample CSVs for manual testing
```

## Getting started

Prerequisites: Node.js 20+ and a MongoDB database (local or Atlas).

```bash
# 1. API
cd server
npm install
cp .env.example .env      # then fill in the values below
npm run dev               # http://localhost:5000

# 2. Web app (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

### Environment variables

**server/.env**

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign login tokens (use a long random value) |
| `CLIENT_URL` | Allowed browser origin(s) for CORS, comma-separated (default `http://localhost:5173`) |
| `PORT` | API port (default 5000) |
| `NODE_ENV` | `development` or `production` |

**client/.env** (optional)

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | API base URL (default `http://localhost:5000`) |

### Scripts

| Where | Command | Description |
|---|---|---|
| server | `npm run dev` | Start API with nodemon |
| server | `npm start` | Start API (production) |
| client | `npm run dev` | Vite dev server |
| client | `npm run build` | Production build into `client/dist` |
| client | `npm start` | Serve the production build (`client/server.js`) |
| client | `npm run lint` | Lint with oxlint |

## API overview

All routes except register/login require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in, receive a JWT |
| POST | `/api/datasets/upload` | Upload and profile a CSV |
| GET | `/api/datasets` | List datasets (paginated) |
| GET | `/api/datasets/:id` | Dataset details |
| DELETE | `/api/datasets/:id` | Delete a dataset |
| GET | `/api/datasets/:id/cleaning-preview` | Detected missing / invalid / outlier issues |
| POST | `/api/datasets/:id/validate-schema` | Validate one column against a type |
| POST | `/api/datasets/:id/clean` | Apply cleaning strategies (creates a version) |
| GET | `/api/datasets/:id/versions` | Version history |
| DELETE | `/api/datasets/:id/versions/:versionId` | Delete a version |
| GET | `/api/datasets/:id/export` | Download CSV |
| POST | `/api/datasets/:id/columns/{add,rename,rename-all,remove,restore}` | Column management |
| GET | `/api/open-data/search` | Search data.gov.ie |
| GET | `/api/health` | Health check |

## Deployment

- Build the client with `VITE_API_URL` pointing at the deployed API, then serve `client/dist` with `client/server.js` (or any static host).
- Run the API with `npm start` and set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (the deployed web origin) and `NODE_ENV=production`.
- Whitelist the API host in MongoDB Atlas network access.

## Security notes

Passwords are hashed with bcrypt (12 rounds); sessions use signed 1-day JWTs; routes are protected by middleware; CORS is restricted to `CLIENT_URL`; helmet sets secure headers; uploads are limited to CSV files. See [docs/CODE_MAP.md](docs/CODE_MAP.md#3-infrastructure-and-security) for where each lives.

## Documentation

- [docs/CODE_MAP.md](docs/CODE_MAP.md) – feature → file/function map
- [docs/requirements](docs/requirements) – project requirements and assessment traceability
