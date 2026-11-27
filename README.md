# Swift Chat – Full-Stack Real-Time Chat Application

## Project Overview
Swift Chat is a full-stack real-time chat application designed to enable users to communicate through an interactive messaging platform.

## Technologies Used
- **Frontend:** React.js, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Real-time Communication:** Socket.IO
- **Authentication:** JWT
- **Containerization:** Docker, Docker Compose
- **Orchestration:** Kubernetes
- **Monitoring:** Prometheus and Grafana
- **Automation:** Jenkins and Ansible

## Project Structure
- `frontend/` – Frontend application
- `backend/` – Backend API and application logic
- `k8s/` – Kubernetes configuration files
- `monitoring/` – Prometheus configuration
- `ansible/` – Ansible demo files
- `docker-compose.yml` – Multi-container configuration
- `Jenkinsfile` – CI/CD pipeline configuration

## Setup and Execution
1. Install Node.js and Docker.
2. Configure the required environment variables using the example environment files.
3. Install backend and frontend dependencies.
4. Start the application using Docker Compose:

```bash
docker compose up --build
```

## Note
Configure your environment variables and credentials before running the application. Never commit actual passwords, tokens, or secret keys to GitHub.
