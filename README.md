# ISHARA — Events & Experiences

A luxury event planning website designed to showcase elegant celebrations, curated experiences, and personalized event services.

## About the Project

ISHARA is a fictional luxury event management brand created as a full-stack web development portfolio project. It features an elegant visual identity inspired by Royal Gold and Platinum Silver.

The website allows visitors to explore event services, browse a visual gallery, learn about the brand, and submit event enquiries.

## Features

- Multi-page responsive website
- Home and brand story pages
- Event services showcase
- Image gallery
- Contact and event enquiry form
- Backend API for enquiry submissions
- MySQL database integration
- Form validation and error handling
- Responsive desktop and mobile layouts

## Website Pages

| Page | Description |
|---|---|
| Home | Introduction to ISHARA |
| Our Story | Brand identity and vision |
| Services | Event planning services |
| Gallery | Event inspiration and visuals |
| Contact | Submit event enquiries |

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- CSS

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- Spring Security

**Database**
- MySQL

**Development Tools**
- Visual Studio Code
- Maven
- Git and GitHub

## Project Structure

```text
ishara-events/
├── src/                  # React frontend
├── public/               # Public assets
├── ishara-backend/       # Spring Boot backend
├── package.json
├── vite.config.ts
└── README.md
```

## Run Locally

### Frontend

```bash
npm install
npm run dev
```

### Backend

Configure the MySQL database and set these environment variables:

```text
DB_URL=jdbc:mysql://localhost:3306/ishara_db
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
```

Then, from the `ishara-backend` directory, run:

```bash
.\mvnw.cmd spring-boot:run
```

The frontend runs on the Vite development server, and the backend runs on port 8080 by default.

## Project Purpose

This project demonstrates full-stack development skills, including responsive UI development, REST API integration, backend validation, database connectivity, and form handling.

## Project Status

Core website and enquiry submission functionality implemented. Further enhancements and deployment are planned.

---

**ISHARA — Creating Experiences Worth Remembering.**
