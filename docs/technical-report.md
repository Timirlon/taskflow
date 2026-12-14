# Design and Implementation of a Modular Frontend Application Architecture

**Project:** TaskFlow — Project Management System  
**Report scope:** frontend modularity, state management and asynchronous operations

## 1. Introduction

Project management software coordinates related work that changes over time. In a small application a list, a form and an analytics view can appear to have independent responsibilities. Once a user completes a task, however, that operation can change the rows returned by several filters, the number of overdue tasks and the distribution shown in a chart. Each screen must represent the same persistent workspace, including when the server rejects an operation. TaskFlow treats this coordination problem as the central design exercise.

The project demonstrates the design of a modular frontend against a real REST API. The frontend uses React and strict TypeScript, with Redux Toolkit for shared application state and RTK Query for request processing and caching. The supporting Spring Boot application uses conventional layers and an embedded H2 database. The implementation emphasizes traceable dependencies, explicit component responsibilities and behavior that can be examined through the user interface and tests.

## 2. Functional requirements

The authentication module supplies a login form, a local demonstration account, a current profile and logout. A frontend route guard checks the application’s authentication state. The backend independently checks the session for protected operations. The user can return to a protected screen after a browser refresh while the session remains valid.

The project module supports listing, creation, editing, details and confirmed deletion. A project details page includes tasks belonging to that project. Deleting a project preserves its tasks by removing their associations. This behavior is communicated in the delete dialog because it changes the outcome of a destructive action.

The task module supports creating, editing, filtering, searching and deleting work items. Each task may have a project and a date-only deadline. The workflow has three statuses, to do, in progress and done, and three priority levels. Filters combine, with search matching a case-insensitive substring in a task title. Editing a task can move it out of the currently selected filter.

The dashboard reports the total number of tasks, completed items, in-progress items, overdue items and completion percentage. A status pie chart and a priority bar chart display the two distributions. The backend calculates these values across the workspace. Overdue items are unfinished tasks whose deadline is before the current server date. An empty workspace has zero percent completion and displays an empty chart state. In-app notifications acknowledge successful changes and present failures.

## 3. Architectural design

The frontend has three main areas. The application layer sets up the Redux store, routing and theme. Feature modules group use-case code by ownership. Shared code provides UI components, the transport, types and utilities that several modules can use. Each feature groups internal code according to its responsibilities. For example, tasks has API, container and component files, while the notification module needs a slice and a rendering component.

React represents screens as composed components with explicit inputs. Components such as tables, form fields and application layout can be evaluated with fixture data. TypeScript checks that inputs such as task status, priority and callbacks agree across boundaries. These checks apply to TypeScript consumers of the API definitions. External JSON still depends on the REST contract and backend validation. [1]

The dashboard and tasks use the Container/Presenter pattern at the screen boundary. The dashboard container subscribes to statistics, handles loading and failure, and passes available data to the dashboard presenter. The presenter transforms values into chart series and renders statistics cards. The tasks container selects a query from filter values, manages dialog intent and calls mutation endpoints. The presenter renders the filter controls and table and delegates user actions via callbacks.

This split has a cost. The task presenter has a richer prop contract than a component that imports the store and API directly. That contract identifies the data and actions expected by the screen and makes the presentation easy to render independently. Small components can keep local state, as the task dialog does with its editable draft. This keeps the pattern focused on the boundaries where data access and rendering have meaningful independent responsibilities.

The route layer composes project data and the tasks container on the global tasks page. The project details module embeds that container with a fixed project ID. The container takes its project options as typed props. Renaming the project query hook or moving its underlying API file therefore affects the project layer and route composition while the tasks feature keeps its contract. Similarly, the shared application layout accepts the profile menu through a React node.

## 4. Implementation

Vite hosts the development frontend and forwards API calls to the local backend. React Router defines public login and protected work routes. Material UI supplies the component primitives and theme. Responsive layouts adapt the sidebar into a temporary drawer, and wide task tables scroll within their container. Recharts renders the statistics with responsive containers. Status and priority indicators include text and color.

Authentication uses Spring Security and a local database account. BCrypt protects the stored credential. Following a successful login, the backend replaces the pre-authentication session and saves the new security context. A CSRF endpoint exposes a token for the browser client, which sends it on state-changing requests. The frontend sends credentials and obtains a fresh CSRF token for each write. The demo deployment intentionally uses a single workspace and local HTTP. [4]

REST controllers validate request records and delegate to services. Services handle lookup, transaction boundaries and mapping to response records. The project service updates task associations and deletes a project in one transaction. Spring Data repositories implement persistence and the filtered task query. Optional filters are transferred as query parameters. The response types expose stable IDs, dates and statuses. Errors caused by invalid requests, missing records or failed authentication carry a readable message and an appropriate HTTP status.

H2 is configured in file mode for the normal application. Initial startup creates the demo account and a small collection of representative tasks and projects. Account existence acts as a seed marker so restarting after deleting a seeded item leaves that deletion intact. Tests use a separate in-memory H2 database.

## 5. Asynchronous state management

TaskFlow assigns state according to ownership and lifetime. A form draft belongs to the dialog. A filter belongs to the corresponding container. Identity and staged notifications are application state because multiple parts of the UI consume them. Project records, task records and analytics belong to the server and are cached by RTK Query. The authentication slice retains the session profile needed by route guards and the menu, and the notification slice keeps a queue. Keeping work records in the API cache prevents independently maintained copies from drifting.

Redux Toolkit provides reducer creation and standard store wiring. Its explicit action-oriented updates suit events such as login, logout, notification creation and dismissal. RTK Query adds request status, argument-specific caching and automatic invalidation. The project uses one base API and lets each feature inject its endpoints. A shared API reduces transport duplication and lets the features share a tag vocabulary. [2, 3]

For a search operation, the presenter forwards input to the container. The container debounces text and passes the resulting value and selected filters to the task query. Cached results are identified by the combination of endpoint and arguments. The task screen checks the data for the current arguments so old results from another filter are kept out of view. An initial request renders a skeleton and a background request can display progress. A failed query displays a message and a retry control. A successful empty response displays a separate state.

For a task status update, the container awaits the mutation result. The REST operation validates and saves the change. The client confirms success, dismisses the dialog and dispatches a notification. RTK Query invalidates task and statistics entries. Active subscriptions refresh, and an invalidated inactive dashboard cache entry is retrieved on the next visit. The dashboard receives the server-calculated numbers without importing task mutation logic. If a write fails, the save dialog stays open with the draft and the user receives feedback.

Choosing a server-confirmed update keeps the visible interpretation of task and dashboard data aligned with persisted results. The user waits for the mutation before seeing confirmation, which is a trade-off relative to optimistic editing. The benefit is a smaller failure-handling surface, since the implementation avoids rolling back several projections of the same change.

## 6. Architectural evaluation

A useful evaluation question is how many unrelated modules a change must touch. Changing the colors or labels of the charts primarily involves the dashboard presenter or shared UI contracts. Changing task creation and filtering typically involves the task API, container and component files. The corresponding backend change, if required, belongs to the task DTO, service and repository. Feedback and session handling are centralized where shared behavior requires coordination.

The cache invalidation boundary can be inspected by tracing a single write. A successful task update triggers the declared task and statistics invalidation. It does not issue a separate manual dashboard refresh from a page handler. The backend remains the source of the completion percentage and overdue calculation. This approach keeps dashboard ownership clear when other interfaces also mutate tasks.

Focused frontend tests target the authentication and notification reducers, task table rendering and callback wiring, and the empty dashboard presentation. Backend tests cover task creation and missing task handling at the service boundary. MockMvc tests describe an authenticated workflow with CSRF, validation, task filtering, a completion update, changed statistics and deletion. These tests serve as checks at selected boundaries. This report makes no claims about measured throughput, performance or test outcomes.

The delivery addresses modularity through feature ownership and composition, functional implementation through the workspace flows, asynchronous operations through RTK Query and state separation, and justification through comparison with layer-based organization. The README, architecture diagram and defense script support inspection and demonstration.

## 7. Comparative analysis

| Criterion | TaskFlow feature-based frontend | Traditional layer-based frontend |
| --- | --- | --- |
| Primary grouping | Use cases such as tasks and projects | Technical types such as components, hooks and APIs |
| Location of a feature change | Related files sit together in one feature | Changes can cross several top-level directories |
| Reuse | Promote common elements into shared code after real reuse | Central technical folders give utilities an obvious starting location |
| Dependency control | Public feature boundaries and explicit composition are important | Technical layers can define direction, while components within a layer can become coupled |
| Small application cost | Extra naming and module boundaries | Simple initial layout with fewer directories |
| Growth concern | Inconsistent internal conventions or oversized shared code | Crowded component and API directories with weak use-case ownership |

A layer-based frontend is reasonable when an application has only a few screens or its maintainers organize primarily by technology. In TaskFlow, the dashboard, task work, projects and authentication have different reasons to change. Keeping each use case’s UI and API definitions together makes changes easier to locate. The project still uses technical layers inside features and a layered backend, where transaction and persistence boundaries make the grouping useful.

React supports the chosen separation through composable functions and typed props. Redux Toolkit makes globally shared actions and state explicit. Using React context alone for local application state would reduce one dependency, but the team would still need a server-caching and invalidation approach. RTK Query integrates that concern with the existing store. Its use introduces tag rules that developers must understand and maintain. A distinct query library could provide equivalent caching with separate setup and conventions. This project uses one Redux-oriented model so the assignment can trace both client and server state ownership through the application. [1, 2, 3]

The Container/Presenter split offers a concrete seam for rendering tests. Co-locating query hooks directly with UI would simplify small independent screens. When the query, filters, dialogs and feedback become substantial, the split isolates those interactions at the feature boundary. The selected implementation uses it explicitly where demonstrations and independent rendering benefit most.

## 8. Scalability and maintainability limitations

The task list has no server pagination. Its search uses substring matching, which can become expensive as the workspace grows. Dashboard statistics load task entities and aggregate them in the service. The design is suited to a small local dataset. Database grouping and pagination would require endpoint and UI contract updates if the dataset became large.

Task tags use list-wide invalidation. A successful edit can invalidate every cached task filter because an item may enter or leave any combination. When many views stay subscribed, this can produce additional reads. More targeted tags could reduce that work, provided filtered lists still refresh when membership changes.

The local application has a single shared workspace and session state tied to one backend instance. It has no per-user authorization model or multi-instance session strategy. File-based H2 and automatic schema updates reduce setup, while migration versioning and a server database would be appropriate for broader deployment. The current date for overdue calculation is based on the backend clock, which is acceptable for the local use case and would require a product decision for multiple time zones.

The project’s automated checks cover representative examples. They do not exercise every browser interaction, concurrent edit scenario or screen size. The REST workflow and presenter tests describe concrete behavior that can be expanded if the assignment develops into a larger application.

## 9. Conclusion

TaskFlow implements the assignment through feature modules coordinated by typed component boundaries, a shared API and a small global application state. The task and dashboard interaction demonstrates the central design, because one write changes independent cached views through declarative invalidation. The conventional Spring Boot service supports this behavior with validated endpoints, persistence and local session authentication. The architecture favors visible ownership and reproducible workflows while accepting the size and deployment limits of an educational project.

## 10. References

1. React. [Thinking in React](https://react.dev/learn/thinking-in-react).
2. Redux. [Redux Toolkit documentation](https://redux.js.org/toolkit/).
3. Redux. [RTK Query automated re-fetching](https://redux.js.org/toolkit/rtk-query/usage/automated-refetching).
4. Spring Security. [Cross-site request forgery](https://docs.spring.io/spring-security/reference/6.5/servlet/exploits/csrf.html).
