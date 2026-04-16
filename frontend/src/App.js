import React, { useState } from 'react';
import './App.css';
import ResumeUpload from './components/ResumeUpload';
import RecommendationResults from './components/RecommendationResults';
import ATSScore from './components/ATSScore';

function App() {
  const [resumeData, setResumeData] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [atsScore, setATSScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleResumeUpload = async (file) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/api/resume/analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      setResumeData(data.resume_data);
      setRecommendations(data.recommendations);
      setATSScore(data.ats_score);
    } catch (error) {
      console.error('Error uploading resume:', error);
      alert('Error uploading resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setResumeData(null);
    setRecommendations(null);
    setATSScore(null);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🚀 Job Recommendation System</h1>
        <p className="subtitle">AI-Powered Resume Analyzer & Job Matcher</p>

        {!resumeData ? (
          <ResumeUpload onUpload={handleResumeUpload} loading={loading} />
        ) : (
          <div className="results-section">
            <button className="btn-reset" onClick={resetForm}>
              ← Upload Another Resume
            </button>

            <div className="results-grid">
              {atsScore && <ATSScore score={atsScore} />}
              {recommendations && (
                <RecommendationResults
                  recommendations={recommendations}
                  resumeData={resumeData}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
