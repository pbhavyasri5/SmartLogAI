# SmartLog AI - Quick Reference Card

## 🚀 Quick Start (Copy & Paste)

### Terminal 1 - Backend
```bash
cd "c:\Users\P Bhavya Sri\OneDrive\Desktop\10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE"
pip install -r requirements.txt
python app.py
```

**Expected:** `Server running on http://localhost:5000`

### Terminal 2 - Frontend
```bash
cd smartlog-frontend
npm start
```

**Expected:** Browser opens `http://localhost:3000`

---

## 🐛 Common Errors & Quick Fixes

### Error: ModuleNotFoundError: flask_cors
```bash
pip install Flask-CORS==4.0.0
python app.py
```

### Error: Port 5000 already in use
```bash
# Kill process
netstat -ano | findstr :5000
taskkill /PID [PID_NUMBER] /F
```

### Error: "No data in Dashboard"
1. Open "Upload & Analyze Logs"
2. Upload a `.log` file
3. Go back to Dashboard
4. Data should appear

### Error: "CORS policy blocked"
✓ Already fixed in app.py - CORS is enabled

### Error: Frontend runs on 3001 not 3000
- Port 3000 is taken
- API still connects correctly
- No action needed (API uses 5000)

---

## 🔍 Browser Console Debugging

**Open:** Press `F12` → "Console" tab

**Look for:**
- `[API] ✓` = Success messages
- `[API] ✗` = Error messages
- `[API:Error]` = Detailed errors

**Copy & paste to test:**
```javascript
fetch('http://localhost:5000/api/health').then(r => r.json()).then(console.log)
```

Should see: `{status: 'ok', message: '...'}`

---

## ✅ Verification Checklist

| Step | Command | Expected |
|------|---------|----------|
| Python OK | `python --version` | Python 3.8+ |
| Dependencies | `pip install -r requirements.txt` | No errors |
| Flask-CORS | `python -c "import flask_cors; print('OK')"` | OK printed |
| Backend | `python app.py` | "Server running on..." |
| Frontend | `npm start` | Browser opens localhost:3000 |
| API Health | Browser console: `fetch(` (see above) | `{status: 'ok'}` |

---

## 📱 Testing Workflow

1. Backend running (`python app.py`)
2. Frontend running (`npm start`)
3. Upload log file (Upload page)
4. Check Dashboard (should show stats)
5. Check Results (should show IPs)
6. Check Threats (should show threats or "No threats")
7. Check Visualizations (should show charts)

**If stuck:** Open console (F12) → look for `[API:Error]` messages

---

## 🔧 Configuration

### Change Backend Port
Edit `app.py` line ~475:
```python
app.run(host='0.0.0.0', port=8000)  # Change 5000 to 8000
```

### Change Frontend API URL
Edit `smartlog-frontend/src/services/api.js` line 12:
```javascript
const API_BASE_URL = 'http://localhost:8000/api';  // Match backend port
```

---

## 📂 Important Files

| File | Purpose | If Broken |
|------|---------|-----------|
| `app.py` | Flask server | Backend won't start |
| `requirements.txt` | Dependencies | Install: `pip install -r requirements.txt` |
| `smartlog-frontend/src/services/api.js` | API calls | Frontend can't reach backend |
| `smartlog-frontend/src/pages/*.js` | Pages/UI | Specific page doesn't work |

---

## 🆘 Emergency Debug

Copy console output and look for:
```
[API] Initializing API client with base URL: http://localhost:5000/api
```

If NOT seeing this:
1. Backend might not be running
2. Frontend might have errors
3. Check: `python app.py` working?

If seeing:
```
[API:Error] Backend not running or unreachable at http://localhost:5000/api
```

Then backend is definitely not running. Start it:
```bash
python app.py
```

---

## 📞 When You're Stuck

1. **Check Backend Console:**
   - Is `python app.py` running?
   - No errors?
   - Shows "Server running on..."?

2. **Check Frontend Console (F12):**
   - Look for `[API]` messages
   - Any `[API:Error]` messages?
   - Copy exact message

3. **Check Network Tab (F12 → Network):**
   - Try uploading file or going to Dashboard
   - Any failed requests (404, 500)?
   - Click failed request to see why

4. **Restart Everything:**
   - Ctrl+C in both terminals
   - Close frontend window
   - Start backend: `python app.py`
   - Start frontend: `npm start`

---

## ⚡ Pro Tips

- **Console logging:** Browser console has `[API]` prefixed messages
- **Error messages:** They're detailed and indicate exactly what's wrong
- **Port conflicts:** Check with `netstat -ano | findstr :[PORT]`
- **Fresh start:** `npm install` in smartlog-frontend if weird errors  
- **Reload page:** `Ctrl+R` after changes
- **Clear cache:** `Ctrl+Shift+Delete` then close/reopen browser

---

**For full setup & troubleshooting, see: SETUP_GUIDE.md & DEBUG_FIXES_SUMMARY.md**
