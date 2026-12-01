# StudentHub — SIS 3 + SIS 4 + SIS 5

This is the original StudentHub SIS3/SIS4 project extended with a SIS5 Task Management section.

## Run
Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually http://localhost:5173).

Demo login:
- Email: `student@example.com`
- Password: `123456`

## Preserved SIS3/SIS4 features
- Vue 3 + Vite
- Vue Router: lazy-loaded pages, dynamic assignment details route, navigation guard and 404
- Axios service and JSONPlaceholder REST API
- Vuex store for students and assignments
- Ant Design Vue interface
- Login, Dashboard, Students, Assignments, Assignment Details and Profile
- Loading and error handling for API requests

JSONPlaceholder is a testing API. POST/PUT/DELETE requests are simulated; local Vuex state is updated for the demonstration.

## SIS5 additions
The new **Task Management** sidebar item opens `/tasks`.

- Pinia store: `src/stores/taskStore.js` — state, getters, actions and persisted state.
- Ant Design Vue components for cards, statistics, forms, inputs, selects, tables, tags and notifications.
- Composables: `src/composables/useTasks.js` and `src/composables/useTaskForm.js`.
- Vue 3 Composition API and `<script setup>`.

Task features: create, edit, delete, change status/priority, search, filter, statistics and localStorage persistence.

## Why Vuex and Pinia both exist
Vuex is retained for the original SIS3/SIS4 student and assignment functionality. Pinia is used for the new SIS5 Task Management feature, extending the previous work without breaking it.


## SIS6 — Vue Authorization System

- Pinia auth store: `src/stores/authStore.js`.
- The store contains the token, `login()` and `logout()` actions.
- The token is saved in `localStorage` under `studenthub-token`.
- Vue Router `beforeEach` protects routes marked with `meta.requiresAuth`.
- Unauthenticated users are redirected to `/login`; after login they return to the requested page.
- Logout clears the token and returns to the login page.

Demo credentials:
- Email: `student@example.com`
- Password: `123456`

**Note:** This project has no authentication backend. The login action creates a demo token after validating the demo password. It demonstrates the SIS6 client-side token storage and route protection requirements; it is not production authentication and does not issue a server-verified JWT.
