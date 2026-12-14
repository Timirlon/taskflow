# TaskFlow architecture

TaskFlow provides a signed-in workspace for managing projects, maintaining tasks and tracking progress. A project has a name and optional description. A task has a title, optional description and deadline, status, priority and optional project. Users can combine task filters and search by title. Dashboard statistics cover every task in the workspace. The notification host displays dismissible feedback after actions.

## Directory structure

| Area | Responsibility |
| --- | --- |
| `frontend/src/app/store` | Configure reducers, RTK Query middleware and typed hooks |
| `frontend/src/app/router` | Compose routes and provide project options to the task feature |
| `frontend/src/app/providers` | Wire Redux, theme and browser routing |
| `frontend/src/features/auth` | Restore session, sign in, show profile and sign out |
| `frontend/src/features/dashboard` | Query and present statistics |
| `frontend/src/features/projects` | Manage project cards, edit forms and project details |
| `frontend/src/features/tasks` | Query, filter, present and mutate tasks |
| `frontend/src/features/notifications` | Queue and render application notifications |
| `frontend/src/shared` | Transport, layout, feedback, domain types, date formatting and debounce |
| `backend/src/main/java/edu/taskflow` | Controller, service, repository, entity, DTO, mapper, enums, configuration and exception packages |
| `backend/src/test` | Service and REST workflow checks |

## Dependency direction and composition

`App` initializes providers, the session gate, the route tree and the notification host. `AppLayout` supplies the sidebar, top bar and outlet. The router passes a profile menu into its layout slot. The shared layout can therefore render a user control without importing authentication code.

Feature entry points expose route components and the hooks required for composition. The global tasks route obtains project choices and passes them to `TasksContainer`. Project details uses the same task component with a fixed project ID. The task feature receives plain project options as props, so it has no dependency on the projects feature. The dashboard consumes a statistics endpoint independently of the task screen.

The shared API provides one REST transport and one tag registry. Feature API modules inject endpoints locally. Store wiring imports reducer definitions. Presentation code uses typed dispatch and selector hooks. Type-only imports carry contracts without creating runtime paths.

## Component responsibilities

`DashboardContainer` subscribes to statistics and handles initial loading, errors and retry. `DashboardPresenter` receives a statistics object and a refresh flag. It renders cards, distributions and the empty chart state.

`TasksContainer` owns filter values, debounced title search, dialog mode, data fetching and mutation handlers. `TasksPresenter` renders the current results, filters, row actions and query feedback. It delegates changes through typed callbacks. `TaskDialog` owns the editable draft. Query results stay in RTK Query.

Reusable feedback components standardize skeletons, retry and empty states. `ConfirmDialog` supplies the pending and dismissal behavior used by destructive actions. `useDebouncedValue` delays server searches while the user types and clears stale timers when the input changes.

## Request and state lifecycle

1. At startup the session gate queries the current profile before showing protected routes. It distinguishes an unauthenticated response from an API failure.
2. Queries are keyed by endpoint and filters. The task container reads `currentData` so switching filters cannot render rows from the previous filter combination as current results.
3. Before a write, the transport obtains a CSRF token and sends it with the credentials-bearing request. Backend controllers validate the payload and call transactional services.
4. While a mutation is pending, the relevant submit or confirm button is disabled. A successful mutation closes its dialog. If saving fails, the draft remains available and the error is displayed.
5. Successful task mutations invalidate `Tasks` and `Statistics`. Active subscriptions refetch automatically. An invalidated inactive statistics entry is fetched when the user returns to the dashboard. Project deletion also invalidates `Tasks` because associations can change.
6. Containers dispatch feedback to the notification slice. A separate snackbar host selects the first queued message and removes it upon dismissal or timeout. Authentication endpoints and protected routes use the auth slice. Logout clears application query data.

## Backend and persistence

Spring Security checks session identity and CSRF. Login checks the BCrypt hash and creates a new session. The API returns DTO records and errors with a `message` field. Services map persisted entities inside the transactional boundary. Project deletion unassigns tasks in the same transaction. Dashboard aggregation uses the server's local calendar day and counts only unfinished tasks with a date strictly before today as overdue.

H2 stores work data in a local file. Demo seeding occurs once, using the existence of the demo account as the marker. The local origin configuration permits frontend requests with credentials. The Vite development proxy keeps browser requests same-origin during normal local use.

[View the Mermaid diagram](architecture-diagram.mmd)
