import React, { useRef } from 'react';
import './ResumeUpload.css';

function ResumeUpload({ onUpload, loading }) {
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type === 'application/pdf' || file.type === 'text/plain') {
        onUpload(file);
      } else {
        alert('Please upload a PDF or TXT file');
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) {
      if (file.type === 'application/pdf' || file.type === 'text/plain') {
        onUpload(file);
      } else {
        alert('Please upload a PDF or TXT file');
      }
    }
  };

  return (
    <div className="upload-container">
      <div
        className="upload-box"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="upload-content">
          <div className="upload-icon">📄</div>
          <h2>Upload Your Resume</h2>
          <p>Drag and drop your resume here or click to select</p>
          <p className="supported">Supported formats: PDF, TXT</p>
          <button
            className="btn-upload"
            onClick={() => fileInputRef.current.click()}
            disabled={loading}
          >
            {loading ? 'Analyzing...' : 'Select File'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt"
            onChange={handleFileSelect}
            disabled={loading}
            style={{ display: 'none' }}
          />
        </div>
        {loading && <div className="loader"></div>}
      </div>

      <div className="features">
        <h3>Features</h3>
        <ul>
          <li>✓ AI-powered resume analysis</li>
          <li>✓ Skill extraction from resume</li>
          <li>✓ Job recommendations based on skills</li>
          <li>✓ ATS score prediction</li>
          <li>✓ Improvement suggestions</li>
          <li>✓ Job description comparison</li>
        </ul>
      </div>
    </div>
  );
}

export default ResumeUpload;
