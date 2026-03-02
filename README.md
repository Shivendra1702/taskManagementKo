# Task Management Portal

A full-stack task management application built with a React frontend and an Express/MongoDB backend. The portal features secure user authentication utilizing JWT stored in HTTP-only cookies, allowing users to safely create, view, and manage their own tasks.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/) running locally on default port `27017`

### Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the backend development server (runs on port 8000):
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The application will typically be accessible at `http://localhost:5173`.*

---

## Technical Details & Assessment Notes

### AI Assistance (Pair Programming)
During the development of this project, I utilized an AI coding assistant to accelerate the implementation of boilerplate code and debug configuration issues. 

**Key areas where AI was used:**
1. **Scaffolding UI Components:** I instructed the AI to generate the basic JSX structure for the `Auth.jsx` and `Tasks.jsx` components based on my functional requirements, allowing me to focus on the core logic rather than UI layouts.
2. **Middleware Syntax:** I utilized AI to quickly generate the exact syntax for setting up `cookie-parser` and defining the `verifyToken` JWT middleware in Express.
3. **Debugging CORS & Cookies:** I used AI to help identify and resolve a cross-origin resource sharing (CORS) conflict between the Vite frontend port (`5173`) and the Express backend (`8000`), specifically regarding the `credentials: 'include'` fetch property required for HTTP-only cookies.

### My Core Contributions
- **System Architecture:** Designed the overall full-stack architecture, deciding on a decoupled React/Express stack with MongoDB.
- **Database Schema:** Structured the `users` and `tasks` collections, ensuring tasks are correctly associated with the authenticated user.
- **Security Implementation:** Chose to implement JWT utilizing HTTP-only cookies (instead of `localStorage`) to protect against XSS vulnerabilities, and added `bcrypt` password hashing.
- **Application Flow:** Designed the user flow from sign-up/sign-in directly to the task dashboard, and implemented the session persistence mechanism (`/check-auth`) to keep users logged in across page reloads.
