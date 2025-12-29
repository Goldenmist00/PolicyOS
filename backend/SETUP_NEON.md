# Neon Database Setup Guide

## Step 1: Create Neon Database

1. Go to https://neon.tech
2. Sign up for free account
3. Click "Create Project"
4. Choose a name (e.g., "insurance-platform")
5. Select region closest to you
6. Click "Create Project"

## Step 2: Get Connection String

1. In your Neon dashboard, click on your project
2. Go to "Connection Details"
3. Copy the connection string (looks like this):
   ```
   postgresql://username:password@ep-xxx-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```

## Step 3: Update Backend Configuration

1. Open `backend/.env`
2. Replace the `DATABASE_URL` with your Neon connection string:
   ```env
   DATABASE_URL=postgresql://your-username:your-password@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
   ```

## Step 4: Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

## Step 5: Setup Database

```bash
# Enable pgvector extension
python setup_neon.py

# Run migrations to create tables
alembic upgrade head

# Migrate your master schema data
python scripts/migrate_master_schema.py

# Seed standard fields for Pet Insurance
python scripts/seed_pet_insurance.py
```

## Step 6: Start Backend Server

```bash
uvicorn app.main:app --reload --port 8000
```

Visit http://localhost:8000/docs to see the API documentation!

## Verify Setup

Test the API:
```bash
# Get all providers
curl http://localhost:8000/api/v1/providers

# Get standard fields
curl http://localhost:8000/api/v1/standard-fields
```

## Troubleshooting

### Error: "relation does not exist"
- Run migrations: `alembic upgrade head`

### Error: "pgvector extension not found"
- Run: `python setup_neon.py`

### Error: "connection refused"
- Check your DATABASE_URL in `.env`
- Verify Neon project is active

## Next Steps

1. ✅ Database setup complete
2. 🔄 Add RAG endpoints to FastAPI
3. 🔄 Connect Next.js frontend to backend
4. 🔄 Build form ingestion pipeline

## Neon Benefits

- ✅ No Docker required
- ✅ Serverless (auto-scales)
- ✅ pgvector support built-in
- ✅ Free tier: 0.5 GB storage, 100 hours compute
- ✅ Automatic backups
- ✅ Branch databases for testing
