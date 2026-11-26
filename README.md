# JobTrack – Job Application Tracker (AWT Mini Project)

A full-stack job application tracker. **This version intentionally has no login or sign-up screen** so the application opens directly on its dashboard. Applications are stored in the configured MongoDB database and are shared by anyone using this demo deployment.

## Tech stack
- Frontend: React + Vite + CSS
- Backend: Node.js + Express
- Database: MongoDB Atlas (or local MongoDB)

## Requirements
- Node.js 18+
- MongoDB Atlas account or local MongoDB

## 1. Run the backend
Open PowerShell in the `backend` folder:
```powershell
Copy-Item .env.example .env
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.

## 2. Run the frontend
Open a second PowerShell window in the `frontend` folder:
```powershell
Copy-Item .env.example .env
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## 3. Configure MongoDB
For local MongoDB, the example URI works if MongoDB is installed and running. For MongoDB Atlas, create a free cluster and database user, allow your development IP, then replace `MONGODB_URI` in `backend/.env` with your Atlas connection string.

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/jobs` | List all applications |
| POST | `/api/jobs` | Create an application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

## Deployment
### Backend (Render)
1. Push this project to GitHub.
2. Create a Render Web Service; set root directory to `backend`.
3. Build command: `npm install`; start command: `npm start`.
4. Set `MONGODB_URI`, `CLIENT_ORIGIN` (your Vercel URL), and `NODE_ENV=production`.
5. Deploy and test `/api/health`.

### Frontend (Vercel)
1. Import the GitHub repository into Vercel.
2. Set root directory to `frontend`.
3. Set `VITE_API_URL` to `https://your-backend.onrender.com/api`.
4. Deploy.

## Practical screenshots
Capture the dashboard, add-application form, populated applications list, search/filter results, and edited status after running the app.

## Important note
This no-auth version is suitable for a classroom demonstration. It does not isolate records by user; anyone who can access the deployed app/API can view, add, edit or delete the shared demo records. Do not use it for private or sensitive data.
