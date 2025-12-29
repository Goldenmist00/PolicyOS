#!/usr/bin/env python3
"""
Quick start script - checks setup and guides you through the process
"""
import os
import sys
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

def check_setup():
    """Check if everything is configured correctly"""
    
    print("🔍 Checking Universal Insurance Platform Setup")
    print("=" * 60)
    
    issues = []
    
    # Check DATABASE_URL
    database_url = os.getenv('DATABASE_URL')
    if not database_url:
        issues.append("❌ DATABASE_URL not set in .env file")
    elif 'neon.tech' in database_url:
        print("✅ Neon database URL configured")
    else:
        print("⚠️  DATABASE_URL set but not using Neon")
    
    # Check GEMINI_API_KEY
    gemini_key = os.getenv('GEMINI_API_KEY')
    if gemini_key:
        print("✅ Gemini API key configured")
    else:
        print("⚠️  Gemini API key not set (optional for now)")
    
    # Check if master schema exists
    schema_path = Path(__file__).parent / "data" / "master_schema_consolidated.json"
    if schema_path.exists():
        print("✅ Master schema data found")
    else:
        issues.append("❌ Master schema not found at data/master_schema_consolidated.json")
    
    # Check if alembic is ready
    alembic_path = Path(__file__).parent / "alembic"
    if alembic_path.exists():
        print("✅ Alembic migrations ready")
    else:
        issues.append("❌ Alembic directory not found")
    
    print("\n" + "=" * 60)
    
    if issues:
        print("\n⚠️  Issues found:")
        for issue in issues:
            print(f"   {issue}")
        print("\n📖 Please follow the setup guide in SETUP_NEON.md")
        return False
    else:
        print("\n✅ All checks passed! Ready to proceed.")
        print("\n📋 Next steps:")
        print("   1. python setup_neon.py          # Enable pgvector")
        print("   2. alembic upgrade head          # Create tables")
        print("   3. python scripts/migrate_master_schema.py  # Load data")
        print("   4. python scripts/seed_pet_insurance.py     # Seed standard fields")
        print("   5. uvicorn app.main:app --reload # Start server")
        return True

if __name__ == "__main__":
    check_setup()
