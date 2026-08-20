# ITUE301 Set A — Hospital Appointment System

**Roll number/batch:** Replace `ROLLNO-BATCH` in the repository name before submission.

## Tech stack
- React + React Router
- Express.js
- MongoDB + Mongoose

## Project structure
```text
itue301-exam-[roll-number]-[batch]/
├── frontend/
│   ├── src/
│   │   ├── components/AppointmentCard.jsx
│   │   ├── pages/HomePage.jsx
│   │   ├── pages/DoctorsPage.jsx
│   │   ├── pages/BookingPage.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── models/Patient.js
│   ├── models/Doctor.js
│   ├── models/Appointment.js
│   ├── scripts/mongoDemo.js
│   ├── server.js
│   └── package.json
├── .env.example
├── .gitignore
├── README.md
└── report/REPORT_TEMPLATE.md
```

## Frontend setup
```bash
cd frontend
npm install
npm run dev
```
Optional frontend environment variable:
```text
VITE_API_URL=http://localhost:5000
```

## Backend setup
```bash
cd backend
npm install
npm start
```
The backend runs on `http://localhost:5000` by default.

## MongoDB setup
1. Create a MongoDB Atlas cluster or run MongoDB locally.
2. Copy `.env.example` to `.env` inside `backend/`.
3. Set `MONGO_URI` to your connection string.
4. Do **not** commit `.env`.
5. Demonstrate the Mongoose operation and validation failure with:
```bash
cd backend
npm run mongo-demo
```

## REST endpoints
- `GET /api/v1/appointments` — all appointments
- `POST /api/v1/appointments` — create appointment
- `GET /api/v1/doctors` — all doctors

## Task mapping
- **Task 1:** React pages/components and reusable `AppointmentCard` props/status classes.
- **Task 2:** React Router navigation and `useState` booking form.
- **Task 3:** Express REST API, global logger, error middleware and HTTP status codes.
- **Task 4:** `DoctorsPage` uses `useEffect`, `data`, `loading`, `error` and fetches the API.
- **Task 5:** Mongoose Patient, Doctor and Appointment schemas, references, enums/defaults and validation demo.

## Before submission
- Rename the repository to `itue301-exam-[your-roll-number]-[batch]`.
- Create and commit `.env.example`, but never commit `.env`.
- Make the GitHub repository public.
- Run and test frontend/backend.
- Test an endpoint in Postman/Thunder Client.
- Run MongoDB demo and capture MongoDB Compass/Atlas evidence.
- Capture the three required screenshots and create `[RollNo]_SetA_Report.pdf`.
- Submit the GitHub URL and final commit SHA before the exam ends.
