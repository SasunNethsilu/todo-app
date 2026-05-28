# Todo App

A fast, modern, and responsive Todo application built with a React frontend, a FastAPI backend, and a MySQL database. This project is structured as a Monorepo, keeping the frontend UI and backend API neatly organized in a single repository.

## Tech Stack

* **Frontend:** React, Vite, Tailwind CSS
* **Backend:** Python, FastAPI, SQLAlchemy
* **Database:** MySQL
* **Version Control:** Git & GitHub

## Project Structure

```text
todo-app/
├── backend/                  # FastAPI Python application
│   ├── main.py               # Application entry point & routes
│   ├── database.py           # MySQL connection setup
│   ├── models.py             # SQLAlchemy database models
│   ├── schemas.py            # Pydantic validation schemas
│   ├── database_schema.sql   # MySQL database structure dump
│   └── requirements.txt      # Python dependencies
└── frontend/                 # React frontend application
    └── my-react-app/         # Vite workspace
        ├── src/              # React components and views
        ├── package.json      # Node dependencies
        └── vite.config.js    # Vite & Tailwind configuration
        
```

## 🛠️ Local Setup Instructions

Follow these steps to get the application running on your local machine.

### Prerequisites
* Node.js and npm installed
* Python 3.10+ installed
* A local MySQL Server running

### 1. Clone the Repository

```
git clone https://github.com/YOUR_USERNAME/todo-app.git
cd todo-app
```

### 2. Database Configuration
1. Open your local MySQL instance.
2. Create a new database for the application.
3. Import the database structure using the provided SQL dump:

```
mysql -u your_username -p your_database_name < backend/database_schema.sql
```

### 3. Backend Setup (FastAPI)
Open a terminal and navigate to the backend folder to set up your Python environment.

```
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

**Environment Variables:**
Create a .env file inside the backend folder and add your local MySQL credentials:

```
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
DB_NAME=your_database_name
```

**Start the Server:**

Make sure you are in the root 'todo-app' folder before running this

```
uvicorn backend.main:app --reload
```

*The backend API will be running at http://127.0.0.1:8000*

### 4. Frontend Setup (React + Vite)
Open a new terminal tab and navigate to the React workspace.

```
cd frontend/my-react-app
npm install
npm run dev
```

*The frontend will be running at http://localhost:5173*