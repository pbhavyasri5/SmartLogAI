# SmartLog AI Frontend - Installation Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 14 or higher) - [Download](https://nodejs.org/)
- **npm** (usually comes with Node.js) or **yarn**
- **Git** (optional, for version control)

### Verify Installation

```bash
node --version   # Should be v14.0.0 or higher
npm --version    # Should be 6.0.0 or higher
```

---

## 🚀 Getting Started

### Step 1: Navigate to the Project Directory

```bash
cd "c:\Users\P Bhavya Sri\OneDrive\Desktop\10.AI POWERED SERVER LOG MANAGEMENT SOFTWARE\smartlog-frontend"
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`:
- React and React DOM
- React Router
- Axios
- Recharts
- Lucide React
- React Scripts

⏱️ **First installation may take 2-5 minutes**

### Step 3: Configure Environment (Optional)

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` to customize settings (optional - defaults are suitable for development):

```
REACT_APP_API_URL=http://localhost:5000/api
PORT=3000
```

### Step 4: Start the Development Server

```bash
npm start
```

✅ The application will open automatically in your default browser at:
```
http://localhost:3000
```

If it doesn't open automatically, manually visit `http://localhost:3000`

---

## 📦 What Gets Installed

The npm installation includes:

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | Core UI framework |
| react-dom | ^18.2.0 | React rendering |
| react-router-dom | ^6.16.0 | Client-side routing |
| axios | ^1.5.0 | HTTP requests |
| recharts | ^2.10.0 | Charts & visualizations |
| lucide-react | ^0.263.0 | Icons |
| react-scripts | ^5.0.1 | Build tools |

---

## 🏃 Running the Application

### Development Mode (with Hot Reload)

```bash
npm start
```

- Automatically reloads when you save file changes
- Opens DevTools Console for debugging
- Perfect for development

### Production Build

```bash
npm run build
```

Creates optimized build in `build/` folder:
- Minified code
- Optimized assets
- Ready for deployment

---

## 🎯 Accessing Different Pages

Once the app is running, navigate using the sidebar:

| Page | URL | Purpose |
|------|-----|---------|
| Dashboard | http://localhost:3000/ | Overview & analytics |
| Upload Logs | http://localhost:3000/upload | File upload & analysis |
| Results | http://localhost:3000/results | IP analysis & filtering |
| Threat Insights | http://localhost:3000/threats | Threat details |
| Visualizations | http://localhost:3000/visualizations | Charts & heatmaps |
| Settings | http://localhost:3000/settings | Configuration |

---

## 🎨 Dark Theme Features

The application includes:
- ✅ Professional cybersecurity dark theme
- ✅ Color-coded threat indicators (Red/Yellow/Green)
- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ Smooth animations and transitions

---

## 🔌 Mock Data vs Real Backend

### Using Mock Data (Default)

Currently, all API calls return simulated data for demonstration. No backend is needed!

### Connecting to Real Backend (Future)

When you have a Flask/FastAPI backend ready:

1. **Update API URL** in `.env`:
   ```
   REACT_APP_API_URL=http://your-backend-server:5000/api
   ```

2. **Replace mock calls** in `src/services/api.js` with real API endpoints

3. **Restart the development server**:
   ```bash
   npm start
   ```

---

## 🧪 Testing the Application

### Check if Data Loads

1. Go to Dashboard (`/`)
2. You should see:
   - ✅ Statistics cards with numbers
   - ✅ Two charts (requests & traffic)
   - ✅ Quick action cards

### Test File Upload

1. Go to Upload Logs (`/upload`)
2. Click "Browse Files" or drag a `.log` or `.txt` file
3. Click "Analyze File"
4. Wait for mock analysis result

### View Analysis Results

1. Go to Results (`/results`)
2. Search by IP address
3. Filter by status (Suspicious/Warning/Normal)
4. Click action buttons (block/whitelist)

### Explore Visualizations

1. Go to Visualizations (`/visualizations`)
2. View endpoint heatmap
3. Check IP geographic distribution
4. Examine time-based patterns

---

## ⚠️ Common Issues & Solutions

### Issue: `npm: command not found`

**Solution**: Node.js not installed or not added to PATH
```bash
# Reinstall Node.js from https://nodejs.org/
node --version  # Verify installation
```

### Issue: Port 3000 Already in Use

**Solution**: Use a different port
```bash
PORT=3001 npm start
```

### Issue: Dependencies Won't Install

**Solution**: Clear npm cache and reinstall
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Issue: Hot Reload Not Working

**Solution**: Save changes with your editor's save feature or:
```bash
# Restart the development server
npm start
```

### Issue: Charts Not Displaying

**Solution**: 
- Check browser console (F12) for errors
- Ensure window is not too narrow
- Try refreshing the page

---

## 📁 Project File Structure

```
smartlog-frontend/
├── node_modules/              # Dependencies (auto-generated)
├── public/
│   └── index.html             # Main HTML file
├── src/
│   ├── components/            # Reusable components
│   │   ├── Navbar.js
│   │   ├── StatCard.js
│   │   ├── Alert.js
│   │   └── LoadingSpinner.js
│   ├── pages/                 # Page components
│   │   ├── Dashboard.js
│   │   ├── UploadLogs.js
│   │   ├── Results.js
│   │   ├── ThreatInsights.js
│   │   ├── Visualizations.js
│   │   └── Settings.js
│   ├── services/
│   │   └── api.js            # API service layer
│   ├── utils/
│   │   └── mockData.js       # Mock data
│   ├── styles/
│   │   └── global.css        # Global styles
│   ├── App.js                # Main app component
│   └── index.js              # Entry point
├── package.json              # Dependencies & scripts
├── .env.example              # Environment template
├── .gitignore                # Git exclusions
└── README.md                 # Documentation
```

---

## 🛑 Stopping the Server

To stop the development server:

```bash
# Press Ctrl+C in the terminal
```

---

## 🎉 You're Ready!

Your React application is now set up and running. 

**Next Steps:**
1. Explore all pages and features
2. Test with the mock data
3. Review the code structure in `src/`
4. When ready, integrate with your backend API
5. Deploy to production (see README.md for details)

---

## 📚 Helpful Resources

- [React Documentation](https://react.dev/)
- [React Router Docs](https://reactrouter.com/)
- [Recharts Documentation](https://recharts.org/)
- [Axios Guide](https://axios-http.com/)

---

## 🤝 Need Help?

If you encounter issues:

1. Check the **Console** (F12 → Console tab)
2. Review error messages carefully
3. Try the solutions in "⚠️ Common Issues" section
4. Check that all prerequisites are installed
5. Ensure you're in the correct directory

---

**Happy coding! 🚀**
