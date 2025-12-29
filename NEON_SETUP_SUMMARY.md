# 🚀 Neon Database Setup - Quick Guide

## What We've Prepared

✅ **Backend Structure** - Complete FastAPI setup with models and endpoints
✅ **Migration Scripts** - Automated data loading from your master schema
✅ **Setup Scripts** - One-command setup for Windows
✅ **Documentation** - Step-by-step guides

## 🎯 What You Need To Do Now

### 1. Create Neon Account (5 minutes)

1. Go to https://neon.tech
2. Sign up (free tier is perfect for development)
3. Create a new project called "insurance-platform"
4. Copy your connection string

### 2. Update Configuration (1 minute)

Open `backend/.env` and replace this line:
```env
DATABASE_URL=postgresql://username:password@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
```

With your actual Neon connection string.

### 3. Run Setup (Automated)

**Option A: Windows Batch Script (Easiest)**
```bash
cd backend
setup.bat
```

**Option B: Manual Steps**
```bash
cd backend

# Check if everything is ready
python quick_start.py

# Enable pgvector extension
python setup_neon.py

# Create database tables
alembic upgrade head

# Load your master schema data (398 forms, 32 insurers)
python scripts/migrate_master_schema.py

# Seed standard fields for Pet Insurance
python scripts/seed_pet_insurance.py
```

### 4. Start Backend Server

```bash
uvicorn app.main:app --reload --port 8000
```

Visit http://localhost:8000/docs to see your API!

## 📊 What Gets Loaded

From your `master_schema_consolidated.json`:
- **32 Insurance Providers** across 6 regions
- **398 Forms** with complete field data
- **313 Standardized Fields** 
- **Regional Data** from AF, APAC, CA, EU, NA, SA

## 🔗 After Setup

Once the backend is running, you can:

1. **Test APIs**: http://localhost:8000/docs
2. **Get Providers**: `GET /api/v1/providers`
3. **Get Fields**: `GET /api/v1/standard-fields`
4. **Connect Frontend**: Update Next.js to call these endpoints

## 📁 Files Created

```
backend/
├── setup_neon.py              # Enables pgvector on Neon
├── quick_start.py             # Checks your setup
├── setup.bat                  # Windows one-click setup
├── SETUP_NEON.md             # Detailed guide
└── scripts/
    ├── migrate_master_schema.py  # Loads your 398 forms
    └── seed_pet_insurance.py     # Seeds standard fields
```

## ⚡ Quick Commands Reference

```bash
# Check setup
python quick_start.py

# Setup database
python setup_neon.py

# Run migrations
alembic upgrade head

# Load data
python scripts/migrate_master_schema.py

# Start server
uvicorn app.main:app --reload --port 8000

# Test API
curl http://localhost:8000/api/v1/providers
```

## 🎯 Next Phase After This

Once backend is running:
1. ✅ Add RAG endpoints for AI-powered field mapping
2. ✅ Connect Next.js frontend to backend APIs
3. ✅ Build form ingestion pipeline
4. ✅ Create mapping UI with Accept/Reject functionality

## 💡 Why Neon?

- ✅ No Docker installation needed
- ✅ Serverless PostgreSQL (auto-scales)
- ✅ pgvector support built-in
- ✅ Free tier: 0.5 GB storage, 100 hours compute/month
- ✅ Automatic backups
- ✅ Branch databases for testing
- ✅ Fast setup (5 minutes)

## 🆘 Need Help?

If you encounter issues:
1. Check `backend/SETUP_NEON.md` for detailed troubleshooting
2. Verify your DATABASE_URL is correct in `.env`
3. Make sure you ran `pip install -r requirements.txt`

---

**Ready to proceed?** Just create your Neon account and run `setup.bat`! 🚀
