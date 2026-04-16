import React from 'react';
import './ATSScore.css';

function ATSScore({ score }) {
  const getScoreColor = (value) => {
    if (value >= 80) return '#4caf50';
    if (value >= 60) return '#ff9800';
    return '#f44336';
  };

  const getScoreFeedback = (value) => {
    if (value >= 80) return 'Excellent ATS Score!';
    if (value >= 60) return 'Good - Room for Improvement';
    return 'Needs Improvement';
  };

  const scoreColor = getScoreColor(score.overall_score);

  return (
    <div className="ats-container">
      <div className="ats-card">
        <h3>📊 ATS Score</h3>
        
        <div className="score-display">
          <svg viewBox="0 0 100 100" className="circular-progress">
            <circle cx="50" cy="50" r="45" className="progress-bg" />
            <circle
              cx="50"
              cy="50"
              r="45"
              className="progress-bar"
              style={{
                strokeDasharray: `${(score.overall_score / 100) * 283} 283`,
                stroke: scoreColor,
              }}
            />
            <text x="50" y="55" className="score-text">
              {score.overall_score}%
            </text>
          </svg>
        </div>

        <div className="feedback" style={{ borderLeftColor: scoreColor }}>
          <p className="feedback-text">{getScoreFeedback(score.overall_score)}</p>
        </div>

        <div className="score-details">
          <div className="detail-item">
            <span className="detail-label">Format Score:</span>
            <span className="detail-value">{score.format_score}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Content Score:</span>
            <span className="detail-value">{score.content_score}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Keyword Score:</span>
            <span className="detail-value">{score.keyword_score}%</span>
          </div>
        </div>

        <div className="suggestions">
          <h4>💡 Suggestions:</h4>
          <ul>
            {score.suggestions && score.suggestions.map((suggestion, idx) => (
              <li key={idx}>{suggestion}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ATSScore;
