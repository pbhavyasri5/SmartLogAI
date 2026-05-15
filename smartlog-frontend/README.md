# SmartLog AI - Frontend

A modern, professional React.js frontend for **SmartLog AI - AI Powered Server Log Management System**.

## 🎯 Project Overview

SmartLog AI is a cybersecurity application that analyzes server logs and detects suspicious activities:

- **Malicious IP Detection**: Identifies suspicious IP addresses with threat scoring
- **Endpoint Analysis**: Monitors API endpoint access patterns
- **DDoS/Brute-Force Detection**: Alerts on high-frequency attacks
- **Real-time Threat Insights**: Provides actionable security recommendations
- **Advanced Visualizations**: Heatmaps, geographic distribution, and traffic trends

## 🚀 Quick Start

### Prerequisites

- **Node.js** 14+ and **npm** 6+ (or yarn)
- Modern web browser

### Installation

```bash
# Navigate to the project directory
cd smartlog-frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The application will open in your browser at `http://localhost:3000`

## 📁 Project Structure

```
smartlog-frontend/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.js       # Navigation bar
│   │   ├── StatCard.js     # Statistics card component
│   │   ├── LoadingSpinner.js
│   │   ├── Alert.js        # Alert notifications
│   │   └── *.css           # Component styles
│   ├── pages/              # Full page components
│   │   ├── Dashboard.js    # Overview and analytics
│   │   ├── UploadLogs.js   # File upload interface
│   │   ├── Results.js      # Analysis results with filtering
│   │   ├── ThreatInsights.js # Threat details
│   │   ├── Visualizations.js # Charts and heatmaps
│   │   ├── Settings.js     # Application settings
│   │   └── *.css           # Page styles
│   ├── services/
│   │   └── api.js          # API service layer (uses mock data)
│   ├── utils/
│   │   └── mockData.js     # Mock/dummy data
│   ├── styles/
│   │   └── global.css      # Global styles and dark theme
│   ├── App.js              # Main app component with routing
│   └── index.js            # React root
├── package.json
└── README.md
```

## 📋 Features

### 1. **Dashboard** (`/`)
- Summary cards showing total requests, suspicious IPs, threat scores
- Bar chart of requests per endpoint
- Line chart tracking traffic trends and threats over time
- Quick action cards

### 2. **Upload Logs** (`/upload`)
- Drag & drop file upload interface
- Support for `.log` and `.txt` files
- Real-time file analysis simulation
- Detailed analysis results display

### 3. **Analysis Results** (`/results`)
- Comprehensive table of IP addresses with threat scores
- Search functionality by IP address
- Filtering by status (Suspicious, Warning, Normal)
- Action buttons to block or whitelist IPs
- Export analysis data as CSV

### 4. **Threat Insights** (`/threats`)
- Expandable threat cards showing details
- Severity levels: Critical, High, Medium
- Affected endpoints display
- Security recommendations
- Threat counter summary

### 5. **Visualizations** (`/visualizations`)
- **Endpoint Heatmap**: Time-based traffic analysis by endpoint
- **Geographic Distribution**: Pie chart of IP sources by country
- **Distribution Table**: Detailed breakdown with progress bars
- **Color-coded Heatmap**: Visual representation of traffic intensity
- Summary statistics

### 6. **Settings** (`/settings`)
- Notification preferences
- Auto-refresh settings
- Threat alert thresholds
- Security configuration
- Application information

## 🎨 Design Features

### Dark Theme (Cybersecurity Style)
- **Primary Background**: `#0f1419`
- **Secondary Background**: `#1a1f2e`
- **Accent Color (Info)**: `#3b82f6` (Blue)
- **Status Colors**:
  - **Success/Safe**: `#10b981` (Green)
  - **Warning**: `#f59e0b` (Yellow)
  - **Danger/Threat**: `#ef4444` (Red)

### Responsive Design
- Full mobile, tablet, and desktop support
- Adaptive layouts using CSS Grid
- Touch-friendly buttons and inputs
- Collapsible navigation menu (mobile)

## 🔌 API Service Layer

The application uses a dedicated API service layer (`src/services/api.js`) that currently returns **mock data** but is structured for easy integration with a real backend.

### Available Functions

```javascript
// Dashboard
getDashboardData()

// File Operations
uploadLogFile(file)

// Analysis
getAnalysisResults(filters)
getThreatInsights()
getVisualizationData()

// IP Management
getIPDetails(ip)
whitelistIP(ip)
blockIP(ip)

// Export
exportResults(format)
```

## 🔄 Backend Integration

To connect to your Flask/FastAPI backend:

1. **Update API Base URL** in `src/services/api.js`:
   ```javascript
   const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://your-backend:5000/api';
   ```

2. **Replace Mock Calls** with Real API Calls:
   ```javascript
   // Before (mock):
   return new Promise((resolve) => {
     setTimeout(() => resolve(mockData), 500);
   });

   // After (real API):
   const { data } = await apiClient.get('/endpoint');
   return data;
   ```

3. **Set Environment Variable**:
   ```bash
   REACT_APP_API_URL=http://localhost:5000/api npm start
   ```

## 🛠️ Tech Stack

- **React 18**: UI framework
- **React Router v6**: Client-side routing
- **Recharts**: Data visualization library
- **Axios**: HTTP client (prepared for API calls)
- **Lucide React**: Icon library
- **CSS3**: Styling with custom dark theme

## 📦 Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject configuration (one-way operation)
npm eject
```

## 🎯 Future Enhancements

- [ ] Real backend API integration
- [ ] User authentication and authorization
- [ ] WebSocket support for real-time updates
- [ ] Advanced filtering and reporting
- [ ] Machine learning anomaly detection
- [ ] Custom alert rules and automations
- [ ] Multi-user collaboration features
- [ ] Audit logging and compliance reports

## 📱 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔒 Security Notes

- All API calls should use HTTPS in production
- Implement proper CORS policies on backend
- Use secure authentication tokens
- Sanitize user inputs before display
- Never store sensitive data in localStorage (use secure cookies)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use a different port
PORT=3001 npm start
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Component Not Updating
- Check React Developer Tools browser extension
- Verify hooks dependencies
- Check Console for errors

## 📝 Styling Guidelines

### CSS Classes Pattern
- Use descriptive class names: `.results-table`, `.threat-card`
- Mobile-first approach with `@media` queries
- CSS variables for theming: `var(--danger)`, `var(--success)`
- Utility classes: `.flex`, `.flex-center`, `.gap-4`, `.mt-2`

### Color Codes
```css
--bg-primary: #0f1419
--bg-secondary: #1a1f2e
--bg-tertiary: #252c3c
--text-primary: #e1e8ed
--text-secondary: #a0aec0
--success: #10b981
--warning: #f59e0b
--danger: #ef4444
--info: #3b82f6
```

## 📚 Component Documentation

### StatCard Component
```jsx
<StatCard
  title="Total Requests"
  value="45,782"
  subtitle="Last 24 hours"
  icon={Activity}
  color="info"
  trend="up"
  trendValue={12}
/>
```

### Alert Component
```jsx
<Alert
  type="success|error|info|warning"
  title="Title"
  message="Message"
  onClose={() => {}}
/>
```

### LoadingSpinner Component
```jsx
<LoadingSpinner message="Loading data..." />
```

## 🤝 Contributing

1. Maintain consistent code style
2. Follow the project structure
3. Write descriptive comments
4. Test responsive design on multiple devices
5. Update README for new features

## 📄 License

This project is part of the SmartLog AI security system.

## 🔗 Related Projects

- **Backend**: Flask/FastAPI log analysis server
- **Python Scripts**: `loganalyzer.py`, `threat_detection.py`, `visualization.py`

## 📞 Support

For issues or questions, contact the development team or check the documentation.

---

**Version**: 1.0.0  
**Last Updated**: March 2024  
**Status**: Ready for Production
