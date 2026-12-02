# M00957658 — After School Lessons Express API

CST3144 Full Stack Development Coursework

## Project Overview

An Express.js REST API developed using Node.js and the native MongoDB driver. The backend manages after-school lessons, teachers, customer orders, lesson availability and enrolment information.

## Live Project Links

**Student ID:** M00957658

**Frontend GitHub Repository:**  
https://github.com/TeNMaC/after-school-VUE

**Live Frontend Website:**  
https://tenmac.github.io/after-school-VUE/

**Backend GitHub Repository:**  
https://github.com/TeNMaC/after-school-express

**Live Backend Lessons API:**  
https://m00957658-after-school-express.onrender.com/lessons

**Live Teachers API:**  
https://m00957658-after-school-express.onrender.com/teachers

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Native MongoDB Node.js Driver
- JavaScript
- REST API
- Render
- Postman

## MongoDB Database

**Database Name:** after_school

### Collections

- `lesson` — stores subjects, locations, prices, available spaces and lesson information.
- `order` — stores customer details and purchased lessons.
- `teacher` — stores teacher information and lesson associations.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API status |
| GET | `/lessons` | Retrieve all lessons |
| GET | `/lessons?q=ash` | Search lessons |
| GET | `/teachers` | Retrieve teachers |
| GET | `/teachers/:id/lessons` | Retrieve lessons taught by a teacher |
| GET | `/enrolment/:lessonid` | Retrieve lesson enrolment |
| POST | `/orders` | Save a customer order |
| PUT | `/lessons/:id` | Update lesson fields and availability |
| GET | `/images/:filename` | Retrieve lesson images |

## Middleware

- Request logging middleware records incoming HTTP requests.
- Static image middleware serves lesson images and handles missing files.
- JSON middleware processes request bodies.
- CORS middleware permits requests from the deployed frontend.

## Running Locally

1. Install Node.js and npm.
2. Clone the backend GitHub repository.
3. Run `npm ci` to install dependencies.
4. Create a private `.env` file using `.env.example`.
5. Add the MongoDB Atlas connection string using the environment variable `MONGODB_URI`.
6. Run `node --env-file=.env server.js`.
7. Access the API at the local port displayed in the terminal.

## Render Deployment

**Hosting Platform:** Render

**Deployed Backend:**  
https://m00957658-after-school-express.onrender.com

**Build Command:** `npm ci`

**Start Command:** `npm start`

**Environment Variable:** `MONGODB_URI`

The backend connects to MongoDB Atlas and verifies database connectivity before starting the Express server.

## Postman API Testing

The API requests are included in the exported Postman collection:

`postman/M00957658_Postman_Collection.json`

Requests include GET, POST and PUT operations for testing lessons, orders, teachers and enrolment.

## MongoDB Exports

The `lesson`, `order` and `teacher` collections are exported as JSON files for coursework submission.

To regenerate the exports locally, run:

`node --env-file=.env export-collections.js`

## Security

- MongoDB credentials are stored in environment variables.
- The private `.env` file must not be committed to GitHub.
- Database access is configured through MongoDB Atlas.
- Production environment variables are managed through Render.

## Coursework Information

**Module:** CST3144 Full Stack Development  
**Student ID:** M00957658  
**Academic Year:** 2026–2027