# Full-Stack Todo App

A clean full-stack todo application built with **React** (frontend) and **Spring Boot / Java** (backend), deployed on Render.com.

## Features
- ✅ Create, Read, Update, Delete todos
- ✅ Toggle completion status
- ✅ Filter by All / Active / Completed
- ✅ Structured SLF4J logging throughout
- ✅ PostgreSQL database
- ✅ REST API

## Tech Stack
| Layer     | Tech |
|-----------|------|
| Frontend  | React 18 + TypeScript + Vite |
| Backend   | Spring Boot 3 + Java 17 |
| Database  | PostgreSQL |
| Deploy    | Render.com |

## Local Development

### Prerequisites
- Java 17+, Maven
- Node.js 18+
- PostgreSQL running locally (or Docker)

### Backend
```bash
cd backend
./mvnw spring-boot:run
# Runs on http://localhost:8080
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173 (proxies /api to :8080)
```

## API Endpoints

| Method | Path            | Description      |
|--------|-----------------|------------------|
| GET    | /api/todos      | List all todos   |
| GET    | /api/todos/:id  | Get one todo     |
| POST   | /api/todos      | Create todo      |
| PUT    | /api/todos/:id  | Update todo      |
| DELETE | /api/todos/:id  | Delete todo      |

## Deployment

See [Render Deployment](#render-deployment) section.

### Render Deployment
1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New → Blueprint
3. Connect this repository
4. Render reads `render.yaml` and provisions:
   - PostgreSQL database
   - Spring Boot backend service
   - React static site
