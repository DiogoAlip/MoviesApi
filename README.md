# 🎬 Movies API

A RESTful API for managing a movie catalog, built with **Express 5** and **MySQL 8**.

## Tech Stack

| Layer            | Technology     |
| ---------------- | -------------- |
| Runtime          | Node.js (ESM)  |
| Framework        | Express 5      |
| Database         | MySQL 8.0      |
| Validation       | Zod 4          |
| Containerization | Docker Compose |

## Project Structure

```
MoviesApi/
├── app.js                  # Express app factory
├── server.js               # Entry point – boots the app with the MySQL model
├── config/
│   └── db.js               # MySQL connection (mysql2/promise)
├── controllers/
│   └── movies.controller.js # Request handlers (CRUD)
├── database/
│   ├── database.sql        # Schema + seed data (15 movies, 10 genres)
│   └── seed.js             # Seed endpoint logic
├── middleware/
│   └── middleware.js        # CORS headers
├── models/
│   └── movies.model.js     # Data-access layer (raw SQL queries)
├── routes/
│   └── movie.routes.js     # Route definitions
├── schemas/
│   └── movie.schema.js     # Zod validation schemas
├── utils/
│   └── isObjectEmpty.utils.js
├── views/
│   └── index.html
├── docker-compose.yaml
└── package.json
```

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **Docker** & **Docker Compose** (for the database)
- **pnpm** (or npm/yarn)

#### Optional

- Posting from darrenburns

```bash
https://github.com/darrenburns/posting
```

### 1. Clone & install

```bash
git clone https://github.com/DiogoAlip/MoviesApi.git
cd MoviesApi
pnpm install
```

### 2. Environment variables

Create a `.env` file in the project root:

```
cp .env .env.example
```

### 3. Start the database

```bash
docker compose up -d
```

### 4. Create tables & seed data

Run the SQL in `database/database.sql` against your MySQL instance, or hit the seed endpoint after the server starts:

```
GET /seed
```

### 5. Run the server

```bash
pnpm dev
```

## API Endpoints

- /movies
- /genres
- /watchlist
- /reviews
- /auth
- /personal
- /seed

To check all the endpoints use the documentation inside the file .posting/ to check the parameters, body or query and what the calls brings.

## Database Schema

```mermaid
erDiagram
    movies {
        INT id PK
        VARCHAR title
        INT year
        INT duration
        TEXT poster
        DECIMAL rate
        TEXT synopsis
    }
    genres {
        INT id PK
        VARCHAR name UK
        TEXT description
    }
    movie_genres {
        INT movie_id FK
        INT genre_id FK
    }
    persons {
        INT id PK
        VARCHAR name
        VARCHAR country
        DATE birthdate
        DATE deathdate
        TEXT biography
        TEXT photo
    }
    movie_persons {
        INT movie_id FK
        INT person_id FK
        VARCHAR role
    }
    users {
        BINARY id PK
        VARCHAR username UK
        VARCHAR email UK
        VARCHAR password
    }
    watchlists {
        BINARY id PK
        BINARY user_id FK
        INT movie_id FK
        TIMESTAMP created_at
    }
    reviews {
        BINARY id PK
        INT movie_id FK
        BINARY user_id FK
        TEXT review
        DECIMAL rating
        TIMESTAMP created_at
    }

    movies ||--o{ movie_genres : "has"
    genres ||--o{ movie_genres : "has"
    movies ||--o{ movie_persons : "has"
    persons ||--o{ movie_persons : "has"
    movies ||--o{ reviews : "has"
    users ||--o{ reviews : "writes"
    users ||--o{ watchlists : "owns"
    movies ||--o{ watchlists : "listed in"
```

## Architecture

The app uses a **dependency-injection** pattern — the model class is passed into the app factory, making it straightforward to swap the data source (e.g., swap MySQL for an in-memory store for testing).

```
server.js  ──▶  createApp({ moviesModel })
                    │
                    ├── middleware (CORS)
                    ├── /movies  ──▶  MoviesController  ──▶  MoviesModel  ──▶  MySQL
                    └── /seed
```

## License

ISC
