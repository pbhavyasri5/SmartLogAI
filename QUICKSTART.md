# SmartLog AI - Quick Start (30 seconds)

## 🚀 TL;DR - Get Running in 3 Steps

### Terminal 1: Backend
```bash
cd "path/to/10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE"
pip install -r requirements.txt
python app.py
```
✅ Backend running on `http://localhost:5000`

### Terminal 2: Frontend  
```bash
cd "path/to/10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE\smartlog-frontend"
npm install
npm start
```
✅ Frontend running on `http://localhost:3000`

### Browser
1. Open `http://localhost:3000`
2. Click **Upload**
3. Select any `.log` file
4. View results in Dashboard & Results pages

---

## 📝 Test Log File (Optional)

Create `test.log` with this content:
```
192.168.1.10 - - [24/Mar/2024:10:30:45 +0000] "POST /login HTTP/1.1" 401 -
10.0.0.45 - - [24/Mar/2024:10:30:46 +0000] "GET /api/users HTTP/1.1" 200 -
192.168.1.10 - - [24/Mar/2024:10:30:47 +0000] "POST /login HTTP/1.1" 401 -
172.16.0.22 - - [24/Mar/2024:10:30:48 +0000] "GET /admin HTTP/1.1" 403 -
192.168.1.10 - - [24/Mar/2024:10:30:49 +0000] "POST /login HTTP/1.1" 401 -
203.0.113.5 - - [24/Mar/2024:10:30:50 +0000] "GET /api/search?q=test HTTP/1.1" 200 -
```

Upload this file and see analysis results!

---

## 🔍 What Just Happened

- **Backend** (`app.py`): Parses log file, detects threats, generates insights
- **Frontend** (`smartlog-frontend`): Displays results in beautiful dashboard
- **API** (`api.js`): Real HTTP calls to backend (no more mocks!)

---

## ⚠️ If Something Fails

| Issue | Solution |
|-------|----------|
| Backend won't start | `pip install -r requirements.txt` then `python app.py` |
| Port 5000 in use | Stop other app or `python app.py` restarts automatically |
| Frontend won't load | `npm install` then `npm start` in smartlog-frontend folder |
| File upload fails | Check file is `.log` or `.txt`, < 50MB, correct format |
| No data showing | Upload log file first, then go to Dashboard/Results |

---

See `INTEGRATION_GUIDE.md` for complete documentation.
