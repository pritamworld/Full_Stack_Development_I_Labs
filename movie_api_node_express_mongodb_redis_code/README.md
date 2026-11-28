# Movie API Lab
Node.js + Express + Mongoose + MongoDB + Redis.

## Run
```cp .env.example .env```
```docker compose up -d```
```npm install```
```npm run seed```
```npm run dev```

## API
- GET /health
- GET /api/v1/movies
- GET /api/v1/movies/:id
- POST /api/v1/movies
- PATCH /api/v1/movies/:id
- DELETE /api/v1/movies/:id
- GET /api/v1/movies/n-plus-one-demo

## Query examples
1) /api/v1/movies?page=1&limit=10
2) /api/v1/movies?search=matrix
3) /api/v1/movies?genre=Sci-Fi&minRating=8
4) /api/v1/movies?director=Christopher%20Nolan&sort=-rating

## N+1 Query example
The n-plus-one-demo endpoint intentionally performs one movie query and then one detail query per movie. Compare it with the aggregation $lookup used by **GET /api/v1/movies/:id**.

## Production exercises
Add authentication/authorization, validation, distributed rate limiting, OpenAPI, automated tests, Redis-backed list-cache invalidation, metrics/tracing, and load testing.
