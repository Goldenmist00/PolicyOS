@echo off
echo ========================================
echo Universal Insurance Platform Setup
echo ========================================
echo.

echo Step 0: Checking Python packages...
python check_requirements.py
if errorlevel 1 (
    echo.
    echo Please install missing packages:
    echo   pip install -r requirements.txt
    pause
    exit /b 1
)

echo.
echo Step 1: Checking setup...
python quick_start.py
if errorlevel 1 (
    echo.
    echo Please fix the issues above and run this script again.
    pause
    exit /b 1
)

echo.
echo ========================================
echo Step 2: Setting up Neon database...
echo ========================================
python setup_neon.py
if errorlevel 1 (
    echo.
    echo Database setup failed. Please check your DATABASE_URL in .env
    pause
    exit /b 1
)

echo.
echo ========================================
echo Step 3: Running migrations...
echo ========================================
alembic upgrade head
if errorlevel 1 (
    echo.
    echo Migration failed. Please check the error above.
    pause
    exit /b 1
)

echo.
echo ========================================
echo Step 4: Migrating master schema...
echo ========================================
python scripts/migrate_master_schema.py
if errorlevel 1 (
    echo.
    echo Data migration failed. Please check the error above.
    pause
    exit /b 1
)

echo.
echo ========================================
echo Step 5: Seeding standard fields...
echo ========================================
python scripts/seed_pet_insurance.py

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Your backend is ready to run!
echo.
echo To start the server, run:
echo   uvicorn app.main:app --reload --port 8000
echo.
echo API docs will be available at:
echo   http://localhost:8000/docs
echo.
pause
