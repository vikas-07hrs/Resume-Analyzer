# Quick Command Reference

## Running Services Locally

### Option 1: Individual Terminals
```bash
# Terminal 1: Frontend
cd frontend
npm install
npm start

# Terminal 2: Backend
cd backend
npm install
npm run dev

# Terminal 3: ML Module
cd ml_module
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

### Option 2: Docker Compose (Recommended)
```bash
docker-compose up --build
```

## Service URLs
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- ML Service: http://localhost:5001
- MongoDB: localhost:27017 (if running locally)

## Common Tasks

### Upload and Test Resume
1. Navigate to http://localhost:3000
2. Click "Select File" or drag-drop sample_resume.txt
3. Wait for analysis (backends fetch from your resume)
4. View extracted skills, ATS score, and job recommendations

### Add New Job Listings
Edit `ml_module/app.py` - SAMPLE_JOBS array (around line 20)

### Add New Skills
Edit `ml_module/app.py` - SKILL_DATABASE dictionary (around line 35)

### Check Backend Logs
```bash
cd backend
npm run dev
```

### Check ML Logs
```bash
cd ml_module
python app.py
```

## API Testing

### Test Resume Analysis
```bash
curl -X POST \
  -F "file=@sample_resume.txt" \
  http://localhost:5000/api/resume/analyze
```

### Get All Jobs
```bash
curl http://localhost:5000/api/jobs
```

### Health Checks
```bash
curl http://localhost:5000/api/health
curl http://localhost:5001/api/health
```

## Database Setup (Optional - for persistence)

### MongoDB Local
```bash
# Install MongoDB Community
# Start MongoDB service
mongod

# Verify connection from backend
# Update .env with correct MongoDB URI
```

## Troubleshooting

### Port Already in Use
Windows:
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Linux/Mac:
```bash
lsof -ti:3000 | xargs kill -9
```

### Module Not Found
```bash
# Frontend
cd frontend
rm -rf node_modules
npm install

# Backend
cd backend
rm -rf node_modules
npm install

# ML
cd ml_module
pip install --upgrade pip
pip install -r requirements.txt
```

### CORS Issues
Already configured in backend/server.js

### ML Service Not Responding
Ensure Python service is running on port 5001
Check if all dependencies installed: `pip list`

## Development Tips

1. **File Upload Size**: Max 10MB (configurable in backend/server.js, ml_module/app.py)
2. **Supported Resume Formats**: PDF, TXT
3. **Skill Detection**: Case-insensitive, partial matching supported
4. **Job Matching**: Based on TF-IDF similarity and skill matching
5. **ATS Scoring**: Format + Content + Keywords

## Next Steps for Production

1. Set up MongoDB Atlas (cloud MongoDB)
2. Configure environment variables
3. Add user authentication (JWT)
4. Deploy frontend to Vercel/Netlify
5. Deploy backend to Heroku/AWS
6. Deploy ML service to managed service
7. Add logging service
8. Set up CI/CD pipeline
