# PlaceTrack — Internship & Placement Application Tracker

A full-stack MERN web application built to organize, filter, and track internship and placement applications across every hiring stage (`Applied`, `OA`, `Interview`, `Offer`, `Rejected`).

## Features
- **Live Pipeline Metrics:** Real-time summary cards tracking Total Applications, In-Progress pipeline, Interviews, and Offers—computed across the full dataset even while filtering.
- **Full CRUD Management:** Create new applications with company, role, hiring stage, stipend/CTC, and notes; update hiring stages inline via status badges; delete outdated entries.
- **Server-Side Search & Stage Filtering:** Debounced, regex-safe search across company names and roles combined with stage filter pills and `AbortController` request cancellation.
- **Input Validation & API Hardening:** Mongoose schema validation (`enum`, `maxlength`, `required`), MongoDB `ObjectId` format checks, `PATCH` field whitelisting, and regex character escaping.

## Tech Stack
- **Frontend:** React 19, Vite, Axios, Custom Responsive CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas & Mongoose ODM

## Screenshots

### Dashboard Overview
![PlaceTrack Dashboard](./screenshots/dashboard.png)

### Stage Filtering
![Stage Filter](./screenshots/filter-stage.png)

### Real-Time Search
![Search Filter](./screenshots/search.png)

## Project Structure
```text
placetrack/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationCard.jsx
│   │   │   ├── ApplicationForm.jsx
│   │   │   └── StatsBar.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── server/                  # Express + Mongoose REST API
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applications.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
├── screenshots/
└── README.md