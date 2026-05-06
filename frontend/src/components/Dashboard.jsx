import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { ArrowLeft, CheckCircle, AlertCircle, XCircle, Zap } from 'lucide-react';
import './Dashboard.css';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = ({ result, onReset }) => {
  const { ats_score, score_breakdown, extracted_data, feedback, actionable_suggestions } = result;

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981'; // Green
    if (score >= 60) return '#f59e0b'; // Orange
    return '#ef4444'; // Red
  };

  const chartData = {
    datasets: [
      {
        data: [ats_score, 100 - ats_score],
        backgroundColor: [getScoreColor(ats_score), 'rgba(255, 255, 255, 0.1)'],
        borderWidth: 0,
        cutout: '80%',
        circumference: 360,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false },
    },
  };

  return (
    <div className="dashboard-container animate-fade-in">
      <button className="back-btn" onClick={onReset}>
        <ArrowLeft size={18} />
        Analyze Another Resume
      </button>

      <div className="dashboard-grid">
        {/* Main Score Card */}
        <div className="glass-card main-score-card">
          <h2>Overall ATS Score</h2>
          <div className="score-ring-container">
            <Doughnut data={chartData} options={chartOptions} />
            <div className="score-text">
              <span className="score-value" style={{ color: getScoreColor(ats_score) }}>{ats_score}</span>
              <span className="score-label">/ 100</span>
            </div>
          </div>
          <div className="score-breakdown">
            {Object.entries(score_breakdown).map(([key, value]) => (
              <div className="breakdown-item" key={key}>
                <span className="breakdown-label">{key.replace('_', ' ')}</span>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${value}%`, backgroundColor: getScoreColor(value) }}
                  ></div>
                </div>
                <span className="breakdown-value">{value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback Column */}
        <div className="feedback-column">
          
          <div className="glass-card feedback-card warning">
            <h3 className="card-title">
              <AlertCircle size={20} /> Areas to Improve
            </h3>
            <ul className="list">
              {feedback.missing_sections?.map((item, idx) => (
                <li key={idx}><strong>Missing Section:</strong> {item}</li>
              ))}
              {feedback.skill_gaps?.map((item, idx) => (
                <li key={idx}><strong>Skill Gap:</strong> {item}</li>
              ))}
              {feedback.keyword_gaps?.map((item, idx) => (
                <li key={idx}><strong>Missing Keyword:</strong> {item}</li>
              ))}
            </ul>
          </div>

          <div className="glass-card feedback-card suggestions">
            <h3 className="card-title">
              <Zap size={20} /> Actionable Suggestions
            </h3>
            <ul className="list">
              {actionable_suggestions?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Extracted Data Section */}
      <div className="glass-card extracted-data-card mt-4">
        <h2>Extracted Profile Data</h2>
        <div className="data-grid">
          <div className="data-section">
            <h4>Skills Found</h4>
            <div className="pill-container">
              {extracted_data.skills?.map((skill, idx) => (
                <span key={idx} className="pill pill-primary">{skill}</span>
              )) || "None found"}
            </div>
          </div>
          <div className="data-section">
            <h4>Keywords Matched</h4>
            <div className="pill-container">
              {extracted_data.keywords?.map((kw, idx) => (
                <span key={idx} className="pill pill-secondary">{kw}</span>
              )) || "None found"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
