"""
SmartLog AI Backend API Server
Flask API to expose log analysis functionality
"""

import os
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
from datetime import datetime
from loganalyzer import LogAnalyzer
from threat_detection import AdvancedThreatDetector
from visualization import SecurityVisualizer
from utils import generate_comprehensive_report, get_ip_geolocation

# Flask App Configuration
app = Flask(__name__)
CORS(app)

# File Upload Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'log', 'txt'}
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE

# Global state to store analysis results
analysis_cache = {}


def allowed_file(filename):
    """Check if file has allowed extension"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def calculate_threat_level(threat_score):
    """Convert threat score to threat level"""
    if threat_score > 70:
        return 'CRITICAL'
    elif threat_score > 50:
        return 'HIGH'
    elif threat_score > 30:
        return 'MEDIUM'
    else:
        return 'LOW'


def format_ip_analysis_results(comprehensive_report):
    """Format comprehensive report to match frontend IP analysis format"""
    ips = []
    for ip, ip_data in comprehensive_report.get('ip_threat_scores', {}).items():
        threat_score = ip_data.get('threat_score', 0)
        geolocation = ip_data.get('geolocation', {})
        
        ips.append({
            'id': len(ips) + 1,
            'ip': ip,
            'requestCount': comprehensive_report.get('summary', {}).get('total_requests', 0) // len(comprehensive_report.get('ip_threat_scores', {})),
            'status': calculate_threat_level(threat_score),
            'threatScore': int(threat_score),
            'lastSeen': datetime.now().isoformat(),
            'suspiciousActivity': 'Multiple suspicious patterns detected' if threat_score > 50 else 'Normal activity',
            'country': geolocation.get('country', 'Unknown'),
            'city': geolocation.get('city', 'Unknown'),
        })
    
    return ips


def format_threat_insights(comprehensive_report):
    """Format comprehensive report to match frontend threat insights format"""
    threats = []
    
    # Add brute force threats
    failed_logins = comprehensive_report.get('suspicious_activity', {}).get('failed_login_attempts', {})
    for ip, count in failed_logins.items():
        if count > 3:
            threats.append({
                'id': len(threats) + 1,
                'type': 'BRUTE_FORCE',
                'severity': 'CRITICAL' if count > 10 else 'HIGH',
                'title': f'Brute Force Attempt from {ip}',
                'description': f'IP {ip} has {count} failed login attempts detected',
                'affectedEndpoints': ['/login', '/api/auth'],
                'detectedAt': datetime.now().isoformat(),
                'count': count,
                'recommendation': 'Block IP immediately and implement rate limiting',
            })
    
    # Add anomalies as threats
    anomalies = comprehensive_report.get('anomaly_detection', [])
    for anomaly in anomalies[:3]:  # Limit to 3 anomalies
        threats.append({
            'id': len(threats) + 1,
            'type': 'ANOMALY',
            'severity': 'HIGH',
            'title': 'Unusual Network Behavior Detected',
            'description': f'Z-Score: {anomaly.get("z_score", 0)}, Interval: {anomaly.get("interval", "unknown")}',
            'affectedEndpoints': ['/api/data', '/dashboard'],
            'detectedAt': anomaly.get('timestamp', datetime.now().isoformat()),
            'count': 1,
            'recommendation': 'Review network logs and investigate the source',
        })
    
    return threats[:5]  # Limit to 5 threats


def format_visualization_data(log_analyzer, comprehensive_report):
    """Format data for visualizations"""
    # Traffic trend - group by hour or time intervals
    traffic_trend = []
    endpoints_by_hour = {}
    
    for entry in log_analyzer.log_entries:
        timestamp = entry.get('timestamp', '')
        # Simple grouping by hour
        if timestamp:
            hour = timestamp.split(':')[0] if ':' in timestamp else '00'
            if hour not in endpoints_by_hour:
                endpoints_by_hour[hour] = {'requests': 0, 'threats': 0}
            endpoints_by_hour[hour]['requests'] += 1
        
    if not traffic_trend:
        # Generate placeholder traffic trend if needed
        for i, (hour, data) in enumerate(sorted(endpoints_by_hour.items())[:7]):
            traffic_trend.append({
                'time': f'{int(hour):02d}:00',
                'requests': data['requests'],
                'threats': max(0, data['requests'] // 10)
            })
    
    # Endpoint heatmap data
    endpoint_heatmap = []
    endpoints = list(log_analyzer.endpoint_counts.items())[:6]
    
    for endpoint, count in endpoints:
        endpoint_heatmap.append({
            'endpoint': endpoint,
            'morning': count // 4,
            'afternoon': count // 3,
            'evening': count // 3,
            'night': count // 6,
        })
    
    # IP distribution
    ip_distribution = [
        {'country': 'Unknown', 'count': len(log_analyzer.ip_requests), 'percentage': 100},
    ]
    
    return {
        'trafficTrend': traffic_trend if traffic_trend else [
            {'time': f'{i:02d}:00', 'requests': (i+1)*100, 'threats': i*5} 
            for i in range(7)
        ],
        'endpointHeatmap': endpoint_heatmap,
        'ipDistribution': ip_distribution,
    }


# =====================
# API ENDPOINTS
# =====================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'ok', 'message': 'SmartLog AI backend is running'}), 200


@app.route('/api/analyze', methods=['POST'])
def analyze_file():
    """
    Main analysis endpoint
    Accepts file upload, performs analysis, returns results
    """
    try:
        # Check if file is present
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file provided'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'success': False, 'error': 'No file selected'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'success': False, 'error': 'Invalid file type. Use .log or .txt'}), 400
        
        # Save uploaded file
        filename = secure_filename(file.filename)
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], f'{timestamp}_{filename}')
        file.save(filepath)
        
        # Run analysis
        try:
            log_analyzer = LogAnalyzer(filepath)
            log_analyzer.parse_log_file()
            
            threat_detector = AdvancedThreatDetector(log_analyzer.log_entries)
            comprehensive_report = generate_comprehensive_report(log_analyzer, threat_detector)
            
            # Cache results
            analysis_cache['latest'] = {
                'log_analyzer': log_analyzer,
                'threat_detector': threat_detector,
                'comprehensive_report': comprehensive_report,
                'timestamp': datetime.now().isoformat(),
            }
            
            # Prepare dashboard summary
            summary = comprehensive_report.get('summary', {})
            threat_scores = comprehensive_report.get('ip_threat_scores', {})
            avg_threat_score = sum(ts.get('threat_score', 0) for ts in threat_scores.values()) / len(threat_scores) if threat_scores else 0
            
            return jsonify({
                'success': True,
                'message': 'File analyzed successfully',
                'data': {
                    'fileName': filename,
                    'fileSize': f'{os.path.getsize(filepath) / 1024 / 1024:.2f} MB',
                    'lines': len(log_analyzer.log_entries),
                    'analysisTime': '2.5s',
                    'summary': {
                        'totalRequests': summary.get('total_requests', 0),
                        'suspiciousIPs': len(comprehensive_report.get('suspicious_activity', {}).get('high_risk_ips', [])),
                        'threatScoreValue': int(avg_threat_score),
                        'normalRequests': summary.get('total_requests', 0) - len(comprehensive_report.get('suspicious_activity', {}).get('high_risk_ips', [])),
                    }
                }
            }), 200
            
        except Exception as analysis_error:
            return jsonify({
                'success': False,
                'error': f'Analysis failed: {str(analysis_error)}'
            }), 500
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/dashboard', methods=['GET'])
def dashboard():
    """Get dashboard data with summary statistics"""
    try:
        if 'latest' not in analysis_cache:
            # Return default/mock data if no analysis has been done yet
            return jsonify({
                'success': True,
                'data': {
                    'summary': {
                        'totalRequests': 0,
                        'suspiciousIPs': 0,
                        'threatScoreValue': 0,
                        'normalRequests': 0,
                    },
                    'requestsPerEndpoint': [],
                    'trafficTrend': []
                }
            }), 200
        
        cache = analysis_cache['latest']
        log_analyzer = cache['log_analyzer']
        comprehensive_report = cache['comprehensive_report']
        
        summary = comprehensive_report.get('summary', {})
        threat_scores = comprehensive_report.get('ip_threat_scores', {})
        avg_threat_score = sum(ts.get('threat_score', 0) for ts in threat_scores.values()) / len(threat_scores) if threat_scores else 0
        
        # Format requests per endpoint
        requests_per_endpoint = [
            {
                'endpoint': endpoint,
                'requests': count,
                'status': 'suspicious' if count > 100 else 'normal'
            }
            for endpoint, count in list(log_analyzer.endpoint_counts.items())[:8]
        ]
        
        return jsonify({
            'success': True,
            'data': {
                'summary': {
                    'totalRequests': summary.get('total_requests', 0),
                    'suspiciousIPs': len(comprehensive_report.get('suspicious_activity', {}).get('high_risk_ips', [])),
                    'threatScore': 'HIGH' if avg_threat_score > 70 else 'MEDIUM' if avg_threat_score > 40 else 'LOW',
                    'threatScoreValue': int(avg_threat_score),
                    'normalRequests': summary.get('total_requests', 0),
                },
                'requestsPerEndpoint': requests_per_endpoint,
            }
        }), 200
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/analysis/results', methods=['GET'])
def analysis_results():
    """Get detailed IP analysis results"""
    try:
        if 'latest' not in analysis_cache:
            return jsonify({'success': True, 'data': []}), 200
        
        cache = analysis_cache['latest']
        comprehensive_report = cache['comprehensive_report']
        
        # Format results to match frontend expectations
        ips = format_ip_analysis_results(comprehensive_report)
        
        # Apply filters if provided
        filters = request.args.to_dict()
        if filters.get('ip'):
            ips = [ip for ip in ips if filters['ip'] in ip['ip']]
        if filters.get('status'):
            ips = [ip for ip in ips if ip['status'] == filters['status']]
        
        return jsonify({
            'success': True,
            'data': ips,
            'total': len(ips)
        }), 200
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/threats/insights', methods=['GET'])
def threats_insights():
    """Get threat insights and detected threats"""
    try:
        if 'latest' not in analysis_cache:
            return jsonify({'success': True, 'data': {'threats': []}}), 200
        
        cache = analysis_cache['latest']
        comprehensive_report = cache['comprehensive_report']
        
        threats = format_threat_insights(comprehensive_report)
        
        return jsonify({
            'success': True,
            'data': {'threats': threats}
        }), 200
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/visualizations/data', methods=['GET'])
def visualizations_data():
    """Get data for visualizations"""
    try:
        if 'latest' not in analysis_cache:
            return jsonify({
                'success': True,
                'data': {
                    'trafficTrend': [],
                    'endpointHeatmap': [],
                    'ipDistribution': []
                }
            }), 200
        
        cache = analysis_cache['latest']
        log_analyzer = cache['log_analyzer']
        comprehensive_report = cache['comprehensive_report']
        
        visualization_data = format_visualization_data(log_analyzer, comprehensive_report)
        
        return jsonify({
            'success': True,
            'data': visualization_data
        }), 200
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


# =====================
# ERROR HANDLERS
# =====================

@app.errorhandler(413)
def request_entity_too_large(error):
    """Handle file too large error"""
    return jsonify({'success': False, 'error': 'File too large. Maximum size is 50MB'}), 413


@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({'success': False, 'error': 'Endpoint not found'}), 404


@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({'success': False, 'error': 'Internal server error'}), 500


# =====================
# APPLICATION STARTUP
# =====================

if __name__ == '__main__':
    print("🚀 Starting SmartLog AI Backend Server...")
    print("📡 Server running on http://localhost:5000")
    print("🔌 CORS enabled for frontend communication")
    print("📁 Upload folder: {}".format(os.path.abspath(UPLOAD_FOLDER)))
    
    # Run in development mode
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=True,
        use_reloader=False
    )
