# Authentication Setup Instructions

You have successfully added authentication to PolicyOS! Here is how to get everything running and connected to Neon.

## 1. Database Setup (Neon)

If you haven't already set up your Neon database, follow these steps:

1.  **Create a Neon Account**: Go to [neon.tech](https://neon.tech) and create a project.
2.  **Get Connection String**: Copy the connection string (e.g., `postgresql://user:pass@host/dbname`).
3.  **Configure Backend**:
    *   Open `backend/.env` (create it from `.env.example` if needed).
    *   Set `DATABASE_URL` to your Neon connection string.

## 2. Initialize Database

Run the following commands to create the user tables in your Neon database:

```bash
cd backend
# Install dependencies if you haven't
pip install -r requirements.txt

# Run migrations
alembic upgrade head
```

## 3. Start the Backend

Start the FastAPI server:

```bash
cd backend
uvicorn app.main:app --reload --port 8000
```

## 4. Start the Frontend

Start the Next.js app:

```bash
# In the root directory
npm run dev
# or
pnpm dev
```

## 5. Test Authentication

1.  Go to `http://localhost:3000`.
2.  Click "Start for Free" or "Login".
3.  Sign up for a new account.
4.  You should be redirected to the login page.
5.  Log in with your new credentials.
6.  You should see your username in the navigation bar!

## Troubleshooting

*   **CORS Issues**: If you see CORS errors, ensure `backend/app/main.py` allows `http://localhost:3000` (it is configured by default).
*   **Database Errors**: Ensure your `DATABASE_URL` is correct and you have run `alembic upgrade head`.
