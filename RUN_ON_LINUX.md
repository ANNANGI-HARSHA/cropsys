# Running CropSystem on Linux

## Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)
- Python 3.8 or higher
- pip3

## Quick Start

### Option 1: Using the run script (Recommended)

1. Make the script executable:
```bash
chmod +x run_linux.sh
```

2. Run the script:
```bash
./run_linux.sh
```

This will:
- Install all frontend dependencies (npm packages)
- Install all backend dependencies (Python packages)
- Start the Flask backend server on http://127.0.0.1:5000
- Start the Vite frontend server on http://localhost:5173

3. Open your browser and go to: http://localhost:5173

4. Press `Ctrl+C` to stop both servers

---

### Option 2: Manual Setup

#### Step 1: Install Frontend Dependencies
```bash
npm install
```

#### Step 2: Install Backend Dependencies
```bash
cd backend
pip3 install -r requirements.txt
```

#### Step 3: Start Backend Server
```bash
# From the backend directory
python3 app.py
```

The backend will run on http://127.0.0.1:5000

#### Step 4: Start Frontend Server (in a new terminal)
```bash
# From the CropSystem root directory
npm run dev
```

The frontend will run on http://localhost:5173

---

## Troubleshooting

### Port Already in Use
If port 5000 or 5173 is already in use, you can:
- Kill the process using that port
- Or modify the port in the respective config files

### Python Dependencies Issues
If you encounter issues installing Python packages:
```bash
sudo apt-get update
sudo apt-get install python3-pip python3-dev
```

### Node.js Not Found
Install Node.js:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

---

## Application Features
- Crop Prediction based on soil and climate data
- Crop Planning and recommendations
- Statistical Data visualization
- Feedback system for farmers
- User authentication (Login/Signup)
