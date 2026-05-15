import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Import Pages
import Dashboard from './pages/Dashboard';
import UploadLogs from './pages/UploadLogs';
import Results from './pages/Results';
import ThreatInsights from './pages/ThreatInsights';
import Settings from './pages/Settings';

// Import Global Styles
import './styles/global.css';

/**
 * Main App Component
 * Handles routing and navigation
 */
function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<UploadLogs />} />
            <Route path="/results" element={<Results />} />
            <Route path="/threats" element={<ThreatInsights />} />
            <Route path="/settings" element={<Settings />} />
            {/* Redirect unknown routes to dashboard */}
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
