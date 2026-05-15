import React, { useState, useRef } from 'react';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';
import { uploadLogFile } from '../services/api';
import './UploadLogs.css';

/**
 * UploadLogs - Upload and analyze log files
 */
const UploadLogs = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.name.endsWith('.log') || droppedFile.type.includes('text')) {
        setFile(droppedFile);
        setError(null);
      } else {
        setError('Please upload a valid log file (.log or text file)');
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.name.endsWith('.log') || selectedFile.type.includes('text')) {
        setFile(selectedFile);
        setError(null);
      } else {
        setError('Please upload a valid log file (.log or text file)');
      }
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const result = await uploadLogFile(file);

      if (result.success) {
        setResponse(result);
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        setError(result.error || 'Failed to upload and analyze file.');
      }
    } catch (err) {
      setError('Failed to upload file. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="container">
        <h1>Upload & Analyze Logs</h1>

        {!response ? (
          <div className="upload-section">
            {/* Drag & Drop Zone */}
            <div
              className={`drag-drop-zone ${dragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <p style={{ fontSize: '2rem', marginBottom: '1rem' }}>📤</p>
              <h2>Drag & drop your log file here</h2>
              <p>or click to select a file</p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".log,.txt"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <button
                className="btn btn-secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                Browse Files
              </button>
            </div>

            {/* File Info */}
            {file && (
              <div className="file-info">
                <div className="file-details">
                  <h3>{file.name}</h3>
                  <p>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setFile(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = '';
                    }
                  }}
                >
                  Clear
                </button>
              </div>
            )}

            {/* Error Alert */}
            {error && (
              <Alert
                type="error"
                title="Error"
                message={error}
                onClose={() => setError(null)}
              />
            )}

            {/* Upload Button */}
            {file && (
              <button
                className="btn btn-primary analyze-btn"
                onClick={handleUpload}
                disabled={loading}
              >
                {loading ? 'Analyzing...' : 'Analyze File'}
              </button>
            )}

            {loading && <LoadingSpinner message="Analyzing log file..." />}
          </div>
        ) : (
          /* Success Message */
          <div className="upload-section">
            <Alert
              type="success"
              title="Upload Successful!"
              message="Your log file has been uploaded and analyzed successfully."
            />

            <div className="analysis-results">
              <div className="result-card">
                <h3>File Information</h3>
                <div className="result-item">
                  <span className="label">File Name:</span>
                  <span className="value">{response.data.fileName}</span>
                </div>
                <div className="result-item">
                  <span className="label">File Size:</span>
                  <span className="value">{response.data.fileSize}</span>
                </div>
                <div className="result-item">
                  <span className="label">Total Lines:</span>
                  <span className="value">{response.data.lines.toLocaleString()}</span>
                </div>
                <div className="result-item">
                  <span className="label">Analysis Time:</span>
                  <span className="value">{response.data.analysisTime}</span>
                </div>
              </div>

              <div className="result-card">
                <h3>Analysis Summary</h3>
                <div className="result-item">
                  <span className="label">Total Requests:</span>
                  <span className="value success">{response.data.summary.totalRequests.toLocaleString()}</span>
                </div>
                <div className="result-item">
                  <span className="label">Suspicious IPs:</span>
                  <span className="value danger">{response.data.summary.suspiciousIPs}</span>
                </div>
                <div className="result-item">
                  <span className="label">Threat Score:</span>
                  <span className="value warning">{response.data.summary.threatScoreValue}/100</span>
                </div>
                <div className="result-item">
                  <span className="label">Normal Requests:</span>
                  <span className="value info">{response.data.summary.normalRequests.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="result-actions">
              <button className="btn btn-primary" onClick={() => window.location.href = '/results'}>
                View Detailed Results
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setResponse(null)}
              >
                Upload Another File
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadLogs;
