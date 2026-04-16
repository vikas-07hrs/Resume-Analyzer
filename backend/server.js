const express = require('express');
const cors = require('cors');
const axios = require('axios');
const multer = require('multer');
const path = require('path');
const FormData = require('form-data');
const fs = require('fs');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// File upload configuration
const storage = multer.memoryStorage();
const upload = multer({ storage: storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Sample jobs database (in production, this would be in MongoDB)
const sampleJobs = [
  {
    id: 1,
    title: 'Data Analyst',
    company: 'Tech Corp',
    description: 'Looking for an experienced Data Analyst to join our analytics team.',
    required_skills: ['Python', 'SQL', 'Tableau', 'Excel', 'Statistics'],
    location: 'New York, NY',
    salary_range: '$70,000 - $90,000',
  },
  {
    id: 2,
    title: 'Machine Learning Engineer',
    company: 'AI Solutions Inc',
    description: 'Seeking ML Engineer with expertise in deep learning and NLP models.',
    required_skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Machine Learning'],
    location: 'San Francisco, CA',
    salary_range: '$120,000 - $150,000',
  },
  {
    id: 3,
    title: 'Full Stack Developer',
    company: 'Web Innovations',
    description: 'Join our team to build scalable web applications.',
    required_skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'REST API'],
    location: 'Remote',
    salary_range: '$80,000 - $110,000',
  },
  {
    id: 4,
    title: 'Data Scientist',
    company: 'Big Data Systems',
    description: 'Advanced analytics and predictive modeling role.',
    required_skills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Pandas'],
    location: 'Boston, MA',
    salary_range: '$100,000 - $130,000',
  },
  {
    id: 5,
    title: 'Business Analyst',
    company: 'Management Consulting',
    description: 'Analyze business processes and recommend improvements.',
    required_skills: ['Excel', 'SQL', 'Business Analysis', 'Communication', 'Data Visualization'],
    location: 'Chicago, IL',
    salary_range: '$75,000 - $95,000',
  },
];

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

app.post('/api/resume/analyze', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Call Python ML service for resume parsing
    const form = new FormData();
    form.append('file', req.file.buffer, req.file.originalname);

    try {
      const mlResponse = await axios.post('http://localhost:5001/api/analyze-resume', form, {
        headers: form.getHeaders(),
      });

      let resumeData = mlResponse.data.resume_data;
      let recommendations = mlResponse.data.recommendations;
      let atsScore = mlResponse.data.ats_score;

      return res.json({
        resume_data: resumeData,
        recommendations: recommendations,
        ats_score: atsScore,
      });
    } catch (mlError) {
      console.error('ML Service error:', mlError.message);
      // Fallback to mock data if ML service fails
      let resumeData = mockResumeData();
      let recommendations = generateRecommendations(resumeData);
      let atsScore = calculateATSScore(resumeData);

      return res.json({
        resume_data: resumeData,
        recommendations: recommendations,
        ats_score: atsScore,
      });
    }
  } catch (error) {
    console.error('Error analyzing resume:', error);
    res.status(500).json({ error: 'Error processing resume' });
  }
});

app.post('/api/job/compare', (req, res) => {
  const { resumeSkills, jobId } = req.body;
  const job = sampleJobs.find((j) => j.id === jobId);

  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  const matchedSkills = resumeSkills.filter((skill) =>
    job.required_skills.some((reqSkill) => reqSkill.toLowerCase().includes(skill.toLowerCase()))
  );

  const missingSkills = job.required_skills.filter(
    (skill) => !matchedSkills.some((ms) => skill.toLowerCase().includes(ms.toLowerCase()))
  );

  const matchScore = matchedSkills.length / job.required_skills.length;

  res.json({
    matched_skills: matchedSkills,
    missing_skills: missingSkills,
    match_score: matchScore,
    job: job,
  });
});

app.get('/api/jobs', (req, res) => {
  res.json(sampleJobs);
});

// Helper Functions
function mockResumeData() {
  return {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '555-1234',
    years_of_experience: 5,
    skills: ['Python', 'SQL', 'Excel', 'Data Analysis', 'Statistics', 'Tableau'],
    experience: [
      {
        title: 'Data Analyst',
        company: 'Previous Corp',
        duration: '2020-2023',
      },
    ],
  };
}

function generateRecommendations(resumeData) {
  const skills = resumeData.skills || [];
  return sampleJobs.map((job) => {
    const matchedSkills = skills.filter((skill) =>
      job.required_skills.some((reqSkill) => reqSkill.toLowerCase().includes(skill.toLowerCase()))
    );

    const missingSkills = job.required_skills.filter(
      (skill) => !matchedSkills.some((ms) => skill.toLowerCase().includes(ms.toLowerCase()))
    );

    const matchScore = matchedSkills.length / job.required_skills.length;

    return {
      ...job,
      match_score: matchScore,
      matched_skills: matchedSkills,
      missing_skills: missingSkills,
      match_reason: `Your ${matchedSkills.length} skills match ${matchedSkills.length}/${job.required_skills.length} required skills`,
    };
  }).sort((a, b) => b.match_score - a.match_score);
}

function calculateATSScore(resumeData) {
  const hasEmail = resumeData.email ? 10 : 0;
  const hasPhone = resumeData.phone ? 10 : 0;
  const hasExperience = resumeData.years_of_experience ? 15 : 0;
  const skillsCount = resumeData.skills ? Math.min(resumeData.skills.length * 3, 30) : 0;
  const formatScore = 25;
  const keywordScore = 10;

  const overall = hasEmail + hasPhone + hasExperience + skillsCount;
  const contentScore = hasEmail + hasPhone + hasExperience + (resumeData.skills ? 20 : 0);
  const formatScore_calc = formatScore;
  const keywordScore_calc = keywordScore + (resumeData.skills ? 5 : 0);

  return {
    overall_score: Math.min(overall, 100),
    format_score: formatScore_calc,
    content_score: contentScore,
    keyword_score: keywordScore_calc,
    suggestions: [
      'Add more quantifiable achievements',
      'Include relevant keywords from job descriptions',
      'Format resume with clear headings and sections',
      'Highlight your top skills at the top',
    ],
  };
}

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
