#!/usr/bin/env python3
"""
Check if all required Python packages are installed
"""
import sys

def check_packages():
    """Check if all required packages are installed"""
    
    required_packages = {
        'fastapi': 'FastAPI',
        'uvicorn': 'Uvicorn',
        'sqlalchemy': 'SQLAlchemy',
        'alembic': 'Alembic',
        'psycopg2': 'psycopg2-binary',
        'pgvector': 'pgvector',
        'pydantic': 'Pydantic',
        'pydantic_settings': 'Pydantic Settings',
        'redis': 'Redis',
        'sentence_transformers': 'Sentence Transformers',
        'langchain': 'LangChain',
        'python_dotenv': 'python-dotenv',
    }
    
    print("🔍 Checking Python packages...")
    print("=" * 60)
    
    missing = []
    installed = []
    
    for package, name in required_packages.items():
        try:
            __import__(package)
            installed.append(name)
            print(f"✅ {name}")
        except ImportError:
            missing.append(name)
            print(f"❌ {name} - NOT INSTALLED")
    
    print("\n" + "=" * 60)
    
    if missing:
        print(f"\n⚠️  Missing {len(missing)} package(s):")
        for pkg in missing:
            print(f"   • {pkg}")
        print("\n📦 To install missing packages, run:")
        print("   pip install -r requirements.txt")
        return False
    else:
        print(f"\n✅ All {len(installed)} required packages are installed!")
        return True

if __name__ == "__main__":
    success = check_packages()
    sys.exit(0 if success else 1)
