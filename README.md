# CampusMind AI
AI-powered academic productivity platform built with React, Express, MongoDB and Anthropic Claude.

## Requirements
- Node.js 20+
- MongoDB Atlas/local MongoDB
- Anthropic API key for AI features

## Setup
1. Extract this folder and open it in VS Code.
2. Backend:
   ```bash
   cd server
   npm install
   cp .env.example .env
   ```
   Set `MONGO_URI`, `JWT_SECRET`, `ANTHROPIC_API_KEY`, and `CLAUDE_MODEL` in `.env`.
3. Frontend:
   ```bash
   cd ../client
   npm install
   cp .env.example .env
   ```
4. Start backend in one terminal: `cd server && npm run dev`
5. Start frontend in another: `cd client && npm run dev`
6. Open http://localhost:5173

## Implemented in this starter
- Register/login with bcrypt and JWT
- Protected API routes and per-user data ownership
- Subject, attendance, assignment and task CRUD
- Dashboard summary and attendance calculations
- Claude-backed study-plan, academic assistant, PDF summary and quiz generation endpoints
- PDF upload and text extraction
- Responsive React dashboard and module pages

## Important
- AI endpoints require a valid Anthropic API key and model identifier available to your account.
- Uploaded PDFs are stored locally under `server/uploads`; use private object storage for production.
- Password reset email delivery, external push/email notifications, production deployment, and full automated test coverage are not configured in this local starter.
- Do not commit `.env`, uploaded private files, or secrets.
