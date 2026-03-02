# TaskFlow – Frontend Internship Assignment

## Overview
TaskFlow is a multi-page frontend application built using **React + Vite** as part of an internship evaluation task.  
The goal of the project was to demonstrate frontend fundamentals such as routing, component structure, state handling, and automated testing.

The application focuses on **clean structure, reachability of all pages, and testable user flows**, rather than heavy business logic.

---

## Tech Stack
- React (with Vite)
- JavaScript (ES6)
- React Router
- CSS (plain CSS, no UI framework)
- Vitest + React Testing Library (component tests)
- Playwright (end-to-end browser automation)

---

## Application Routes
The app includes more than 10 fully reachable routes:

- /login  
- /register  
- /forgot-password  
- /dashboard  
- /profile  
- /tasks  
- /tasks/create  
- /tasks/:id  
- /tasks/edit/:id  
- /reports  
- /settings  
- /help  

All pages share a common layout and navigation for consistency.

---

## Core Features
- Login and Logout flow (mock authentication)
- Shared layout with active navigation highlighting
- Task creation and task listing
- Client-side persistence using localStorage
- Clean separation of pages and components

---

## Testing Strategy

### Component Testing
- Implemented using **Vitest + React Testing Library**
- Focused on validating form behavior and UI interactions

### End-to-End Testing
- Implemented using **Playwright**
- Real browser automation covering critical user flows:
  - Login → Dashboard
  - Create Task → Task appears in Task List

This approach balances test coverage with maintainability.

---

## How to Run the Project

### Install dependencies
```bash
npm install
```

### Start the development server
```bash
npm run dev
```

### Run component tests
```bash
npm test
```

### Run end-to-end tests
```bash
npx playwright test
```

---

## Design Decisions (Summary)
- Used React + Vite for a lightweight, modern setup
- Kept pages simple and structured to allow easy iteration
- Focused deeper logic and automation on core user flows
- Avoided overengineering while ensuring scalability

---

## Notes
This project was intentionally designed as a **frontend skeleton** suitable for extension based on further requirements or feedback.

---

## Author
Shreyak Malik
Internship Assignment – Frontend Development
