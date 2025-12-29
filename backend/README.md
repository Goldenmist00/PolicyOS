# Universal Insurance Platform - Backend

FastAPI backend for the Universal Insurance Platform.

## Quick Start

### 1. Install Dependencies

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Start Database

```bash
docker-compose up -d
```

### 3. Setup Environment

```bash
cp .env.example .env
```

### 4. Run Migrations

```bash
alembic upgrade head
```

### 5. Start Server

```bash
uvicorn app.main:app --reload --port 8000
```

API docs available at: http://localhost:8000/docs

## Phase 1 - Pet Insurance MVP

Current implementation includes:
- Provider CRUD APIs
- Standard Fields management
- Database schema with pgvector support
- Docker setup for local development

## Next Steps (Phase 2)

- Add form ingestion pipeline
- Implement AI-powered field mapping
- Add Celery for background tasks
- Build mapping UI in Next.js frontend
