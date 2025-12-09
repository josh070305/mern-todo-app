# MERN Todo App

The MERN Todo App is a full-stack web application that allows users to manage their todo list. The app consists of a client-side built with React and a server-side built with Express and MongoDB.

## Features

- **Full CRUD Operations:** Create, Read, Update, and Delete Todos.
- **Data Persistence:** Todos are saved permanently in a **MongoDB** database.
- Add new todos with titles and descriptions
- Edit existing todos
- Delete todos
- Dark mode for comfortable viewing

---

## 💻 Tech Stack

- **Frontend:** React (Vite) with Material-UI
- **Backend:** Express & Node.js
- **Database:** **MongoDB** (used via Mongoose)

---

## 🚀 Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

- **Node.js** and **npm** installed.
- **MongoDB Community Server** installed and running locally on port `27017`.

### Installation

1. Clone the repository:
   ```bash
   git clone [YOUR_REPOSITORY_URL_HERE] 
   cd mern-todo-app
   ```
2. Install dependencies for both the server and client:
   ```bash
	cd server
	npm install
	cd ../client
	npm install
   ```

### Configuration (Crucial Step!)

The server requires a connection string to connect to your local MongoDB.

1.  **Create an Environment File:** In the **`server`** directory, create a new file named exactly **`.env`**.
2.  **Add Connection String:** Paste the following content into the `.env` file:
    ```env
    # .env file content (in the server directory)
    # The database server must be running on port 27017
    MONGO_URI="mongodb://localhost:27017/mern_todo" 
    PORT=5000 
    ```

### Usage

1.  **Start MongoDB Server:** Ensure your local MongoDB Server is running (usually via the Windows Service Manager or the `mongod` command).
    
2.  **Start the Backend Server (API):**
       ```bash
	cd server
	npm start
	   ```
	   The server (API) will run at `http://localhost:5000`.
	   
3.  **Start the Frontend Client:**
	```bash
	cd client
	npm run dev
	```
	
	The frontend will run at `http://localhost:5176` (or another port assigned by Vite).

---

### Contributing

Contributions are welcome! If you'd like to contribute to the project, follow these steps:

1.  Fork the repository.
2.  Create a new branch for your feature/bug fix: `git checkout -b feature-name`.
3.  Make your changes and commit them: `git commit -m "Add new feature"`.
4.  Push your changes to your fork: `git push origin feature-name`.
5.  Create a pull request to the `main` branch of the original repository.

### Issues

If you encounter any issues or have suggestions, please [open an issue](https://github.com/codescalper/mern-todo/issues) on the repository.
