# SmartLog AI - Complete Integration Guide

## 🎯 Overview

This document provides step-by-step instructions for running the complete **SmartLog AI** system with both:
- **Python Backend** (Flask API)
- **React Frontend** (Web Dashboard)

---

## 📋 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend (Port 3000)                │
│  Dashboard | Upload | Results | Threats | Visualizations   │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP Requests
                     ↓
┌─────────────────────────────────────────────────────────────┐
│            Flask Backend API (Port 5000)                    │
│                                                              │
│  POST /api/analyze          → File upload & analysis        │
│  GET /api/dashboard         → Summary statistics            │
│  GET /api/analysis/results  → IP threat data               │
│  GET /api/threats/insights  → Detected threats             │
│  GET /api/visualizations/data → Chart data                │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ↓
         ┌─────────────────────────────┐
         │  Python Analysis Modules    │
         │  - loganalyzer.py           │
         │  - threat_detection.py      │
         │  - utils.py                 │
         └─────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+** installed
- **Node.js 16+** and **npm** installed
- **Git** (optional, for version control)

### Required Dependencies

All dependencies are listed in their respective files:
- Backend: `requirements.txt`
- Frontend: `smartlog-frontend/package.json`

---

## 📦 Step 1: Setup Python Backend

### 1.1 Install Python Dependencies

```bash
# Navigate to backend directory (root of the project)
cd "path/to/10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE"

# Install all Python packages
pip install -r requirements.txt
```

Key packages installed:
- `Flask==3.0.0` - Web framework
- `Flask-CORS==4.0.0` - Enable cross-origin requests
- `numpy==1.24.3` - Numerical computations
- `scipy==1.10.1` - Statistical analysis
- `plotly==5.18.0` - Visualizations
- `requests==2.31.0` - HTTP requests

### 1.2 Verify Installation

```bash
python -c "import flask; print(f'Flask {flask.__version__} installed')"
```

---

## 🖥️ Step 2: Start Python Backend Server

### 2.1 Run Flask Application

```bash
# From the project root directory
python app.py
```

**Expected Output:**
```
🚀 Starting SmartLog AI Backend Server...
📡 Server running on http://localhost:5000
🔌 CORS enabled for frontend communication
📁 Upload folder: C:\...uploads
 * Running on http://0.0.0.0:5000
 * Press CTRL+C to quit
```

### 2.2 Verify Backend is Running

Test the health endpoint:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status": "ok", "message": "SmartLog AI backend is running"}
```

**✅ Backend is now running and ready to receive requests**

---

## 🎨 Step 3: Setup React Frontend

### 3.1 Install Frontend Dependencies

Open a **NEW terminal window** (keep backend running) and run:

```bash
# Navigate to frontend directory
cd "path/to/10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE\smartlog-frontend"

# Install npm dependencies
npm install
```

This will install:
- React 18
- React Router v6
- Axios (HTTP client)
- Recharts (charting library)
- And other utilities

### 3.2 Verify Installation

```bash
npm list react react-router-dom axios
```

---

## 🚀 Step 4: Start React Frontend

```bash
# From smartlog-frontend directory
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view smartlog-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
```

Automatically opens: `http://localhost:3000`

**✅ Frontend is now running**

---

## 🔄 Step 5: Testing the Integration

### 5.1 Verify Connection

1. Open frontend: `http://localhost:3000`
2. Navigate to **Dashboard** page
3. Check if it loads (may show empty data initially)

### 5.2 Upload a Log File

1. Click **Upload** in navbar
2. Select a `.log` or `.txt` file to upload
   - Use the sample log file if available
   - Or create one with this format:
   ```
   192.168.1.10 - - [24/Mar/2024:10:30:45 +0000] "POST /login HTTP/1.1" 401 -
   10.0.0.45 - - [24/Mar/2024:10:30:46 +0000] "GET /api/users HTTP/1.1" 200 -
   172.16.0.22 - - [24/Mar/2024:10:30:47 +0000] "GET /admin HTTP/1.1" 403 -
   ```

3. Click **Upload** button
4. Wait for analysis to complete (shows loading spinner)

### 5.3 View Results

After upload completes, navigate to:

1. **Dashboard** - Shows:
   - Total Requests
   - Suspicious IPs detected
   - Threat Level & Score
   - Requests per Endpoint chart

2. **Results** - Shows:
   - Table of all IPs analyzed
   - Request counts
   - Threat scores
   - Status (SUSPICIOUS, WARNING, NORMAL)
   - Search and filter capabilities

3. **Threats** (if threats detected) - Shows:
   - Critical threats
   - Threat descriptions
   - Affected endpoints
   - Recommendations

4. **Visualizations** - Shows:
   - Traffic Trend LineChart
   - Endpoint Heatmap
   - IP Geographic Distribution

---

## 🔧 Configuration

### Backend Configuration (`app.py`)

Key settings in `app.py`:
```python
# Port configuration
app.run(host='0.0.0.0', port=5000)

# File upload settings
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB limit
ALLOWED_EXTENSIONS = {'log', 'txt'}

# CORS enabled for all origins
CORS(app)
```

### Frontend Configuration (`smartlog-frontend/.env`)

Optional: Create `.env` file to override API URL:
```
REACT_APP_API_URL=http://localhost:5000/api
```

If not set, defaults to `http://localhost:5000/api`

---

## 📡 API Endpoints Reference

### Health Check
```
GET /api/health
```
Response: `{ "status": "ok", "message": "..." }`

### File Upload & Analysis
```
POST /api/analyze
Content-Type: multipart/form-data
Body: { "file": <binary log file> }
```
Response:
```json
{
  "success": true,
  "message": "File analyzed successfully",
  "data": {
    "filename": "...",
    "fileSize": "...",
    "lines": 1000,
    "summary": {
      "totalRequests": 45782,
      "suspiciousIPs": 23,
      "threatScoreValue": 78,
      "normalRequests": 44920
    }
  }
}
```

### Dashboard Data
```
GET /api/dashboard
```
Response:
```json
{
  "success": true,
  "data": {
    "summary": { /* stats */ },
    "requestsPerEndpoint": [ /* array */ ]
  }
}
```

### Analysis Results
```
GET /api/analysis/results
Query Params: ?ip=<ip>&status=<status>
```
Response: Array of IP analysis objects

### Threat Insights
```
GET /api/threats/insights
```
Response:
```json
{
  "success": true,
  "data": {
    "threats": [ /* array of threats */ ]
  }
}
```

### Visualizations
```
GET /api/visualizations/data
```
Response:
```json
{
  "success": true,
  "data": {
    "trafficTrend": [ /* chart data */ ],
    "endpointHeatmap": [ /* heatmap data */ ],
    "ipDistribution": [ /* distribution data */ ]
  }
}
```

---

## 🐛 Troubleshooting

### Problem: "Backend not reachable"

**Solution:**
1. Verify Flask is running on port 5000
2. Check no other app is using port 5000
3. Verify firewall allows localhost:5000

```bash
# Test connection
curl http://localhost:5000/api/health
```

### Problem: File upload fails

**Solution:**
1. Check file extension is `.log` or `.txt`
2. File size < 50MB
3. Check file format matches expected log pattern
4. Review backend console for error messages

### Problem: "Port 3000 already in use"

**Solution:**
```bash
# On Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess
# Kill process: Stop-Process -Id <PID> -Force

# On macOS/Linux
lsof -i :3000
# Kill: kill -9 <PID>
```

### Problem: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

## 📊 Data Flow Example

```
1. User uploads log file
   └─> Frontend sends POST /api/analyze
       └─> Backend receives file
           └─> LogAnalyzer parses log entries
           └─> ThreatDetector analyzes threats
           └─> Returns summary stats
       └─> Frontend shows success message

2. User navigates to Dashboard
   └─> Frontend sends GET /api/dashboard
       └─> Backend returns cached analysis data
       └─> Frontend renders charts and stats

3. User views Analysis Results
   └─> Frontend sends GET /api/analysis/results
       └─> Backend formats IP threat data
       └─> Frontend displays table with filtering

4. User views Threats
   └─> Frontend sends GET /api/threats/insights
       └─> Backend extracts threat information
       └─> Frontend shows threat cards

5. User views Visualizations
   └─> Frontend sends GET /api/visualizations/data
       └─> Backend formats chart data
       └─> Frontend renders LineChart, Heatmap, Distribution
```

---

## 🔐 Security Considerations

### Current Implementation
- CORS enabled for all origins (suitable for development)
- File upload limited to 50MB
- Allowed file extensions: `.log`, `.txt`

### For Production
1. Restrict CORS to specific domains
2. Add authentication/authorization
3. Implement rate limiting
4. Add input validation
5. Use HTTPS
6. Implement logging and monitoring

---

## 📝 File Structure

```
SmartLog AI/
├── app.py                          # Flask API server
├── requirements.txt                # Python dependencies
├── loganalyzer.py                  # Log parsing module
├── threat_detection.py             # Threat detection module
├── visualization.py                # Visualization module
├── utils.py                        # Utility functions
│
└── smartlog-frontend/              # React frontend
    ├── package.json
    ├── public/
    └── src/
        ├── App.js
        ├── index.js
        ├── pages/
        │   ├── Dashboard.js
        │   ├── UploadLogs.js
        │   ├── Results.js
        │   ├── ThreatInsights.js
        │   ├── Visualizations.js
        │   └── Settings.js
        ├── components/
        │   ├── Navbar.js
        │   ├── Alert.js
        │   └── LoadingSpinner.js
        ├── services/
        │   └── api.js              # API integration (NOW USING REAL ENDPOINTS)
        ├── utils/
        │   └── mockData.js
        └── styles/
            └── global.css
```

---

## ✨ Key Features Enabled by Integration

✅ **Real File Upload Processing**
✅ **Live Threat Analysis**
✅ **Dynamic Dashboard Statistics**
✅ **IP Threat Scoring**
✅ **Threat Detection Insights**
✅ **Traffic Visualization**
✅ **Endpoint Analysis**
✅ **Geographic IP Distribution**

---

## 🎓 Development Workflow

### During Development

1. **Terminal 1** - Backend
   ```bash
   cd "10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE"
   python app.py
   ```

2. **Terminal 2** - Frontend
   ```bash
   cd "10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE\smartlog-frontend"
   npm start
   ```

3. **Browser** - Test at `http://localhost:3000`

### Making Changes

- **Backend changes**: Restart `python app.py`
- **Frontend changes**: Auto-reloads (npm start watches files)
- **API schema changes**: Update both backend and frontend

---

## 📚 Additional Resources

- Flask Documentation: https://flask.palletsprojects.com/
- React Documentation: https://react.dev/
- Axios Documentation: https://axios-http.com/
- Recharts Documentation: https://recharts.org/

---

## 🤝 Support

For issues or questions:
1. Check terminal output for error messages
2. Review troubleshooting section above
3. Verify both services are running on correct ports
4. Check firewall/antivirus settings

---

## 📄 License & Notes

This is an integrated system combining:
- Python log analysis backend
- React modern frontend
- Flask REST API layer

All components work together to provide real-time log analysis and threat detection.

**Happy analyzing! 🔍**
