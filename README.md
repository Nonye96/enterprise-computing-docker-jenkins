# Enterprise Computing Project – React App with Docker & Jenkins

This project was developed as part of a team-based Enterprise Computing course project.

---

## My Role
Full-Stack Developer (DevOps Focus)

---

## My Contributions
- Built and tested Docker image for the React application  
- Implemented multi-stage Dockerfile for optimized production build  
- Ran and verified the application inside a Docker container  
- Contributed to Jenkins CI/CD pipeline setup and documentation  
- Tested automated build and deployment workflow  
- Collaborated with team members using Git and GitHub  

---

## Project Overview
This repository contains a React-based application for the Enterprise Computing Project.  
The main application lives in the `enterprise_project/` directory and was scaffolded using Create React App.

---

## Repository Structure

```
Enterprise_Computing_Project/
├── README.md
├── LICENSE
├── enterprise_project/
│   ├── package.json
│   ├── package-lock.json
│   ├── public/
│   └── src/
├── Dockerfile
├── .dockerignore
├── .gitignore
```

---

## Tech Stack

- React  
- Node.js  
- Docker  
- Jenkins  
- Git & GitHub  

---

## Getting Started

### Installation

```bash
cd enterprise_project
npm install

Run the Application
npm start
The application will run at:
http://localhost:3000

Docker Usage
Build Docker Image
docker build -t react-app .

Run Container
docker run -d -p 3000:3000 react-app

I/CD Pipeline (Jenkins)

The Jenkins pipeline automates the following steps:

Checkout code from GitHub
Install dependencies
Build the React application
Run tests
Build Docker image
Deploy and run container

Outcome
Successfully containerized a React application using Docker
Automated build and deployment using Jenkins CI/CD
Improved consistency and reliability of application deployment

Note
This project was completed as part of a team.
This repository is a personal fork showcasing my individual contributions.
