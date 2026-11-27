# Swift Chat – Kubernetes Deployment Guide

This folder contains Kubernetes configuration files for deploying the Swift Chat application locally using Kind (Kubernetes in Docker).

## Prerequisites

Install the following tools:

- Docker Desktop
- Kind
- Kubernetes kubectl

Verify installations:

```bash
docker --version
kind version
kubectl version --client
```

## Project Components

The Kubernetes configuration deploys:

- **Frontend:** React application served through Nginx
- **Backend:** Node.js and Express application
- **Database:** MongoDB
- **Networking:** Kubernetes Services
- **Storage:** PersistentVolumeClaim
- **Configuration:** ConfigMap and Kubernetes Secrets

## Deployment Steps

### 1. Create the Kind Cluster

Run from the project root directory:

```bash
kind create cluster --config k8s/kind-config.yaml
kubectl cluster-info
```

### 2. Create the Namespace

```bash
kubectl apply -f k8s/namespace.yaml
```

### 3. Configure Secrets

Create your own `backend-secrets.yaml` locally using the structure in `backend-secrets.example.yaml`.

Replace all placeholder values with your actual credentials. Do not upload the real Secret file to GitHub.

Apply the Secret:

```bash
kubectl apply -f k8s/backend-secrets.yaml
```

### 4. Create Storage and Configuration

```bash
kubectl apply -f k8s/mongo-pvc.yaml
kubectl apply -f k8s/frontend-configmap.yaml
```

### 5. Deploy MongoDB

```bash
kubectl apply -f k8s/mongodb-deployment.yaml
kubectl apply -f k8s/mongodb-service.yaml
```

### 6. Deploy Backend

```bash
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
```

### 7. Deploy Frontend

```bash
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml
```

## Verify Deployment

Check the Kubernetes resources:

```bash
kubectl get all -n chat-app
```

Check application logs:

```bash
kubectl logs -l app=frontend -n chat-app
kubectl logs -l app=backend -n chat-app
kubectl logs -l app=mongodb -n chat-app
```

## Access the Application

If the deployment and port mappings are configured correctly, access the frontend at:

`http://localhost:8080`

## Cleanup

Remove the Kubernetes resources and cluster:

```bash
kubectl delete namespace chat-app
kind delete cluster --name chat-app-cluster
```

## Note

These files provide the Kubernetes deployment configuration. Successful deployment depends on correctly configured secrets, available container images, and the local Kubernetes environment. The deployment instructions have not been independently verified.
