import os
from flask import Flask, request, jsonify
from werkzeug.utils import secure_filename
import PyPDF2
import re
import warnings

warnings.filterwarnings('ignore')

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 10 * 1024 * 1024  # 10 MB
app.config['UPLOAD_FOLDER'] = 'uploads'

# Create uploads folder if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Skill database with categories
SKILL_DATABASE = {
    'programming': ['Python', 'Java', 'JavaScript', 'C++', 'C#', 'Ruby', 'Go', 'Rust', 'PHP', 'Swift'],
    'data_analysis': ['Excel', 'SQL', 'Tableau', 'Power BI', 'R', 'Statistics', 'Data Visualization', 'Excel'],
    'ml_ai': ['Machine Learning', 'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'NLP', 'Deep Learning', 'BERT'],
    'web_dev': ['React', 'Vue.js', 'Angular', 'Node.js', 'Express', 'Django', 'Flask', 'REST API', 'GraphQL'],
    'databases': ['MongoDB', 'PostgreSQL', 'MySQL', 'Oracle', 'Redis', 'Elasticsearch', 'Firebase'],
    'devops': ['Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'CI/CD', 'Jenkins', 'Git', 'GitHub'],
    'tools': ['Jira', 'Confluence', 'Agile', 'Scrum', 'Git', 'Linux', 'Windows Server', 'Apache', 'Nginx'],
    'communication': ['Communication', 'Leadership', 'Project Management', 'Problem Solving', 'Teamwork'],
}

# Sample job listings
SAMPLE_JOBS = [
    {
        'title': 'Data Analyst',
        'company': 'Tech Corp',
        'description': 'We are looking for a Data Analyst with strong skills in SQL, Python, and data visualization.',
        'required_skills': ['SQL', 'Excel', 'Python', 'Tableau', 'Statistics'],
        'location': 'New York, NY',
        'salary_range': '$70,000 - $90,000',
    },
    {
        'title': 'Machine Learning Engineer',
        'company': 'AI Solutions Inc',
        'description': 'Seeking ML Engineer with expertise in deep learning, NLP, and model deployment.',
        'required_skills': ['Python', 'TensorFlow', 'Machine Learning', 'NLP', 'PyTorch'],
        'location': 'San Francisco, CA',
        'salary_range': '$120,000 - $150,000',
    },
    {
        'title': 'Full Stack Developer',
        'company': 'Web Innovations',
        'description': 'Join us to build scalable applications using React, Node.js, and MongoDB.',
        'required_skills': ['JavaScript', 'React', 'Node.js', 'MongoDB', 'GitHub'],
        'location': 'Remote',
        'salary_range': '$80,000 - $110,000',
    },
    {
        'title': 'Data Scientist',
        'company': 'Big Data Systems',
        'description': 'Advanced analytics and predictive modeling role using Python and ML frameworks.',
        'required_skills': ['Python', 'Machine Learning', 'SQL', 'Statistics', 'Scikit-learn'],
        'location': 'Boston, MA',
        'salary_range': '$100,000 - $130,000',
    },
]


def extract_text_from_pdf(file_path):
    """Extract text from PDF file"""
    text = ''
    try:
        with open(file_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            for page in pdf_reader.pages:
                text += page.extract_text()
    except Exception as e:
        print(f"Error reading PDF: {e}")
    return text


def extract_text_from_txt(file_path):
    """Extract text from TXT file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as file:
            return file.read()
    except Exception as e:
        print(f"Error reading TXT: {e}")
        return ''


def extract_contact_info(text):
    """Extract email and phone from resume text"""
    email_pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b'
    phone_pattern = r'\b\d{3}[-.]?\d{3}[-.]?\d{4}\b'

    emails = re.findall(email_pattern, text)
    phones = re.findall(phone_pattern, text)

    return {
        'email': emails[0] if emails else None,
        'phone': phones[0] if phones else None,
    }


def extract_name(text):
    """Extract name from resume (typically first line or near top)"""
    lines = text.split('\n')
    for line in lines[:5]:  # Check first 5 lines
        line = line.strip()
        if len(line.split()) <= 3 and len(line) > 3:
            return line
    return 'Unknown'


def extract_skills(text):
    """Extract skills from resume using TF-IDF and skill database"""
    skills_found = []
    text_lower = text.lower()

    # Search for skills from database
    for category, skills in SKILL_DATABASE.items():
        for skill in skills:
            if re.search(r'\b' + re.escape(skill.lower()) + r'\b', text_lower):
                if skill not in skills_found:
                    skills_found.append(skill)

    return list(set(skills_found))  # Remove duplicates


def extract_years_of_experience(text):
    """Estimate years of experience from resume text"""
    experience_pattern = r'\b(\d+)\s*(?:years?|yrs?)\s+(?:of\s+)?(?:experience|exp)\b'
    matches = re.findall(experience_pattern, text.lower())

    if matches:
        return int(matches[0])

    # Try to find multiple job positions as alternative indicator
    job_titles = ['manager', 'engineer', 'developer', 'analyst', 'director', 'specialist']
    job_count = sum(1 for title in job_titles if title in text.lower())

    return min(job_count * 2, 20)  # Rough estimate


def calculate_ats_score(resume_data, text):
    """Calculate ATS compatibility score"""
    score = 0
    suggestions = []

    # Check for contact info (10 points)
    if resume_data['email']:
        score += 5
    else:
        suggestions.append('Add an email address')

    if resume_data['phone']:
        score += 5
    else:
        suggestions.append('Add a phone number')

    # Check for experience info (15 points)
    if resume_data['years_of_experience'] > 0:
        score += 15
    else:
        suggestions.append('Add your work experience')

    # Check for skills (30 points)
    skill_count = len(resume_data['skills'])
    score += min(skill_count * 2, 30)
    if skill_count < 5:
        suggestions.append('Add more relevant skills to improve visibility')

    # Check formatting (15 points)
    if '\n' in text and len(text) > 200:
        score += 15
    else:
        suggestions.append('Ensure proper formatting with clear sections')

    # Check for keywords (20 points)
    important_keywords = [
        'experience',
        'education',
        'skills',
        'achievements',
        'projects',
    ]
    keyword_count = sum(1 for keyword in important_keywords if keyword.lower() in text.lower())
    score += keyword_count * 3
    if keyword_count < 3:
        suggestions.append('Include standard resume sections for better ATS compatibility')

    if not suggestions:
        suggestions.append('Great! Your resume has good ATS compatibility')

    return {
        'overall_score': min(score, 100),
        'format_score': 25,
        'content_score': min(score // 2, 50),
        'keyword_score': min((skill_count * 2), 25),
        'suggestions': suggestions[:5],
    }


def calculate_job_compatibility(resume_skills, job_required_skills):
    """Calculate similarity between resume skills and job required skills"""
    if not resume_skills or not job_required_skills:
        return 0.0

    matched = 0
    for job_skill in job_required_skills:
        for resume_skill in resume_skills:
            if job_skill.lower() == resume_skill.lower() or \
               (len(job_skill) > 3 and job_skill.lower() in resume_skill.lower()) or \
               (len(resume_skill) > 3 and resume_skill.lower() in job_skill.lower()):
                matched += 1
                break

    return matched / len(job_required_skills)


def generate_recommendations(resume_data):
    """Generate job recommendations based on resume"""
    recommendations = []

    for job in SAMPLE_JOBS:
        match_score = calculate_job_compatibility(
            resume_data['skills'],
            job['required_skills']
        )

        matched_skills = [
            skill for skill in resume_data['skills']
            if any(job_skill.lower() in skill.lower() or skill.lower() in job_skill.lower()
                   for job_skill in job['required_skills'])
        ]

        missing_skills = [
            skill for skill in job['required_skills']
            if skill not in matched_skills
        ]

        recommendations.append({
            'title': job['title'],
            'company': job['company'],
            'description': job['description'],
            'required_skills': job['required_skills'],
            'location': job['location'],
            'salary_range': job['salary_range'],
            'match_score': match_score,
            'matched_skills': matched_skills,
            'missing_skills': missing_skills,
            'match_reason': f"You have {len(matched_skills)}/{len(job['required_skills'])} required skills. "
                          f"Proficiency in {', '.join(missing_skills[:2]) if missing_skills else 'these skills'} "
                          f"would make you an ideal candidate.",
        })

    # Sort by match score
    recommendations.sort(key=lambda x: x['match_score'], reverse=True)
    return recommendations


@app.route('/api/analyze-resume', methods=['POST'])
def analyze_resume():
    """Main endpoint for resume analysis"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400

        file = request.files['file']

        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400

        filename = secure_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)

        # Extract text based on file type
        if filename.endswith('.pdf'):
            text = extract_text_from_pdf(file_path)
        elif filename.endswith('.txt'):
            text = extract_text_from_txt(file_path)
        else:
            return jsonify({'error': 'Unsupported file format'}), 400

        # Extract resume data
        contact_info = extract_contact_info(text)
        name = extract_name(text)
        skills = extract_skills(text)
        years_of_experience = extract_years_of_experience(text)

        resume_data = {
            'name': name,
            'email': contact_info['email'],
            'phone': contact_info['phone'],
            'skills': skills,
            'years_of_experience': years_of_experience,
        }

        # Calculate ATS score
        ats_score = calculate_ats_score(resume_data, text)

        # Generate recommendations
        recommendations = generate_recommendations(resume_data)

        # Clean up uploaded file
        os.remove(file_path)

        return jsonify({
            'resume_data': resume_data,
            'ats_score': ats_score,
            'recommendations': recommendations,
        })

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': str(e)}), 500


@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ML service is running'})


if __name__ == '__main__':
    app.run(debug=True, port=5001)
