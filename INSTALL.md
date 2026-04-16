# Job Recommendation System - Installation Guide

## Prerequisites
- Node.js 16+
- Python 3.9+
- npm/yarn
- Git

## Installation Steps

### 1. Frontend Setup
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:5000
```

### 3. ML Module Setup
```bash
cd ml_module
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
# Runs on http://localhost:5001
```

## Quick Verification

### Test Frontend
- Open http://localhost:3000
- Try uploading a sample resume

### Test Backend
```bash
curl http://localhost:5000/api/health
```

### Test ML Service
```bash
curl http://localhost:5001/api/health
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 5001
lsof -ti:5001 | xargs kill -9
```

### Python Module Issues
```bash
# Ensure you're in the ml_module directory
cd ml_module
python -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

### Node Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules
npm install
```

## Next Steps
1. Upload a resume PDF/TXT file
2. View extracted skills and recommendations
3. Check ATS score and improvement tips
