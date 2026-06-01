# Kubernetes 3-Tier Application

A full-stack application deployed on Kubernetes demonstrating container orchestration across three tiers: Frontend (Nginx), Backend (Node.js), and Database (MongoDB).

## Architecture
- **Frontend**: Nginx serving web content (exposed via NodePort on port 30001)
- **Backend**: Node.js REST API connected to MongoDB (ClusterIP on port 3000)
- **Database**: MongoDB for data persistence (ClusterIP on port 27017)

---

## Prerequisites
Make sure you have the following installed before proceeding:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) - Make sure it is running before you start
- [Minikube](https://minikube.sigs.k8s.io/docs/start/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [VS Code](https://code.visualstudio.com/)

---

## Step-by-Step Setup

### Step 1 - Clone the Repository
Open VS Code, press Ctrl+ (backtick key below Escape) to open the terminal, then run:

    git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

Then navigate into the project folder:

    cd YOUR_REPO_NAME

### Step 2 - Start Minikube
In your VS Code terminal, run:

    minikube start --driver=docker

This will take 2-4 minutes. When it finishes, confirm your cluster is ready by running:

    kubectl get nodes

You should see this output:
    NAME       STATUS   ROLES           AGE   VERSION
    minikube   Ready    control-plane   1m    v1.35.1

If STATUS shows Ready, you are good to go.

### Step 3 - Point Docker to Minikube
This is a very important step. It makes sure the Docker image you build is available inside Minikube. Run this in your VS Code terminal:

    & minikube -p minikube docker-env --shell powershell | Invoke-Expression

You will not see any output but that is fine. Just move to the next step.

### Step 4 - Build the Backend Docker Image
First navigate into the backend folder:

    cd backend

Then build the Docker image:

    docker build -t backend:1.0 .

This will take 1-2 minutes as it downloads the Node.js base image. When it finishes you will see:
    Successfully built ...
    Successfully tagged backend:1.0

Then go back to the root project folder:

    cd ..

### Step 5 - Deploy MongoDB to Kubernetes
First deploy the MongoDB database:

    kubectl apply -f mongo-deployment.yaml

Then create the MongoDB service so other pods can connect to it:

    kubectl apply -f mongo-service.yaml

Check that MongoDB is running:

    kubectl get pods

Wait until you see STATUS: Running before moving to the next step.

### Step 6 - Deploy the Backend to Kubernetes
Deploy the Node.js backend:

    kubectl apply -f backend-deployment.yaml

Then create the backend service:

    kubectl apply -f backend-service.yaml

Check that the backend pod is running:

    kubectl get pods

You should now see two pods both with STATUS: Running.

### Step 7 - Deploy the Frontend to Kubernetes
Deploy the Nginx frontend:

    kubectl apply -f frontend-deployment.yaml

Then create the frontend service. This one uses NodePort so you can access it from your browser:

    kubectl apply -f frontend-service.yaml

### Step 8 - Verify Everything is Running
Run this command to see all pods and services at once:

    kubectl get pods,services

You should see all 3 pods with STATUS: Running and 4 services listed like this:
    NAME                                      READY   STATUS    RESTARTS   AGE
    pod/backend-deployment-xxx                1/1     Running   0          5m
    pod/frontend-deployment-xxx               1/1     Running   0          2m
    pod/mongo-deployment-xxx                  1/1     Running   0          10m

    NAME                       TYPE        CLUSTER-IP      PORT(S)
    service/backend-service    ClusterIP   10.x.x.x        3000/TCP
    service/frontend-service   NodePort    10.x.x.x        80:30001/TCP
    service/mongo-service      ClusterIP   10.x.x.x        27017/TCP

### Step 9 - Open the App in Your Browser
Run this command:

    minikube service frontend-service

This will automatically open your browser and you will see the Nginx welcome page. That means your app is live inside Kubernetes!

---

## Troubleshooting

**Pod is stuck in ContainerCreating**
Wait 1-2 minutes and run kubectl get pods again. It is usually just downloading the image.

**minikube start fails**
Make sure Docker Desktop is open and running before you run minikube start.

**Backend image not found error**
You skipped Step 3. Go back and run the minikube docker-env command, then rebuild the image in Step 4.

**kubectl get nodes shows error**
Minikube is not running. Run minikube start --driver=docker first.

---

## What I Learned
- Writing Kubernetes Deployment and Service YAML manifests
- Deploying a multi-tier application on a local Kubernetes cluster
- Connecting microservices together using Kubernetes ClusterIP services
- Exposing an application externally using NodePort
- Building and managing Docker images inside Minikube
- Structuring a real-world 3-tier application architecture
