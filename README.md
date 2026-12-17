# PundIt front-end

React + Bootstrap 5 front end for the PundIt API: predict scores for fixtures between 20 clubs and try to beat The Model. 
It's a standalone app that talks to the deployed backend with axios.

Based on the full stack CRUD pattern from Ngeno(2025), 
*Building Your First Full-Stack CRUD App with FastAPI and React.js*(DEV Community),
split into components and built with Vite instead of Create React App, which is deprecated.

## Run it

```bash
npm install
npm run dev  # http://localhost:5173
```

Set the backend address in `.env`:

```
VITE_API_URL=http://<elastic-ip>:8000
```

Restart `npm run dev` after changing `.env`.

## What's where

| File | Role |
|---|---|
| `index.html` | Bootstrap 5 CSS and fonts from CDNs |
| `src/App.jsx` | State, tabs and the CRUD handlers (`createItem`, `updateItem`, `deleteItem`) |
| `src/api.js` | Every axios call, plus turning API errors (422, 409, 403) into alert text |
| `src/style.css` | Club colours, card styling, tables |
| `src/format.js` | Kick-off times shown in the viewer's local time |
| `src/components/Navbar.jsx`, `Footer.jsx` | Partials shown on every view |
| `src/components/MatchCard.jsx` | Template reused for every fixture: club colours, the Model's pick, fan vote bar |
| `src/components/PredictionForm.jsx` | Score inputs with 0-20 validation; disabled after kick-off |
| `src/components/MyPredictions.jsx` | Table of your predictions with Edit and Delete |
| `src/components/Leaderboard.jsx` | Everyone against The Model |
| `src/components/TeamModal.jsx` | Club details in a Bootstrap modal |

There's no login: you type your name in the navbar and it's remembered in this browser.