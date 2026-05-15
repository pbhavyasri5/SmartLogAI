# 🎯 SmartLog AI Frontend - Quick Reference

## ⚡ 30-Second Setup

```bash
cd smartlog-frontend
npm install
npm start
```

✅ Opens at `http://localhost:3000`

---

## 🗺️ Navigation

| Page | URL | Purpose |
|------|-----|---------|
| Dashboard | `/` | Overview & charts |
| Upload | `/upload` | File upload |
| Results | `/results` | IP analysis |
| Threats | `/threats` | Threat details |
| Visuals | `/visualizations` | Charts & heatmaps |
| Settings | `/settings` | Configuration |

---

## 🎨 Colors

```
🔴 Danger (Threat):  #ef4444
🟡 Warning:          #f59e0b
🟢 Success (Safe):   #10b981
🔵 Info:             #3b82f6
⚫ Dark BG:          #0f1419
```

---

## 📁 Key Files

| Path | Purpose |
|------|---------|
| `src/components/` | Reusable UI parts |
| `src/pages/` | Full pages |
| `src/services/api.js` | API calls |
| `src/utils/mockData.js` | Dummy data |
| `src/styles/global.css` | Theming |

---

## 💻 Common Commands

```bash
npm start        # Run dev server
npm run build    # Production build
npm test         # Run tests
npm install      # Install deps
npm list         # See packages
```

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 taken | `PORT=3001 npm start` |
| Modules error | `rm -rf node_modules && npm install` |
| Blank page | Check F12 console for errors |

---

## 📦 What's Installed

- React 18
- React Router 6
- Recharts
- Axios
- Lucide Icons

---

## 🔌 To Add Backend

1. Update `REACT_APP_API_URL` in `.env`
2. Replace mock calls in `src/services/api.js`
3. Restart server

---

## 🎯 Page Components

### Dashboard - `src/pages/Dashboard.js`
- Summary cards (requests, suspicious IPs, threat score)
- Bar chart (endpoint requests)
- Line chart (traffic trend)

### Upload - `src/pages/UploadLogs.js`
- Drag & drop upload
- File analysis
- Results display

### Results - `src/pages/Results.js`
- Data table with IPs
- Search & filter
- Block/whitelist actions

### Threats - `src/pages/ThreatInsights.js`
- Expandable threat cards
- Severity colors
- Recommendations

### Visualizations - `src/pages/Visualizations.js`
- Heatmaps
- Pie charts
- Distribution tables

---

## 🎓 File Patterns

### New Component
```javascript
import React from 'react';
import './ComponentName.css';

const ComponentName = () => {
  return <div className="component-name"></div>;
};

export default ComponentName;
```

### New Page
```javascript
import React, { useState, useEffect } from 'react';
import { getData } from '../services/api';
import './PageName.css';

const PageName = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetchData();
  }, []);
  
  const fetchData = async () => {
    const res = await getData();
    setData(res.data);
  };
  
  return <div className="page-name"></div>;
};

export default PageName;
```

---

## 📊 Mock Data Structure

```javascript
{
  success: true,
  data: {
    // Actual data here
  }
}
```

---

## 🔒 Security Notes

- All calls use HTTPS (set in production)
- No sensitive data in localStorage
- Input validation on forms
- Error handling on API calls

---

## 📱 Mobile Testing

Press F12 in browser → Toggle device toolbar
- Desktop: 1024px+
- Tablet: 768-1024px
- Mobile: 480-768px
- Small: <480px

---

## 🌈 Customize Theme

Edit `src/styles/global.css`:

```css
:root {
  --bg-primary: #0f1419;      /* Main background */
  --text-primary: #e1e8ed;    /* Main text */
  --success: #10b981;         /* Safe/green */
  --danger: #ef4444;          /* Threat/red */
  --warning: #f59e0b;         /* Warning/yellow */
  --info: #3b82f6;            /* Info/blue */
}
```

---

## 🧪 Test Checklist

- [ ] All pages load
- [ ] Charts render
- [ ] Search works
- [ ] Filters work
- [ ] File upload works
- [ ] Mobile responsive
- [ ] No console errors

---

## 📚 Documentation Files

| File | Content |
|------|---------|
| `README.md` | Overview & features |
| `INSTALLATION.md` | Setup steps |
| `ARCHITECTURE.md` | Technical details |
| `PROJECT_SUMMARY.md` | What was created |
| This file | Quick reference |

---

## 🚀 Deploy to Production

### Netlify
```bash
npm run build
# Drag build/ folder to Netlify
```

### Vercel
```bash
npm run build
# Connect GitHub repo to Vercel
```

### Custom Server
```bash
npm run build
npm install -g serve
serve -s build
```

---

## 🆘 Error Messages

| Error | Fix |
|-------|-----|
| `npm not found` | Install Node.js |
| `Port in use` | Change PORT |
| `Module not found` | `npm install` |
| `CORS error` | Backend header issue |

---

## 💡 Pro Tips

1. Use React DevTools extension (F12)
2. Check Console (F12) for errors
3. Network tab (F12) shows API calls
4. Mock data has realistic delays
5. All timestamps are local time

---

## 🎯 Next: Backend Integration

When your Flask/FastAPI backend is ready:

1. **API Endpoints Needed** (in `src/services/api.js`):
   - `GET /dashboard` - Stats data
   - `POST /logs/upload` - File upload
   - `GET /analysis/results` - IP data
   - `GET /threats/insights` - Threat data
   - etc.

2. **Update `.env`**:
   ```
   REACT_APP_API_URL=http://your-backend:5000/api
   ```

3. **Replace mock calls** with real API calls

---

## 📊 API Response Format

Expected format:
```json
{
  "success": true,
  "data": {
    // Your actual data
  }
}
```

---

## 🎉 You're All Set!

Everything is ready. Start with:
```bash
npm install && npm start
```

Enjoy! 🚀

---

**Quick Links**:
- React Docs: https://react.dev/
- React Router: https://reactrouter.com/
- Recharts: https://recharts.org/
- Axios: https://axios-http.com/

---

*Last Updated: March 2024*
