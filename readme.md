# Notely — Real-Time Notes Application

Notely is a full-stack note-taking application featuring real-time synchronization across browser tabs using Server-Sent Events (SSE), persistent PostgreSQL storage, and Docker-based local deployment.

The application features a minimal, responsive dark-themed interface.

## Features

- Create, view, edit and delete notes.
- Real-time synchronization across multiple browser tabs.
- Automatic SSE reconnection.
- Live connection status indicator.
- Persistent PostgreSQL database storage.
- Input validation and error handling.
- Responsive dark-themed interface.
- Dockerized frontend, backend and database.
- Automatic database initialization.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Database Driver | node-postgres (pg) |
| Real-Time Communication | Server-Sent Events (SSE) |
| Containerization | Docker, Docker Compose |

## System Architecture

```text
Browser (React)
    |
    | REST API + SSE
    |
Express Backend
    |
    | PostgreSQL Connection Pool
    |
PostgreSQL Database
    |
Persistent Docker Volume
```

The frontend communicates with the Express backend through REST APIs. PostgreSQL stores application data, while Server-Sent Events notify connected clients whenever notes are created, updated or deleted.

## How Real-Time Synchronization Works

1. A user creates, updates or deletes a note.
2. The frontend sends a REST API request to Express.
3. The backend performs the database operation.
4. After a successful operation, the backend broadcasts an SSE event to connected clients.
5. Each client fetches the latest notes from the backend.
6. React updates the interface automatically.

The application also supports automatic SSE reconnection, connection cleanup and heartbeat messages.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /notes | Retrieve all notes |
| GET | /notes/count | Retrieve total note count |
| GET | /notes/:id | Retrieve a specific note |
| POST | /notes | Create a note |
| PATCH | /notes/:id | Update a note |
| DELETE | /notes/:id | Delete a note |
| GET | /events | Establish an SSE connection |

### Example Request

POST /notes

```json
{
  "title": "Learn Server-Sent Events",
  "content": "Implement real-time synchronization using Express and React."
}
```

## Database Schema

| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | Primary key |
| title | VARCHAR(255) | NOT NULL |
| content | TEXT | NOT NULL |
| date | DATE | NOT NULL, DEFAULT CURRENT_DATE |

## Project Structure

```text
notes-app/
├── backend/
│   ├── middleware/
│   ├── routes/
│   ├── db.js
│   ├── index.js
│   ├── sse.js
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── component/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
├── database/
│   └── init.sql
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Docker
- Docker Compose
- Git

### 1. Clone the repository

```bash
git clone https://github.com/iNaitik/notes-app.git
cd notes-app
```

### 2. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=notes_app
```

### 3. Build and start the application

```bash
docker compose up --build -d
```

Docker Compose automatically builds the frontend and backend images, starts PostgreSQL and initializes the database on first startup.

### 4. Access the application

| Service | Address |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:3000 |
| SSE Endpoint | http://localhost:3000/events |

PostgreSQL communicates with the backend through the internal Docker network.

## Docker Commands

Check container status:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs -f
```

Restart the backend:

```bash
docker compose restart backend
```

Stop the application:

```bash
docker compose down
```

Database records are preserved using a named Docker volume.

Warning: Running `docker compose down -v` deletes the database volume and its stored data.

## Technical Highlights

- Modular Express routing.
- Centralized error-handling middleware.
- PostgreSQL connection pooling.
- Parameterized SQL queries.
- React hooks and controlled form inputs.
- Native Fetch API integration.
- EventSource-based real-time communication.
- SSE client lifecycle management.
- Automatic database initialization.
- Docker health checks and service networking.
- Persistent database volumes.

## Deployment Scope

This project is configured for local development and demonstration using Docker Compose. The frontend runs through Vite, and the backend uses a single Express instance with in-memory SSE client management.

Production hosting, authentication, multi-instance event distribution and HTTPS termination are outside the current project scope.