# Personal Movie Library

A React + TypeScript web app for tracking your movie watchlist. Built with Vite and powered by a local json-server REST API. Features include adding, deleting, and toggling watched status for movies, along with search, filtering, movie stats, and automatic poster fetching via the OMDB API.

## How to run

Install dependencies:

```bash
npm install
```

Start the React app (Terminal 1):

```bash
npm run dev
```

Start the local API server (Terminal 2):

```bash
npm run dev:server
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

- View all movies fetched from a local json-server database
- Add a new movie using a form
- Delete a movie
- Mark a movie as watched / not watched
- Filter movies by: All, Watched, Unwatched
- Search movies by title
- Movie stats: total, watched, unwatched count
- Automatic poster thumbnails fetched from the OMDB API

## Tech Stack

- React 19
- TypeScript
- Vite
- json-server
- OMDB API
