# Universal Insurance Platform

> AI-powered insurance data standardization platform built to unify 500+ providers globally

[![Phase](https://img.shields.io/badge/Phase-1%20Complete-green.svg)](https://github.com/yourusername/universal-insurance-platform)
[![Tech Stack](https://img.shields.io/badge/Stack-Next.js%20%7C%20FastAPI%20%7C%20PostgreSQL-blue.svg)](#tech-stack)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🎯 Mission

Transform the chaotic insurance data landscape by creating a universal standard that connects providers, standardizes formats, and enables AI-powered insights.

## ✨ What's Built (Phase 1)

### 🏗️ Backend Infrastructure
- **FastAPI** REST API with JWT authentication
- **PostgreSQL** with pgvector for AI embeddings
- **32 Insurance Providers** integrated across 6 regions
- **398 Forms** standardized and migrated
- **1,288 Fields** mapped and categorized

### 🎨 Frontend Experience
- **3D Holographic Hero** with Three.js
- **Responsive Dashboard** built with Next.js 14
- **Real-time Data Visualization** 
- **Smart Navigation** with scroll-based themes

### 🤖 AI Pipeline
- **RAG System** with FAISS vector store
- **Sentence Transformers** for field embeddings
- **Gemini LLM** integration for intelligent mapping
- **Field Suggestion Engine** with confidence scoring

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- Neon PostgreSQL account

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/universal-insurance-platform.git
cd universal-insurance-platform

# Frontend
pnpm install

# Backend
cd backend
pip install -r requirements.txt
```

### 2. Setup Database
```bash
# Create Neon account at neon.tech
# Copy connection string to backend/.env

cd backend
python setup_neon.py
python -c "from alembic.config import Config; from alembic import command; cfg = Config('alembic.ini'); command.upgrade(cfg, 'head')"
python scripts/migrate_master_schema.py
python scripts/create_admin.py
```

### 3. Start Development
```bash
# Frontend (Terminal 1)
pnpm dev

# Backend (Terminal 2)
cd backend
uvicorn app.main:app --reload --port 8000
```

Visit:
- **Frontend**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs

## 🏛️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Next.js 14    │    │   FastAPI        │    │  Neon Postgres  │
│   + Three.js     │◄──►│   + SQLAlchemy   │◄──►│  + pgvector     │
│   + Tailwind     │    │   + JWT Auth     │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │
                       ┌──────────────────┐
                       │   AI Pipeline    │
                       │   FAISS + Gemini │
                       │   Embeddings     │
                       └──────────────────┘
```

## 📊 Data Coverage

| Region | Providers | Forms | Fields |
|--------|-----------|-------|--------|
| North America | 5 | 52 | 312 |
| Europe | 6 | 68 | 289 |
| APAC | 8 | 30 | 156 |
| Canada | 2 | 166 | 234 |
| Africa | 7 | 41 | 147 |
| South America | 4 | 41 | 150 |
| **Total** | **32** | **398** | **1,288** |

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **Three.js** - 3D graphics and animations
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library
- **Framer Motion** - Smooth animations

### Backend
- **FastAPI** - Modern Python API framework
- **SQLAlchemy 2.0** - Database ORM
- **Alembic** - Database migrations
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing

### Database & AI
- **Neon PostgreSQL** - Serverless database
- **pgvector** - Vector similarity search
- **FAISS** - Vector indexing
- **Sentence Transformers** - Text embeddings
- **Gemini AI** - Large language model

### DevOps
- **Docker** - Containerization
- **GitHub Actions** - CI/CD (coming soon)
- **Vercel** - Frontend deployment
- **Railway** - Backend deployment

## 📁 Project Structure

```
universal-insurance-platform/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── hero-3d.tsx        # 3D holographic hero
│   ├── navigation.tsx     # Smart navigation
│   └── dashboard/         # Dashboard components
├── backend/
│   ├── app/
│   │   ├── api/           # FastAPI routes
│   │   ├── models/        # Database models
│   │   ├── schemas/       # Pydantic schemas
│   │   └── core/          # Config & security
│   ├── data/              # Master schema & datasets
│   ├── scripts/           # Setup & migration scripts
│   └── services/          # AI & RAG pipeline
└── docs/                  # Documentation
```

## 🗺️ Roadmap

### ✅ Phase 1: MVP Foundation (Complete)
- [x] FastAPI backend with authentication
- [x] PostgreSQL database with pgvector
- [x] 32 providers integrated
- [x] 3D landing page
- [x] Basic CRUD operations

### 🔄 Phase 2: AI-Powered Mapping (In Progress)
- [ ] Real-time field mapping suggestions
- [ ] Confidence scoring system
- [ ] Accept/reject mapping interface
- [ ] Background processing with Celery

### 📋 Phase 3: Multi-Vertical Expansion
- [ ] Auto, Health, Home, Life insurance
- [ ] Extended universal schema
- [ ] Provider analytics dashboard
- [ ] Advanced filtering & search

### 🚀 Phase 4: Platform Maturity
- [ ] API keys & rate limiting
- [ ] Usage analytics & monitoring
- [ ] Billing system
- [ ] Enterprise features

## 🤝 Contributing

This is a learning-in-public project! Contributions are welcome.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Insurance Industry** - For the complex data challenges that inspired this
- **Open Source Community** - For the amazing tools that made this possible
- **AI Research** - For the breakthroughs in language models and embeddings

---

<div align="center">

**Building in Public** 🚀

[Follow the journey on Twitter](https://twitter.com/yourusername) | [Join the discussion](https://github.com/yourusername/universal-insurance-platform/discussions)

</div>