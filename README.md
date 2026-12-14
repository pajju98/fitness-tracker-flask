
# Fitness Tracker

A full-stack Fitness Tracker web application built using React.js, Flask, and PostgreSQL. The application allows users to manage their daily workouts, track exercise duration, and view workout history through a simple and interactive dashboard.

## Features

- Add new workouts with exercise name and duration.
- View workout history.
- Edit existing workout duration.
- Delete workouts with confirmation.
- Display total workout count.
- Perform complete CRUD operations.
- Store workout records permanently in PostgreSQL.
- Integrate frontend and backend using REST APIs.
- Handle loading, error, and empty states.
- Retry failed data-fetching requests.
- Reusable React components.

## Tech Stack

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

### Backend
- Python
- Flask
- Flask-CORS
- REST APIs

### Database
- PostgreSQL
- Psycopg2

### Tools and Platforms
- Visual Studio Code
- Postman
- Git
- GitHub
- Render

## System Architecture

React Frontend
      |
      | HTTP Requests / JSON Responses
      |
Flask REST API
      |
      | SQL Queries
      |
PostgreSQL Database

## Project Structure

    FitnessTracker/
    ├── frontend/
    │   ├── src/
    │   │   ├── components/
    │   │   │   ├── WorkoutCard.jsx
    │   │   │   └── WorkoutForm.jsx
    │   │   ├── App.jsx
    │   │   ├── App.css
    │   │   ├── index.css
    │   │   └── main.jsx
    │   ├── package.json
    │   └── vite.config.js
    ├── routes/
    │   └── workout_routes.py
    ├── app.py
    ├── database.py
    ├── init_db.py
    ├── requirements.txt
    ├── .gitignore
    └── README.md

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Check API status |
| GET | /workouts | Retrieve all workouts |
| POST | /add-workout | Add a new workout |
| PUT | /update-workout/:id | Update workout duration |
| DELETE | /delete-workout/:id | Delete a workout |

## Database Schema

### Workouts Table

| Column | Data Type | Description |
|--------|-----------|-------------|
| id | SERIAL | Primary key |
| exercise | VARCHAR(255) | Exercise name |
| duration | INTEGER | Duration in minutes |

## Installation and Setup

### Backend Setup

Create a Python virtual environment:

    python -m venv venv

Activate the virtual environment:

    .\venv\Scripts\Activate.ps1

Install the required dependencies:

    pip install -r requirements.txt

Create a .env file in the root directory and configure the PostgreSQL connection:

    DATABASE_URL=your_postgresql_connection_url

Initialize the database:

    python init_db.py

Start the Flask backend:

    python app.py

Backend URL:

    http://127.0.0.1:5000

### Frontend Setup

Open a separate terminal and navigate to the frontend directory:

    cd frontend

Install the required dependencies:

    npm install

Start the React development server:

    npm run dev

Frontend URL:

    http://localhost:5173

Keep both frontend and backend servers running simultaneously.

## React Concepts Implemented

- JSX
- Functional Components
- Props
- useState Hook
- useEffect Hook
- Event Handling
- Controlled Forms
- Conditional Rendering
- Array map() and filter() Methods
- Async/Await
- Axios API Integration
- Error Handling

## Future Enhancements

- Total and average workout duration.
- Improved dashboard design.
- User registration and login.
- JWT-based authentication.
- Personalized workout history.
- Workout date tracking.
- Weekly and monthly progress tracking.
- Interactive charts and analytics.
- Responsive user interface.
- Full-stack deployment.

## Project Status

Under active development. The core frontend, backend, PostgreSQL database integration, and CRUD operations have been completed.

## Author

Prajwal P Shettigar
