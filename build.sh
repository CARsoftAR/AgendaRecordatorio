#!/usr/bin/env bash
# exit on error
set -o errexit

# --- Build Frontend ---
echo "Building Frontend..."
cd frontend
npm install
npm run build
cd ..

# --- Setup Backend ---
echo "Building Backend..."
cd backend
python -m pip install --upgrade pip
pip install -r requirements.txt

# --- Static Files & Migrations ---
echo "Collecting static files..."
python manage.py collectstatic --no-input

echo "Running migrations..."
python manage.py migrate
