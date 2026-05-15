# SmartLog AI - Setup & Troubleshooting Guide

## Quick Start (3 Steps)

### Step 1: Install Backend Dependencies
```bash
cd "c:\Users\P Bhavya Sri\OneDrive\Desktop\10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE"
pip install -r requirements.txt
```

### Step 2: Start Backend Server (Terminal 1)
```bash
python app.py
```

Expected output:
```
🚀 Starting SmartLog AI Backend Server...
📡 Server running on http://localhost:5000
🔌 CORS enabled for frontend communication
📁 Upload folder: ...
```

### Step 3: Start Frontend Server (Terminal 2)
```bash
cd smartlog-frontend
npm install  # First time only
npm start
```

Expected output:
```
Compiled successfully!
Local: http://localhost:3000
```

---

## 🐛 Troubleshooting

### Issue 1: ModuleNotFoundError - flask_cors

**Error:**
```
ModuleNotFoundError: No module named 'flask_cors'
```

**Solution:**
1. Ensure pip is using Python 3.8+
   ```bash
   python --version  # Should be 3.8 or higher
   ```

2. Install all backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. If still failing, install Flask-CORS manually:
   ```bash
   pip install Flask-CORS==4.0.0
   ```

4. Verify installation:
   ```bash
   python -c "import flask_cors; print('✓ Flask-CORS installed')"
   ```

5. Restart backend server:
   ```bash
   python app.py
   ```

---

### Issue 2: Frontend Shows "No Data Available"

**Symptoms:**
- Dashboard, Results, Visualizations pages show empty
- Only Settings and Upload pages work
- Browser console shows API errors

**Debug Steps:**

1. **Check Backend is Running:**
   - Open browser console (F12 → Console tab)
   - Look for `[API] Health check passed`
   - If you see "Backend not running", error, start the backend
   
   ```bash
   python app.py
   ```

2. **Check API Base URL:**
   - Browser → DevTools (F12) → Console
   - Type: `fetch('http://localhost:5000/api/health').then(r => r.json()).then(console.log)`
   - Should show `{status: 'ok', message: 'SmartLog AI backend is running'}`

3. **Upload a Test Log File:**
   - Go to "Upload & Analyze Logs" page
   - Upload a sample `.log` file
   - Check if analysis completes
   - Navigate to Dashboard - should show data

4 **Check Browser Console for Errors:**
   - Press F12 → Console tab
   - Look for error messages starting with `[API:Error]`
   - Check Network tab for failed API calls (404, 500, CORS errors)

---

### Issue 3: React Running on Wrong Port

**Symptoms:**
- Frontend starts on http://localhost:3001 instead of 3000
- API calls fail because base URL is set to 5000

**Solution:**
1. Kill any process on port 3000:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID [PID] /F
   
   # Or just use a different port
   PORT=3001 npm start
   ```

2. If using port 3001, update Flask CORS:
   - Edit `app.py`
   - Find `CORS(app)` 
   - Change to: `CORS(app, origins=["http://localhost:3001"])`
   - Restart backend

---

### Issue 4: CORS Errors

**Error in Console:**
```
Access to XMLHttpRequest from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Solution:**
1. Verify CORS is enabled in app.py (line 17):
   ```python
   from flask_cors import CORS
   app = Flask(__name__)
   CORS(app)  # This should be present
   ```

2. If custom port, update CORS configuration:
   ```python
   CORS(app, origins=["http://localhost:3000"])  # or 3001
   ```

3. Restart backend: `python app.py`

---

### Issue 5: Port 5000 Already in Use

**Error:**
```
OSError: [Errno 48] Address already in use
```

**Solution:**
1. Find and kill process using port 5000:
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID [PID] /F
   ```

2. Or start backend on different port:
   ```bash
   # Edit app.py, change port=5000 to port=8000
   python app.py
   ```

3. Update frontend API URL:
   - `smartlog-frontend/src/services/api.js`, line 12
   - Change: `const API_BASE_URL = 'http://localhost:8000/api'`

---

## Data Loading Workflow

After fixing backend/frontend issues, follow this workflow to verify everything works:

### 1. Upload Test Log File
- Go to `Upload & Analyze Logs` page
- Drag & drop or select a `.log` or `.txt` file
- Click "Analyze File"
- Wait for analysis to complete
- Should see file stats and summary

### 2. View Dashboard
- Click "Dashboard" in navigation
- Should see:
  - ✅ Total Requests (numeric value)
  - ✅ Suspicious IPs (numeric value)
  - ✅ Threat Level (color code: red=HIGH, orange=MEDIUM, green=LOW)
  - ✅ Safe Traffic % (numeric, not "Infinity%")
  - ✅ Chart with endpoint data

### 3. Check Analysis Results
- Click "Results" page
- Should see:
  - ✅ Table with IP addresses
  - ✅ Request counts for each IP
  - ✅ Threat scores as colored progress bars
  - ✅ Status badges (Suspicious/Warning/Normal)
  - ✅ Search and filter buttons working

### 4. Review Threat Insights
- Click "Threats" page
- Should see:
  - ✅ List of detected threats (or "No threats detected")
  - ✅ Threat severity badges (colors)
  - ✅ Affected endpoints listed
  - ✅ Recommendations shown

### 5. Check Visualizations
- Click "Visualizations" page
- Should see:
  - ✅ Traffic trend line chart
  - ✅ Heatmap table with endpoint times
  - ✅ IP distribution progress bars

---

## Browser Console Debugging

### Expected Log Output (all starting with [API])

**Successful flow:**
```
[API] Initializing API client with base URL: http://localhost:5000/api
[API] Health check → GET /health
[API:Response] /health → 200
[API] ✓ Health check passed, backend is running
[API] Uploading file → POST /analyze {fileName: "test.log", fileSize: "2.34 MB"}
[API] ✓ File upload successful: {fileName: "test.log", ...}
[API] Fetching dashboard data → GET /dashboard
[API] ✓ Dashboard data received: {summary: {...}, requestsPerEndpoint: [...]}
```

**Error flow:**
```
[API:Error] Backend not running or unreachable at http://localhost:5000/api
  → Make sure Flask server is running: python app.py
[API] ✗ File upload failed: ...
[API] ✗ Dashboard fetch failed: ..Failed to load dashboard data...
```

---

## Environment Variables

### Backend (app.py)
```python
# Port configuration (line ~475)
app.run(host='0.0.0.0', port=5000)  # Change 5000 to desired port

# Upload folder (line ~20)
UPLOAD_FOLDER = 'uploads'  # Change path if needed

# Max file size (line ~22)
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB
```

### Frontend (.env file)
Create `smartlog-frontend/.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api  # Must match backend URL
```

---

## File Structure

```
SmartLog AI/
├── app.py                          # Flask backend server
├── requirements.txt                 # Python dependencies
├── loganalyzer.py                  # Log parsing logic
├── threat_detection.py             # Threat scoring
├── utils.py                        # Report generation
├── visualization.py                # Chart data formatting
├── smartlog-frontend/              # React frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.js        # Summary statistics
│   │   │   ├── UploadLogs.js       # File upload
│   │   │   ├── Results.js          # IP analysis table
│   │   │   ├── ThreatInsights.js   # Detected threats
│   │   │   ├── Visualizations.js   # Charts & heatmaps
│   │   │   └── Settings.js         # Configuration
│   │   ├── services/
│   │   │   └── api.js              # API calls (key file for debugging!)
│   │   └── components/
│   │       ├── Alert.js
│   │       ├── LoadingSpinner.js
│   │       └── Navbar.js
│   └── package.json
└── SETUP_GUIDE.md                  # This file
```

---

## Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `ModuleNotFoundError: flask_cors` | Dependency not installed | `pip install Flask-CORS==4.0.0` |
| `OSError: Address already in use` | Port 5000 already taken | Kill process or change port |
| `CORS policy: no 'access-control-allow-origin'` | CORS not enabled | Verify `CORS(app)` in app.py |
| Dashboard shows "Infinity%" | Division by zero | Fix: Already patched in code |
| "No Data Available" on all pages | No logs analyzed yet | Upload test log file |
| API calls return empty arrays | Correct behavior when no data | Expected after upload |
| Settings page has unused 'Toggle2' | Unused import/variable | Already removed |
| React on port 3001 instead of 3000 | Port conflict | Use PORT=3000 npm start |

---

## Performance Notes

- Small log files (<5MB): <2 seconds to analyze
- Large log files (10-50MB): 5-30 seconds depending on lines
- Dashboard loads <1 second (cached data)
- Frontend API timeout: 30 seconds
- Browser refresh clears all state (re-upload file)

---

## Next Steps

1. ✅ Install dependencies: `pip install -r requirements.txt`
2. ✅ Start backend: `python app.py`
3. ✅ Start frontend: `cd smartlog-frontend && npm start`
4. ✅ Upload test log file
5. ✅ Navigate pages and verify data displays
6. ✅ Check browser console (F12) for any errors
7. ✅ If errors, follow troubleshooting guide above

---

## Support

Check browser console logs with `[API]` prefix for detailed error messages and debugging information.
