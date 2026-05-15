/**
 * API Service Layer
 * 
 * Handles all API calls to the Flask backend.
 * Connected to backend running on http://localhost:5000
 * 
 * All functions return { success: boolean, data: any, error?: string }
 */

import axios from 'axios';

// API Base URL - configured for Flask backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

console.log('[API] Initializing API client with base URL:', API_BASE_URL);

// Create axios instance with timeout and headers
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log('[API:Response]', response.config.url, '→', response.status);
    return response;
  },
  (error) => {
    const errorMsg = error.message || 'Unknown error';
    const status = error.response?.status || 'No status';
    const data = error.response?.data || {};
    
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      console.error('[API:Error] Backend not running or unreachable at', API_BASE_URL);
      console.error('  → Make sure Flask server is running: python app.py');
    } else if (status === 404) {
      console.error('[API:Error] Endpoint not found:', error.response?.config?.url);
    } else if (error.response?.status === 0) {
      console.error('[API:Error] CORS issue or network error');
    } else {
      console.error('[API:Error]', {
        message: errorMsg,
        status: status,
        url: error.response?.config?.url,
        data: data,
      });
    }
    return Promise.reject(error);
  }
);

/**
 * Health check - verify backend is running
 * @returns {Promise} Server status
 */
export const healthCheck = async () => {
  try {
    console.log('[API] Health check → GET /health');
    const { data } = await apiClient.get('/health');
    console.log('[API] ✓ Health check passed, backend is running');
    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error('[API] ✗ Health check failed - backend not reachable');
    return {
      success: false,
      error: 'Backend server not reachable. Make sure Flask app is running: python app.py',
      connectionUrl: API_BASE_URL,
    };
  }
};

/**
 * Dashboard API calls
 */
export const getDashboardData = async () => {
  try {
    console.log('[API] Fetching dashboard data → GET /dashboard');
    const { data } = await apiClient.get('/dashboard');
    
    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch dashboard data');
    }

    console.log('[API] ✓ Dashboard data received:', data.data);
    return {
      success: true,
      data: data.data,
    };
  } catch (error) {
    console.error('[API] ✗ Dashboard fetch failed:', error.message);
    return {
      success: false,
      data: {
        summary: {
          totalRequests: 0,
          suspiciousIPs: 0,
          threatScoreValue: 0,
          normalRequests: 0,
        },
        requestsPerEndpoint: [],
      },
      error: error.response?.data?.error || 'Failed to load dashboard data. No log files analyzed yet.',
    };
  }
};

/**
 * Upload log file and get analysis
 * @param {File} file - The log file to upload
 * @returns {Promise} Analysis results with summary stats
 */
export const uploadLogFile = async (file) => {
  try {
    console.log('[API] Uploading file → POST /analyze', {
      fileName: file.name,
      fileSize: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
    });
    
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post('/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    console.log('[API] ✓ File upload successful:', response.data.data);
    return {
      success: response.data.success,
      data: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    const errorMessage = error.response?.data?.error || error.message || 'Unknown error';
    console.error('[API] ✗ File upload failed:', errorMessage);
    return {
      success: false,
      error: 'Failed to upload and analyze file. Make sure backend is running on http://localhost:5000',
    };
  }
};

/**
 * Get analysis results with IP threat data
 * @param {object} filters - Filter options (ip, status, minThreatScore)
 * @returns {Promise} Array of IP analysis objects
 */
export const getAnalysisResults = async (filters = {}) => {
  try {
    console.log('[API] Fetching analysis results → GET /analysis/results', { filters });
    const { data } = await apiClient.get('/analysis/results', {
      params: filters,
    });

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch analysis results');
    }

    console.log('[API] ✓ Analysis results received:', data.data.length, 'IPs');
    return {
      success: true,
      data: data.data || [],
      total: data.total || 0,
    };
  } catch (error) {
    console.error('[API] ✗ Analysis results fetch failed:', error.message);
    return {
      success: false,
      data: [],
      error: error.response?.data?.error || 'Failed to load analysis results. No logs analyzed yet.',
    };
  }
};

/**
 * Get threat insights - detected threats and vulnerabilities
 * @returns {Promise} Array of threat objects
 */
export const getThreatInsights = async () => {
  try {
    console.log('[API] Fetching threat insights → GET /threats/insights');
    const { data } = await apiClient.get('/threats/insights');

    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch threat insights');
    }

    console.log('[API] ✓ Threat insights received:', data.data.threats?.length || 0, 'threats');
    return {
      success: true,
      data: data.data || { threats: [] },
    };
  } catch (error) {
    console.error('[API] ✗ Threat insights fetch failed:', error.message);
    return {
      success: false,
      data: { threats: [] },
      error: error.response?.data?.error || 'Failed to load threat insights. No logs analyzed yet.',
    };
  }
};

export default apiClient;
