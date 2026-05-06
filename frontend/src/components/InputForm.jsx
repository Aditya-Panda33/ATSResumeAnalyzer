import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File as FileIcon, X } from 'lucide-react';
import './InputForm.css';

const InputForm = ({ onAnalyze, isLoading }) => {
  const [experienceLevel, setExperienceLevel] = useState('Fresher');
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [file, setFile] = useState(null);

  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file || !jobRole) return;

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('experience_level', experienceLevel);
    formData.append('job_role', jobRole);
    if (experienceLevel === 'Experienced' && yearsOfExperience) {
      formData.append('years_of_experience', yearsOfExperience);
    }

    onAnalyze(formData);
  };

  return (
    <div className="glass-card animate-fade-in input-form-container">
      {isLoading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <h2>Analyzing your resume...</h2>
          <p>Our AI is evaluating your profile against the {jobRole} role.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="form-content">
          <div className="form-group">
            <label className="label">Target Job Role</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Full Stack Developer, Data Scientist" 
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group flex-1">
              <label className="label">Experience Level</label>
              <div className="toggle-group">
                <button 
                  type="button" 
                  className={`toggle-btn ${experienceLevel === 'Fresher' ? 'active' : ''}`}
                  onClick={() => setExperienceLevel('Fresher')}
                >
                  Fresher
                </button>
                <button 
                  type="button" 
                  className={`toggle-btn ${experienceLevel === 'Experienced' ? 'active' : ''}`}
                  onClick={() => setExperienceLevel('Experienced')}
                >
                  Experienced
                </button>
              </div>
            </div>

            {experienceLevel === 'Experienced' && (
              <div className="form-group flex-1 animate-fade-in">
                <label className="label">Years of Experience</label>
                <input 
                  type="number" 
                  min="1" max="50"
                  className="input-field" 
                  placeholder="e.g. 3" 
                  value={yearsOfExperience}
                  onChange={(e) => setYearsOfExperience(e.target.value)}
                  required
                />
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="label">Upload Resume (PDF / DOCX)</label>
            {!file ? (
              <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
                <input {...getInputProps()} />
                <UploadCloud className="dropzone-icon" />
                <p>{isDragActive ? "Drop your resume here..." : "Drag & drop your resume here, or click to select"}</p>
              </div>
            ) : (
              <div className="file-preview">
                <FileIcon className="file-icon" />
                <span className="file-name">{file.name}</span>
                <button type="button" className="remove-btn" onClick={() => setFile(null)}>
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          <button 
            type="submit" 
            className="btn-primary submit-btn" 
            disabled={!file || !jobRole || (experienceLevel === 'Experienced' && !yearsOfExperience)}
          >
            Analyze Resume
          </button>
        </form>
      )}
    </div>
  );
};

export default InputForm;
