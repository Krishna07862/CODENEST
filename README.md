CodeNest Academy

Learn. Code. Build. A beginner-friendly website for learning HTML, CSS and JavaScript.

Features
HTML, CSS and JavaScript lessons that unlock step by step
A short quiz for each topic, plus a practice quiz
Code playground with live preview
Beginner projects: portfolio, calculator and to-do list
Points, daily streak and progress tracking
Sign up with email and password, or with Google (needs a Google Client ID)
Progress is saved to your account
Built with
Frontend: HTML, CSS, JavaScript
Backend: Node.js, Fastify
Database: PostgreSQL
Project structure
CodeNest/
├── backend/
│   ├── server.js       # starts the server
│   ├── schema.sql      # database tables
│   ├── .env.example    # settings template
│   └── src/            # routes, login, database
├── public/             # website files
└── README.md
Getting started

You need Node.js 20 or newer and PostgreSQL.

Create a database named codenest.
Copy backend/.env.example to backend/.env and add your database password.
Install and start:
bash
cd backend
npm install
npm start
Open http://localhost:3000

The tables are created automatically.

Google login (optional)
In Google Cloud Console, create an OAuth client of type Web application.
Add http://localhost and http://localhost:3000 to Authorized JavaScript origins.
Put the Client ID in backend/.env as GOOGLE_CLIENT_ID and restart the server.
Deploying
Setting	Value
Build command	cd backend && npm install
Start command	node backend/server.js

Set the variables from .env.example on your host, plus NODE_ENV=production and HOST=0.0.0.0. Behind a hosting proxy, also set TRUST_PROXY=true. On a small server, set WEB_CONCURRENCY=1. If your database requires SSL, set PGSSLMODE=require.

Security
Passwords are hashed with scrypt
Login cookies are HTTP-only
Repeated login attempts are limited
Never upload your .env file
Known limits
No "forgot password" or email verification yet
Quiz scores are calculated in the browser, so they can be faked
