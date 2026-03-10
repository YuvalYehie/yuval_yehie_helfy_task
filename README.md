## Task Manager App - Yuval Yehie

This is a full-stack Task Manager application built as a home assignment. It features a React frontend and an Express.js backend with in-memory data storage.

### Setup and Installation

**Backend Setup** 
1. Open a terminal and navigate to the backend directory: `cd backend`.
2. Install the necessary dependencies: `npm install`.
3. Start the server: `npm start`. The server runs on port 4000.

**Frontend Setup** 
1. Open a second terminal and navigate to the frontend directory: `cd frontend`.
2. Install the React dependencies: `npm install`.
3. Start the server: `npm start`. The application runs on port 3000.

### API Documentation
The backend provides a RESTful API with the following endpoints:

1. **GET**
    Endpoint: `/api/tasks`
    Description: Get all tasks

2. **POST**  
    Endpoint: `/api/tasks`
    Description: Create a new task
    
3. **PUT** 
    Endpoint: `/api/tasks/:id`
    Description: Update an existing task

4. **DELETE**
    Endpoint: `/api/tasks/:id`
    Description: Delete a specific task

5. **PATCH**
    Endpoint: `/api/tasks/:id/toggle`
    Description: Toggle task completion status
    
### Assumptions and Design Decisions
**Endless Carousel:** The core requirement of an animated carousel was implemented using vanilla JavaScript and React hooks. No external carousel libraries were used.

**In-Memory Storage:** Data is stored in a simple array on the server. This means data will reset if the backend server is restarted.

**Styling:** Following the requirements, only regular CSS was used.

**Component Architecture:** The app is structured into modular components including `TaskList`, `TaskItem`, `TaskForm`, and `TaskFilter`.

**Visual Hierarchy:** Priority levels (low, medium, high) are visually indicated using distinct colors and badges.

### Time Spent on Each Part
The project was completed within the 4-hour allocation:
- Backend API: 90 minutes.
- Frontend Core Features: 120 minutes.
- Styling & UI Polish: 30 minutes.
