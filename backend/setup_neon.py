#!/usr/bin/env python3
"""
Setup script for Neon database
Enables pgvector extension and creates initial schema
"""
import os
import sys
from sqlalchemy import create_engine, text
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def setup_neon_database():
    """Initialize Neon database with pgvector extension"""
    
    database_url = os.getenv('DATABASE_URL')
    
    if not database_url or 'neon.tech' not in database_url:
        print("❌ Error: DATABASE_URL not set or not a Neon database")
        print("Please update backend/.env with your Neon connection string")
        sys.exit(1)
    
    print("🔄 Connecting to Neon database...")
    
    try:
        engine = create_engine(database_url)
        
        with engine.connect() as conn:
            # Enable pgvector extension
            print("🔄 Enabling pgvector extension...")
            conn.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
            conn.commit()
            print("✅ pgvector extension enabled")
            
            # Verify connection
            result = conn.execute(text("SELECT version()"))
            version = result.fetchone()[0]
            print(f"✅ Connected to PostgreSQL: {version[:50]}...")
            
            # Check if pgvector is available
            result = conn.execute(text("SELECT * FROM pg_extension WHERE extname = 'vector'"))
            if result.fetchone():
                print("✅ pgvector extension is active")
            else:
                print("⚠️  Warning: pgvector extension not found")
        
        print("\n✅ Neon database setup complete!")
        print("\nNext steps:")
        print("1. Run migrations: alembic upgrade head")
        print("2. Seed data: python scripts/seed_pet_insurance.py")
        print("3. Start server: uvicorn app.main:app --reload")
        
    except Exception as e:
        print(f"❌ Error setting up database: {e}")
        sys.exit(1)

if __name__ == "__main__":
    setup_neon_database()
