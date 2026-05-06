import React, { useState } from 'react';
import axios from 'axios';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async (formData) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('http://localhost:8000/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (err) {
      console.error('Error analyzing resume:', err);
      setError(
        err.response?.data?.detail || 
        'An error occurred while analyzing the resume. Make sure the backend is running and the API key is valid.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="app-container">
      <header className="header animate-fade-in">
        <h1>ATS Resume Analyzer</h1>
        <p>Optimize your resume with AI-powered insights</p>
      </header>

      <main>
        {error && (
          <div className="glass-card animate-fade-in" style={{ borderColor: 'var(--error)', marginBottom: '24px' }}>
            <h3 style={{ color: 'var(--error)', marginBottom: '8px' }}>Analysis Failed</h3>
            <p>{error}</p>
          </div>
        )}

        {!result ? (
          <InputForm onAnalyze={handleAnalyze} isLoading={loading} />
        ) : (
          <Dashboard result={result} onReset={handleReset} />
        )}
      </main>
    </div>
  );
}

export default App;
