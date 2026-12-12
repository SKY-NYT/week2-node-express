# Week 2 – Node.js & Express API

A simple Express API for the BeTechified Backend Engineering Week 2 assignment.

## Routes

| Method | Route       | Description                                           |
| ------ | ----------- | ----------------------------------------------------- |
| GET    | `/`         | Returns `My Week 2 API!`                              |
| POST   | `/user`     | Accepts `{ "name", "email" }`, returns `Hello, <name>!` (400 if a field is missing) |
| GET    | `/user/:id` | Returns `User <id> profile`                           |

## Features

- `express.json()` middleware for parsing JSON request bodies
- Error handling with `400 Bad Request` for missing fields or invalid JSON
- `PORT` stored in a `.env` file (loaded with `dotenv`), and `.env` is gitignored
- Bonus: custom middleware that logs every request (method, URL, status, response time)

## Run locally

```bash
npm install
cp .env.example .env
npm start
```

Then test with Thunder Client / Postman:

```
GET  http://localhost:3000/
POST http://localhost:3000/user      body: { "name": "Kofi", "email": "kofi@example.com" }
GET  http://localhost:3000/user/42
```
