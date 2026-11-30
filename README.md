# M00957658 — After School Lessons Express API

Express and MongoDB Atlas native-driver backend for CST3144.

## Run locally

Create a private `.env` file from `.env.example` using your actual Atlas connection string. Never commit the real `.env`.

```bash
npm ci
node --env-file=.env server.js
```

## REST API

- `GET /lessons` — all lessons
- `GET /lessons?q=ash` — backend lesson search
- `PUT /lessons/:id` — set lesson fields, e.g. `{ "space": 4 }`
- `POST /orders` — save checkout order to `order` collection
- `GET /teachers` — teachers from the database
- `GET /teachers/:id/lessons` — lessons taught by a teacher
- `GET /enrolment/:lessonid` — number of spaces purchased from saved orders
- `GET /images/:filename` — static images, explicit 404 on missing images

Example order body: `{ "name": "Test Student", "phone": "07123456789", "items": [{ "lessonId": 1, "quantity": 1 }] }`.

## Render hosting

Use a service name containing `M00957658`, `npm ci` as the build command, `npm start` as the start command, and add `MONGODB_URI` in Render Environment. MongoDB Atlas network access must permit Render's connection.

Run `node --env-file=.env export-collections.js` to create actual `lesson`, `order`, and `teacher` JSON exports outside the public repository.
