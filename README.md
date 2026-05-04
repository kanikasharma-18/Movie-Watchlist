# Movie Watchlist App

Live Demo: https://gentle-cassata-9f5f86.netlify.app

A simple React movie watchlist app built during a workshop. Users can add movies, search the list, and reset the saved watchlist. The app also persists movies in `localStorage` so the list stays available after reload.

## Features

- Add new movies to your watchlist
- Search movies by title
- Reset the list and clear saved movies
- Persistent storage using browser `localStorage`
- Responsive layout and basic styling

## Project Structure

- `src/App.jsx` - main app logic and state management
- `src/Movieitem.jsx` - movie list item component
- `src/App.css` - app styling
- `src/main.jsx` - React entry point

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the app in your browser at the local URL shown in the terminal.

## Deployment

This project is deployed and available at the link above.

## Notes

- The reset button clears both the displayed movie list and the saved movies in `localStorage`.
- Search is case-insensitive and trims whitespace.
