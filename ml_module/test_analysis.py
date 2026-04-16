import unittest
from app import extract_skills, extract_contact_info, extract_years_of_experience
from app import calculate_job_compatibility


class TestResumeAnalysis(unittest.TestCase):
    def test_extract_skills(self):
        text = "Proficient in Python, SQL, and Tableau. Experience with Machine Learning and TensorFlow."
        skills = extract_skills(text)
        assert 'Python' in skills
        assert 'SQL' in skills

    def test_extract_contact_info(self):
        text = "Jane Doe\nEmail: jane@example.com\nPhone: 555-1234"
        info = extract_contact_info(text)
        assert info['email'] == 'jane@example.com'
        assert '555' in info['phone']

    def test_extract_years_of_experience(self):
        text = "5 years of experience in Data Analysis"
        years = extract_years_of_experience(text)
        assert years == 5

    def test_calculate_job_compatibility(self):
        resume_skills = ['Python', 'SQL', 'Excel']
        job_skills = ['Python', 'SQL', 'Tableau']
        score = calculate_job_compatibility(resume_skills, job_skills)
        assert 0.5 <= score <= 1.0


if __name__ == '__main__':
    unittest.main()
