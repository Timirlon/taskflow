# TaskFlow — Project Management System

TaskFlow is a master's assignment for “Design and Implementation of a Modular Frontend Application Architecture.” Use it to organize projects and tasks, track deadlines, and see progress in an analytics dashboard.

## Stack and architecture

The frontend uses React, strict TypeScript, Vite, React Router, Material UI, Recharts, Redux Toolkit, RTK Query and ESLint. The backend uses Java 21, Spring Boot, Spring MVC, Spring Data JPA, Bean Validation, Spring Security, H2 and Maven. Vitest, Testing Library, JUnit, Mockito and MockMvc cover the principal boundaries.

The React application organizes code by feature. Dashboard and task containers translate queries and user intent into typed presenter props. Redux slices hold session identity and notifications. RTK Query owns the work and analytics cache, and task mutations invalidate both task and statistics queries. The backend follows controller, service and repository layers.

```text
taskflow/
├── frontend/   React application and frontend tests
├── backend/    Spring Boot API, Maven Wrapper and backend tests
├── docs/       Architecture, Mermaid diagram and technical report
├── .gitignore
└── README.md
```

## Prerequisites

Install a JDK 21 and Node.js 22 LTS or newer with npm. Check that `java` and `node` are on PATH. The Maven Wrapper downloads Maven automatically. Initial installation needs internet access to the npm registry and Maven Central.

## Run locally

Open two terminals at the `taskflow` directory. Start the backend first.

```bash
cd backend
./mvnw spring-boot:run
```

On Windows PowerShell:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Start the frontend in the second terminal.

```bash
cd frontend
npm install
npm run dev
```

On Windows PowerShell:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open [TaskFlow](http://localhost:5173). Vite forwards `/api` to the backend on port 8080. Run the backend from its directory to reuse its H2 database under `backend/data/`. The first launch creates the demo account and examples. Subsequent launches preserve edits. A server restart requires a new login.

| Demo username | Demo password |
| --- | --- |
| `demo` | `TaskFlowDemo2026` |

Authentication is designed for local educational use. The demo account shares one workspace. The password is BCrypt-hashed in H2, and the backend uses an HttpOnly session cookie and session-backed CSRF validation. The local configuration uses HTTP.

## REST API

| Method | Endpoint | Result |
| --- | --- | --- |
| GET | `/api/auth/csrf` | CSRF token and header name |
| POST | `/api/auth/login` | Establish session and return profile |
| POST | `/api/auth/logout` | End session |
| GET | `/api/auth/me` | Current profile |
| GET, POST | `/api/projects` | List or create projects |
| GET, PUT, DELETE | `/api/projects/{id}` | Read, replace or delete project |
| GET, POST | `/api/tasks` | List or create tasks |
| GET, PUT, DELETE | `/api/tasks/{id}` | Read, replace or delete task |
| GET | `/api/dashboard/statistics` | Workspace totals and distributions |

For writes, keep the session cookie received from `GET /api/auth/csrf` and send the returned token using its header name. Retrieve a fresh token after login, which replaces the session, and after logout before the next login. The frontend does this automatically before each write. Only the CSRF and login endpoints are available prior to authentication.

Task list filters are optional and combine using AND. For example, `/api/tasks?status=TODO&priority=HIGH&projectId=1&search=review` searches that project for high-priority open tasks whose titles contain “review.” Project deletion leaves associated tasks unassigned. Deadlines are date-only, and the backend considers an incomplete task overdue the day after its deadline.

## Checks

From `frontend/` after installing dependencies:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

From `backend/`:

```bash
./mvnw test
./mvnw package
```

For Windows use `npm.cmd` and `.\mvnw.cmd` with the same arguments. Backend endpoint tests use a separate in-memory database.

## Documentation

- [Architecture](docs/architecture.md)
- [Mermaid diagram](docs/architecture-diagram.mmd)
- [Technical report](docs/technical-report.md)
