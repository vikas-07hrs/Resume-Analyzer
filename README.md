# AI-Powered Job Recommendation & Resume Analyzer

A full-stack AI application that analyzes resumes using NLP, extracts skills, suggests job matches, and provides ATS score predictions.

## 🚀 Features

- **Resume Upload & Analysis**: Upload PDF/TXT resumes for AI-powered analysis
- **Skill Extraction**: Automatically extract skills from resume text using NLP
- **Job Recommendations**: Get personalized job recommendations based on extracted skills
- **ATS Score Prediction**: Receive an ATS compatibility score with improvement suggestions
- **Job Comparison**: Compare resume skills with specific job requirements
- **Match Analysis**: See matched skills, missing skills, and compatibility scores

## 🏗️ Project Architecture

```
job-recommendation-system/
├── frontend/              (React - Port 3000)
│   ├── src/
│   │   ├── components/   (ResumeUpload, ATSScore, RecommendationResults)
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
├── backend/              (Node.js/Express - Port 5000)
│   ├── server.js
│   ├── routes/
│   ├── .env
│   └── package.json
├── ml_module/            (Python/Flask - Port 5001)
│   ├── app.py           (Resume analysis engine)
│   ├── requirements.txt
│   └── test_analysis.py
├── docker-compose.yml    (Container orchestration)
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18
- **Styling**: CSS3 with modern design
- **HTTP**: Axios for API calls
- **Charts**: Chart.js for visualization

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **File Handling**: Multer

### ML Module
- **Framework**: Flask
- **NLP**: scikit-learn, TF-IDF
- **PDF Processing**: PyPDF2
- **Data Processing**: Pandas, NumPy

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: MongoDB 6.0

## 📋 Prerequisites

- Node.js 16+ (for backend)
- Python 3.9+ (for ML module)
- Docker & Docker Compose (optional, for containerized setup)
- npm or yarn

## 🚀 Quick Start (Local Development)

### 1. Clone Repository
```bash
git clone <repository-url>
cd job-recommendation-system
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

### 3. Setup Backend
```bash
cd backend
npm install
cp .env.example .env  # Configure as needed
npm run dev
```
Backend runs on `http://localhost:5000`

### 4. Setup ML Module
```bash
cd ml_module
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
ML service runs on `http://localhost:5001`

## 🐳 Quick Start (Docker)

```bash
docker-compose up --build
```

Access:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`
- ML Service: `http://localhost:5001`

## 📡 API Endpoints

### Resume Analysis
```bash
POST /api/resume/analyze
Content-Type: multipart/form-data

Response:
{
  "resume_data": {
    "name": "John Doe",
    "email": "john@example.com",
    "skills": ["Python", "SQL", "Excel"],
    "years_of_experience": 5
  },
  "ats_score": {
    "overall_score": 85,
    "format_score": 25,
    "content_score": 45,
    "keyword_score": 15,
    "suggestions": [...]
  },
  "recommendations": [
    {
      "title": "Data Analyst",
      "company": "Tech Corp",
      "match_score": 0.85,
      "matched_skills": ["Python", "SQL"],
      "missing_skills": ["Tableau"]
    }
  ]
}
```

### Job Comparison
```bash
POST /api/job/compare
Content-Type: application/json

{
  "resumeSkills": ["Python", "SQL"],
  "jobId": 1
}
```

### Get All Jobs
```bash
GET /api/jobs
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### ML Module Tests
```bash
cd ml_module
python -m pytest test_analysis.py
```

## 🎯 Key Components

### Frontend Components
- **ResumeUpload**: Drag-and-drop file upload interface
- **ATSScore**: Displays ATS compatibility score with circular progress
- **RecommendationResults**: Shows job recommendations with skill matching

### Backend Functions
- `analyze_resume()`: Processes uploaded resume
- `generateRecommendations()`: Creates job matches
- `calculateATSScore()`: Computes ATS compatibility

### ML Module Functions
- `extract_skills()`: Uses skill database and pattern matching
- `extract_contact_info()`: Regex-based email/phone extraction
- `extract_years_of_experience()`: Experience estimation
- `calculate_job_compatibility()`: Skill matching algorithm
- `calculate_ats_score()`: ATS scoring logic

## 🔮 Advanced Features

### ATS Score Components
- **Format Score** (25%): Proper formatting and structure
- **Content Score** (40%): Relevant content and details
- **Keyword Score** (20%): Industry keywords and terminology
- **Overall Score** (100%): Combined assessment

### Skill Database
- Programming Languages (Python, Java, JavaScript, etc.)
- Data Analysis (SQL, Tableau, Excel, etc.)
- ML/AI (TensorFlow, PyTorch, BERT, etc.)
- Web Development (React, Node.js, MongoDB, etc.)
- DevOps (Docker, Kubernetes, AWS, etc.)
- Tools (Git, Jira, Linux, etc.)

### Job Matching Algorithm
1. Extract skills from resume
2. Compare with job requirements
3. Calculate match percentage
4. Identify missing skills
5. Generate recommendations sorted by score

## 📊 Sample Resume Data Format

```
Name: John Doe
Email: john@example.com
Phone: 555-1234

Professional Summary
Experienced Data Analyst with 5 years of expertise in Python, SQL, and Tableau...

Technical Skills
Programming: Python, JavaScript
Databases: SQL, MongoDB
Tools: Excel, Tableau, Git

Experience
Data Analyst - Tech Corp (2020-2023)
- Analyzed business metrics using SQL and Tableau
- Developed Python scripts for automation

Education
B.S. in Computer Science
University Name (2015-2019)
```

## 🔒 Security Considerations

- Input validation on file uploads
- CORS configuration for API
- JWT authentication (ready to implement)
- Secure environment variable handling
- File size limits on uploads

## 🚀 Future Enhancements

1. **Advanced ML Models**
   - BERT for better skill extraction
   - Deep learning for resume classification
   - Semantic similarity using embeddings

2. **User Features**
   - User authentication and profiles
   - Resume history and tracking
   - Saved job lists
   - Email notifications

3. **Database Integration**
   - Store analysis history in MongoDB
   - Cache job listings
   - User activity tracking

4. **Performance**
   - Resume processing queue
   - Caching layer (Redis)
   - CDN for static assets

5. **Analytics**
   - Track match success rates
   - User feedback integration
   - A/B testing different recommendations

## 📝 Environment Variables

**Backend (.env)**
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/job-recommendation
JWT_SECRET=your_secret_key
ML_SERVICE_URL=http://localhost:5001
```

**ML Module (app.py)**
```
FLASK_ENV=development
FLASK_DEBUG=True
MAX_CONTENT_LENGTH=10485760
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE.md for details.

## 🙋 Support

For issues, questions, or suggestions, please create an issue on GitHub or contact the development team.

## 🎓 Learning Resources

- [Flask Documentation](https://flask.palletsprojects.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [scikit-learn](https://scikit-learn.org/)
- [MongoDB Docs](https://docs.mongodb.com/)

---

Built with ❤️ for Data Professionals
