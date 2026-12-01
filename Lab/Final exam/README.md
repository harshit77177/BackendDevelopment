# Final Examination Task: Containerize an Existing Application

**Course:** Backend Development  
**Student:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Application Description

This project is a containerized **Todo List Web Application** built with **Node.js** and **Express.js**. It supports full CRUD operations (**Create**, **View**, **Update**, **Complete**, and **Delete** tasks) through a clean browser interface and REST API.

Task data is stored in a JSON file (`todos.json`) inside a configurable data directory (`/app/data` inside the container, mapped to `./docker-data` on the host machine) so that all records persist even after the container is stopped, removed, and recreated.

---

## 2. Technologies Used

- **Node.js (v20 Alpine)** — JavaScript runtime
- **Express.js** — Web server and REST API routing
- **HTML5 / CSS3 / Vanilla JavaScript** — Frontend interface
- **JSON File Storage (`fs`)** — Lightweight persistent storage
- **Docker** — Containerization and local volume mapping

---

## 3. Project Structure

```text
Final exam/
├── public/
│   └── index.html          # Frontend UI for Create, View, Update, Delete
├── docker-data/
│   └── todos.json          # Persistent JSON data stored on host
├── screenshots/            # Docker build, run, browser, and persistence screenshots
├── .dockerignore           # Files excluded from Docker build context
├── Dockerfile              # Container build instructions
├── package.json            # Application dependencies and scripts
├── README.md               # Documentation and Docker commands
└── server.js               # Express server listening on 0.0.0.0:3000
```

---

## 4. Local Setup Instructions (Without Docker)

1. Navigate to the project folder:
   ```bash
   cd "Lab/Final exam"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open in browser:
   ```text
   http://localhost:3000
   ```

---

## 5. Docker Image Build Command

Build the Docker image from inside the project directory:

```bash
docker build -t todo-app:v1 .
```

Verify the created image:

```bash
docker images
```

---

## 6. Docker Run Command (With Persistent Storage)

### Linux / macOS / Git Bash:
```bash
docker run -d \
  --name todo-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  todo-app:v1
```

### Windows PowerShell:
```powershell
docker run -d `
  --name todo-app `
  -p 8080:3000 `
  -v "${PWD}/docker-data:/app/data" `
  todo-app:v1
```

---

## 7. Application URL

Once the container is running, open the application in your browser at:

```text
http://localhost:8080
```

---

## 8. Volume Mapping Explanation

- Inside `server.js`, the application uses `DATA_DIR` (set to `/app/data` in the `Dockerfile`) and stores tasks in `/app/data/todos.json`.
- The `-v "${PWD}/docker-data:/app/data"` flag mounts the local `docker-data/` folder on the host machine directly to `/app/data` inside the container.
- Because the data lives on the host's `docker-data/` directory, deleting the container does not delete the saved tasks.

---

## 9. Data Persistence Test Instructions

1. Start the container and open `http://localhost:8080`.
2. Add one or more tasks (for example: `"Submit Docker Final Exam"`).
3. Verify that `docker-data/todos.json` on your host machine now contains the newly added task.
4. Stop and remove the running container:
   ```bash
   docker stop todo-app
   docker rm todo-app
   ```
5. Recreate and start a new container using the same volume mount:
   ```powershell
   docker run -d `
     --name todo-app `
     -p 8080:3000 `
     -v "${PWD}/docker-data:/app/data" `
     todo-app:v1
   ```
6. Refresh `http://localhost:8080` — all previously created tasks will still be visible.

---

## 10. Useful Docker Commands

| Command | Purpose |
| :--- | :--- |
| `docker build -t todo-app:v1 .` | Build the Docker image |
| `docker images` | List built Docker images |
| `docker run -d --name todo-app -p 8080:3000 -v "${PWD}/docker-data:/app/data" todo-app:v1` | Run container in detached mode with port & volume mapping |
| `docker ps` | Check running containers |
| `docker logs todo-app` | View application logs from the container |
| `docker exec -it todo-app sh` | Open a shell inside the running container |
| `docker stop todo-app` | Stop the running container |
| `docker rm todo-app` | Remove the stopped container |

---

## 11. Submission Evidence

### 1. Successful Docker Image Build
![Docker Image Build](./screenshots/1_docker_build.png)

### 2. Running Container (`docker ps` & `docker logs`)
![Running Container](./screenshots/2_docker_ps.png)

### 3. Application Running in the Browser (`http://localhost:8080`)
![Application Running in Browser](./screenshots/3_browser_app.png)

### 4. Data Stored in `docker-data/todos.json`
![Data Stored in docker-data](./screenshots/4_docker_data_json.png)

### 5. Container Stopped and Removed
![Container Stopped and Removed](./screenshots/5_stop_remove_container.png)

### 6. New Container Created with Same Volume
![New Container Created](./screenshots/6_recreate_container_ps.png)

### 7. Data Available After Recreating the Container
![Data Available After Recreating Container](./screenshots/7_data_after_recreate.png)
