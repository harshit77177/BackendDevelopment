# Docker Build & Docker Compose Hands-on

**Course:** Backend Development (CSFS3008) — Theory Unit 4 L37–L39  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Overview
This module demonstrates building custom Docker images and orchestrating multi-container services:
- `Dockerfile`: Multi-layer build definition customizing an Alpine Nginx web server.
- `index.html`: Custom static web page injected at image build time.
- `compose.yaml`: Declarative service definition mapping port `8080:80`.

---

## 2. Build and Run Commands

### Method A: Build & Run via Docker CLI
```bash
# 1. Build the image
docker build -t custom-nginx-backend:latest .

# 2. Run container
docker run -d -p 8080:80 --name backend_web custom-nginx-backend:latest
```

### Method B: Run via Docker Compose (Recommended)
```bash
# Start service in background
docker compose up -d --build

# View container logs
docker compose logs

# Stop service
docker compose down
```

Open `http://localhost:8080` in your web browser.

## Dockerfile Reference

The Dockerfile starts from a lightweight web-server image and copies the project page into Nginx's public directory.

```dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
EXPOSE 80
```

Source file: `Theory/docker-build/Dockerfile`

<img width="932" height="531" alt="image" src="https://github.com/user-attachments/assets/ea257954-66fc-4a8f-af1f-bd173c8392dc" />

## Expected Output

<img width="653" height="495" alt="image" src="https://github.com/user-attachments/assets/76b55e7f-573a-4d03-a92b-74ce2828cab0" />

Docker builds the custom Nginx image and exposes the static page at `http://localhost:8080`. Docker Compose starts the same service from `compose.yaml`.

## Learning Outcome

The task covers image layers, Dockerfile instructions, port mapping, and running a reproducible service with Docker Compose.
