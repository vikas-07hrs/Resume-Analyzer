# GitHub Copilot Instructions

## Project Overview
This is an AI-Powered Job Recommendation & Resume Analyzer system built with React, Node.js, Python Flask, and MongoDB.

## Technology Stack
- **Frontend**: React 18 with modern CSS
- **Backend**: Node.js + Express
- **ML**: Python Flask with scikit-learn
- **Database**: MongoDB
- **Infrastructure**: Docker & Docker Compose

## Code Style Guidelines

### JavaScript/React
- Use functional components with hooks
- Prop validation with PropTypes
- CSS modules or inline styles
- Async/await for API calls

### Python
- Follow PEP 8 standards
- Type hints where possible
- Docstrings for functions
- Error handling with try/except

### General
- Clear variable and function names
- Comments for complex logic
- Modular code structure
- Single Responsibility Principle

## Project Structure

```
root/
├── frontend/        - React application
├── backend/         - Node.js API server
├── ml_module/       - Python ML service
├── docker-compose.yml
└── README.md
```

## Development Workflow

1. Make changes in respective modules
2. Test locally on assigned ports
3. Run tests before committing
4. Use Docker Compose for full integration testing

## API Patterns

### File Upload
- Use multipart/form-data for files
- Validate file size and type
- Return standardized JSON responses

### Response Format
```json
{
  "success": true/false,
  "data": {},
  "error": "error message"
}
```

## Key Files to Know

- `frontend/src/App.js` - Main React component
- `backend/server.js` - Express server entry
- `ml_module/app.py` - Flask ML service
- `docker-compose.yml` - Container orchestration
