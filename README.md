# Meetup Forum

A small local meetup member directory built with React and Express. It includes a searchable, responsive member list backed by a local JSON API.

## Run locally

Install dependencies once:

```bash
npm install
```

In one terminal, start the API:

```bash
npm run server
```

In a second terminal, start the React app:

```bash
npm start
```

Open http://localhost:3000. The development server proxies `/api/members` to the API at http://localhost:3001.

## Data

Edit `backend/data.json` to change the seeded demo directory. Each member needs an `id`, `name`, `occupation`, `interests`, `location`, and `initials`.

## Checks

```bash
npm run build
```

The API health endpoint is available at http://localhost:3001/health.
