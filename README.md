# Merchant Support Ticket Dashboard

full-stack application that allows merchants to create, view, and manage support inquiries.

Backend: **Node.js + Express + MongoDB**  
Frontend: **React (Vite) + TypeScript + Chakra UI**  
Containerization: **Docker + Docker Compose**

---
## Running Everything with Docker Compose

Prerequisite: Docker Desktop (or Docker Engine) running.

From the project root:

```bash
docker-compose up --build
```

This starts:

- `mongo` – MongoDB container (internal only)
- `backend` – API on `http://localhost:4000`
- `frontend` – React app on `http://localhost:5173`

Environment inside Docker:

- Backend:
  - `PORT=4000`
  - `MONGO_URI=mongodb://mongo:27017/transfi_support` (service name `mongo`)
- Frontend:
  - Built with `VITE_API_BASE_URL=http://localhost:4000`


---

## Project Structure

- `backend/` – Express API
- `frontend/` – React dashboard
- `docker-compose.yml` – Runs MongoDB, backend, and frontend together

---

## Backend – API

### Architectural choices

- **Express + TypeScript**: keeps the stack lightweight but adds type safety and clearer contracts between layers.
- **Layered design**:
  - `models/` – Mongoose `Ticket` schema (data shape and persistence concerns).
  - `services/` – business logic and data access (`createTicket`, `listTickets`, `updateTicketStatus`).
  - `controllers/` – request/response mapping + validation (HTTP concerns).
  - `routes/` – wiring of URL paths to controllers.
  - `middleware/` – cross-cutting concerns like error handling.
- **App vs server split**: `index.ts` exports a pure Express app, while `server.ts` bootstraps MongoDB and starts the HTTP server. This separation makes testing and reuse easier.
- **MongoDB via Mongoose**: a document model maps naturally to tickets, and Mongoose provides schema validation and convenient querying.

### Endpoints

- **POST** `/api/tickets`
  - Body: `{ subject: string, message: string, priority: "Low" | "Medium" | "High" }`
  - Creates a new ticket with default status `NEW`.
- **GET** `/api/tickets`
  - Returns list of tickets (most recent first).
- **PATCH** `/api/tickets/:id`
  - Body: `{ status: "NEW" | "INVESTIGATING" | "RESOLVED" }`
  - Updates ticket status.

### Environment configuration

Backend has sensible **fallbacks**, so `.env` is **optional**:

- `PORT`
  - Default: `4000`
- `MONGO_URI`
  - Default (fallback): `mongodb://mongo:27017/transfi_support`
  - When running locally **without Docker**, you will usually want:
    - `MONGO_URI=mongodb://localhost:27017/transfi_support`

Use `.env` only when you want to **point to a custom MongoDB instance** or change the port.
Example file (also in `backend/.env.example`):


### Run backend locally (without Docker)

From `backend/`:

```bash
npm install
cp .env.example .env   # optional, only if you want custom MONGO_URI/PORT
npm run dev
```

Backend will be available at `http://localhost:4000`.

---

## Frontend – React Dashboard

### Architectural choices

- **Vite + React + TypeScript**: fast DX with a simple mental model and static typing.
- **Chakra UI**: gives a consistent design system (spacing, colors, typography) and fast UI composition (form controls, badges, tables).
- **Component structure**:
  - `App.tsx` – page layout and state orchestration.
  - `components/TicketForm.tsx` – form concerns (validation, submit, toasts) isolated from list logic.
  - `components/TicketList.tsx` – rendering + interaction for the table view.
  - `components/StatusBadge.tsx` / `PriorityBadge.tsx` – reusable visual badges for status/priority.
- **API layer**: `api/tickets.ts` centralizes HTTP calls and shapes responses into typed models from `types.ts`.
- **Color mode**: Chakra’s color mode is used with a **light-first** palette and `useColorModeValue` to keep text legible in both modes.

### Features

- Ticket creation form (subject, message, priority)
- Ticket list table:
  - Subject, message, priority, status, created date
  - Status badges with color indicators
  - One-click status progression: `NEW → INVESTIGATING → RESOLVED`
- Light mode default, with color-mode toggle

### Environment configuration

The frontend uses a build-time variable:

- `VITE_API_BASE_URL`
  - Default in Docker: `http://localhost:4000`
  - In dev (Vite), API calls are proxied via `/api` to `http://localhost:4000`.

### Run frontend locally (without Docker)

From `frontend/`:

```bash
npm install
npm run dev
```

Vite will print a URL like `http://localhost:5173`. Open it in the browser.
Ensure the backend is running on `http://localhost:4000` so the proxy works.

---


## Scope for Improvements

- **Authentication & multi-tenant support**: add merchant/user auth so tickets are scoped per merchant, with role-based access (e.g. support agents vs merchants).
- **Filtering, sorting, and search**: allow filtering by status/priority/date, searching by subject/message, and server-side pagination for larger datasets.
- **Validation & error handling**: introduce schema validation (e.g. Zod) for request bodies and more structured error responses (error codes, logging).
- **Testing**: add unit tests for services/controllers and component tests for the frontend (Jest/React Testing Library) plus minimal integration tests.
- **Observability**: integrate request logging, basic metrics, and health/readiness endpoints for production monitoring.
- **Deployment configuration**: add CI workflows, environment-specific configs (dev/stage/prod), and parameterize Docker images for different environments.

## Screenshot
<img width="1279" height="672" alt="image" src="https://github.com/user-attachments/assets/e4e58c10-bb84-4771-8a25-f39349a633cb" />
