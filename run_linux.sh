#!/bin/bash

# CropSystem - Linux Run Script
# This script will start both frontend and backend servers

echo "================================================"
echo "Starting CropSystem Application on Linux"
echo "================================================"

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if Python3 is installed
if ! command -v python3 &> /dev/null; then
    echo "Error: Python3 is not installed. Please install Python3 first."
    exit 1
fi

# Install frontend dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

# Install backend dependencies
echo "Installing backend Python dependencies..."
cd backend
if [ ! -f "requirements.txt" ]; then
    # Create requirements.txt with detected dependencies
    echo "flask" > requirements.txt
    echo "flask-cors" >> requirements.txt
    echo "pandas" >> requirements.txt
    echo "numpy" >> requirements.txt
    echo "scikit-learn" >> requirements.txt
    echo "requests" >> requirements.txt
fi

pip3 install -r requirements.txt

# Start backend server in background
echo ""
echo "Starting Flask backend server on http://127.0.0.1:5000..."
python3 app.py &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"

# Wait a moment for backend to start
sleep 3

# Return to root directory and start frontend
cd ..
echo ""
echo "Starting Vite frontend server..."
echo "Frontend will be available at http://localhost:5173"
echo ""
echo "================================================"
echo "Press Ctrl+C to stop both servers"
echo "================================================"

# Start frontend (this will run in foreground)
npm run dev

# When frontend is stopped, kill backend too
kill $BACKEND_PID 2>/dev/null
echo ""
echo "Servers stopped."
