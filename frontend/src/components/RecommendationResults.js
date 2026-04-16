import React, { useState } from 'react';
import './RecommendationResults.css';

function RecommendationResults({ recommendations, resumeData }) {
  const [expandedJob, setExpandedJob] = useState(null);

  const toggleExpand = (idx) => {
    setExpandedJob(expandedJob === idx ? null : idx);
  };

  return (
    <div className="recommendations-container">
      <div className="skills-section">
        <h3>🔧 Extracted Skills</h3>
        <div className="skills-grid">
          {resumeData.skills && resumeData.skills.map((skill, idx) => (
            <span key={idx} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>

        <div className="resume-info">
          <p><span>Name:</span> {resumeData.name || 'Not found'}</p>
          <p><span>Email:</span> {resumeData.email || 'Not found'}</p>
          <p><span>Experience:</span> {resumeData.years_of_experience || 0} years</p>
        </div>
      </div>

      <div className="jobs-section">
        <h3>💼 Recommended Jobs</h3>
        <div className="jobs-list">
          {recommendations && recommendations.map((job, idx) => (
            <div key={idx} className="job-card">
              <div className="job-header" onClick={() => toggleExpand(idx)}>
                <div className="job-title-section">
                  <h4>{job.title}</h4>
                  <p className="company">{job.company}</p>
                </div>
                <div className="job-match-score">
                  <span className="match-percentage">{Math.round(job.match_score * 100)}%</span>
                  <span className="match-label">Match</span>
                </div>
              </div>

              {expandedJob === idx && (
                <div className="job-details">
                  <div className="detail-group">
                    <h5>Description</h5>
                    <p>{job.description || 'N/A'}</p>
                  </div>

                  <div className="detail-group">
                    <h5>Required Skills</h5>
                    <div className="skills-list">
                      {job.required_skills && job.required_skills.map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="detail-group">
                    <h5>Missing Skills</h5>
                    <div className="skills-list">
                      {job.missing_skills && job.missing_skills.length > 0 ? (
                        job.missing_skills.map((skill, i) => (
                          <span key={i} className="skill-tag missing">{skill}</span>
                        ))
                      ) : (
                        <p className="no-missing">All skills matched!</p>
                      )}
                    </div>
                  </div>

                  <div className="detail-group">
                    <h5>Salary Range</h5>
                    <p className="salary">{job.salary_range || 'Not specified'}</p>
                  </div>

                  <div className="detail-group">
                    <h5>Location</h5>
                    <p>{job.location || 'Remote'}</p>
                  </div>

                  <div className="detail-group">
                    <h5>Why This Match</h5>
                    <p className="reason">{job.match_reason || 'Good skill alignment'}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RecommendationResults;
