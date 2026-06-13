# GraphBuilder - Frontend Engineering Task

An interactive, dark-themed dashboard application for visualizing service architecture and infrastructure graphs. Built for the Ainyx Solutions Frontend Engineering Intern assignment.

## 🚀 Features

- **Dynamic Graph Rendering:** Interactive canvas using `@xyflow/react` to display complex microservices, databases, and caches as nodes.
- **Mocked API Integration:** Uses Mock Service Worker (`msw`) to intercept API requests and serve graph data entirely client-side without a real backend.
- **Asynchronous State Management:** Utilizes `@tanstack/react-query` for reliable data fetching, caching, and state synchronization.
- **Global Client State:** Uses `zustand` to manage UI state across deeply nested components efficiently (e.g., managing the currently selected application and node).
- **Custom UI Components:** A fully customized dark-mode interface featuring dynamic dropdowns, gradient sliders, interactive tabs, and complex node layouts designed from scratch without external component libraries.

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Graphing Library:** `@xyflow/react` (React Flow)
- **Data Fetching:** `@tanstack/react-query`
- **Global State:** `zustand`
- **API Mocking:** `msw` (Mock Service Worker)



## 🧠 Architecture Highlights

- **`useGraphStore` (Zustand):** Keeps track of global state (e.g., `selectedAppId`, `selectedNodeId`). Allows disparate components like `TopBar` and `GraphCanvas` to communicate without prop drilling.
- **`useAppGraph` (React Query):** A custom hook wrapping `@tanstack/react-query` to fetch graph data based on the `selectedAppId`. Provides robust loading states and easy refetching capabilities.
- **`MSW` Setup:** Located in `src/mocks`. `handlers.ts` intercepts `/api/apps` and `/api/apps/:appId/graph` requests to simulate a real-world asynchronous API interaction with artificial delays (`delay(300)`).
- **Custom Node (`ServiceNodeComponent.tsx`):** A highly customized React Flow node implementing specific logic for different service types (Database, Cache, Queue) and statuses.

## 🎨 UI/UX Design
The application features a modern, developer-centric dark theme consisting of:
- A custom `LeftRail` navigation mimicking an IDE sidebar.
- A functional `TopBar` with a custom dropdown selector for applications.
- Complex `ServiceNodeComponents` featuring internal state (tabs, sliders) that operate independently within the React Flow canvas.

---