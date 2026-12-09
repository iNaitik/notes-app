
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:09090b,50:18181b,100:16a34a&height=220&section=header&text=Notely&fontSize=75&fontColor=ffffff&fontAlignY=40&desc=Write.%20Sync.%20Simplify.&descSize=20&descAlignY=65" width="100%" alt="Notely Banner"/>

**A minimal, real-time note-taking application.**

Create, edit and organize your notes with seamless synchronization across browser tabs.

<br/>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-18181B?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

![SSE](https://img.shields.io/badge/Real--Time-SSE-16A34A?style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/iNaitik/notes-app?style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/iNaitik/notes-app?style=flat-square)

<br/>

[Features](#-features) ·
[Architecture](#-architecture) ·
[Quick Start](#-quick-start) ·
[API Reference](#-api-reference) ·
[Tech Stack](#-tech-stack)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### ⚡ Real-Time Sync
Changes are automatically reflected across connected browser tabs using Server-Sent Events.

</td>
<td width="50%">

### 📝 Note Management
Create, read, update and delete notes through a simple and intuitive interface.

</td>
</tr>
<tr>
<td>

### 🔄 Automatic Reconnection
Automatically reconnects interrupted SSE connections and retrieves the latest notes.

</td>
<td>

### 🎨 Minimal Interface
Responsive dark-themed design with a live connection status indicator.

</td>
</tr>
<tr>
<td>

### 🗄️ Persistent Storage
PostgreSQL-backed storage with persistent Docker volumes.

</td>
<td>

### 🐳 Dockerized Setup
Frontend, backend and database run in separate containers using Docker Compose.

</td>
</tr>
</table>

## 🏗️ Architecture

Notely combines REST APIs for note management with a persistent SSE connection for real-time updates.

```mermaid
flowchart LR
    A["React Client A"]
    B["React Client B"]
    C["Express API"]
    D[("PostgreSQL")]
    E["Persistent Volume"]

    A <-->|REST API| C
    B <-->|REST API| C
    C -->|SSE Events| A
    C -->|SSE Events| B
    C <-->|SQL Queries| D
    D --- E

    style A fill:#18181b,stroke:#61dafb,color:#fff
    style B fill:#18181b,stroke:#61dafb,color:#fff
    style C fill:#18181b,stroke:#16a34a,color:#fff
    style D fill:#18181b,stroke:#4169e1,color:#fff
    style E fill:#18181b,stroke:#2496ed,color:#fff
```

### Real-Time Synchronization

```mermaid
sequenceDiagram
    participant A as Browser Tab A
    participant API as Express API
    participant DB as PostgreSQL
    participant B as Browser Tab B

    Note over A,B: SSE connections established

    A->>API: POST /notes
    API->>DB: INSERT note
    DB-->>API: Created note
    API-->>A: SSE notification
    API-->>B: SSE notification
    API-->>A: 201 Created

    par Refresh Tab A
        A->>API: GET /notes
        API->>DB: SELECT notes
        DB-->>API: Notes
        API-->>A: Latest notes
    and Refresh Tab B
        B->>API: GET /notes
        API->>DB: SELECT notes
        DB-->>API: Notes
        API-->>B: Latest notes
    end

    Note over A,B: Both interfaces synchronized
```

> [!NOTE]
> SSE is used for server-to-client notifications, while standard REST requests handle note creation, modification and deletion.

## 🚀 Quick Start

### Prerequisites

- Git
- Docker
- Docker Compose

### 01 — Clone the repository

```bash
git clone https://github.com/iNaitik/notes-app.git
cd notes-app
```

### 02 — Configure environment variables

Create a `.env` file in the project root using `.env.example`.

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=notes_app
```

### 03 — Start the application

```bash
docker compose up --build -d
```

Docker Compose builds the application images, starts PostgreSQL and initializes the database automatically on first startup.

### 04 — Open Notely

| Service | URL |
| :--- | :--- |
| Frontend | [localhost:5173](http://localhost:5173) |
| Backend API | [localhost:3000](http://localhost:3000) |
| SSE Stream | [localhost:3000/events](http://localhost:3000/events) |

> [!TIP]
> Open Notely in two browser tabs. Create, edit or delete a note in one tab and watch the other tab update automatically.

## 🔌 API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/notes` | Retrieve all notes |
| `GET` | `/notes/count` | Retrieve total note count |
| `GET` | `/notes/:id` | Retrieve a specific note |
| `POST` | `/notes` | Create a note |
| `PATCH` | `/notes/:id` | Update a note |
| `DELETE` | `/notes/:id` | Delete a note |
| `GET` | `/events` | Establish an SSE connection |

<details>
<summary><b>Example API Request</b></summary>

<br/>

**POST** `/notes`

```json
{
  "title": "Learn Server-Sent Events",
  "content": "Build real-time applications with Express and React."
}
```

**SSE notification**

```json
{
  "type": "note_created",
  "id": 1
}
```

</details>

<details>
<summary><b>Database Schema</b></summary>

<br/>

```sql
CREATE TABLE IF NOT EXISTS notes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    date DATE NOT NULL DEFAULT CURRENT_DATE
);
```

</details>

## 🛠️ Tech Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=react,vite,js,css,nodejs,express,postgres,docker,git&perline=9" alt="Technology Stack"/>

</div>

<br/>

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, JavaScript, CSS |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL, node-postgres |
| **Communication** | REST API, Server-Sent Events |
| **Infrastructure** | Docker, Docker Compose |

## 📂 Project Structure

<details>
<summary><b>Expand directory structure</b></summary>

<br/>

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
│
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
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   └── init.sql
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── readme.md
```

</details>

## 🐳 Docker Commands

| Command | Description |
| :--- | :--- |
| `docker compose up --build -d` | Build and start services |
| `docker compose ps` | Check container status |
| `docker compose logs -f` | Stream application logs |
| `docker compose restart backend` | Restart backend |
| `docker compose down` | Stop all services |

> [!WARNING]
> Running `docker compose down -v` permanently deletes the PostgreSQL volume and its stored notes.

## 💡 Engineering Highlights

- Modular Express routing and centralized error handling.
- Parameterized SQL queries and PostgreSQL connection pooling.
- React hooks and controlled form inputs.
- EventSource-based real-time communication.
- SSE heartbeat messages and client lifecycle management.
- Automatic database initialization.
- Docker health checks and internal service networking.
- Persistent database volumes.

## 📌 Deployment Scope

Notely is designed for local development and demonstration.

The application uses a single Express instance with in-memory SSE client management and a Vite development server.

Authentication, production hosting, HTTPS termination and distributed event broadcasting are outside the current project scope.

---

<div align="center">

### Built by [Naitik Seth](https://github.com/iNaitik)

If you find this project interesting, consider giving it a ⭐

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:09090b,50:18181b,100:16a34a&height=100&section=footer" width="100%" alt="Footer"/>

</div>
