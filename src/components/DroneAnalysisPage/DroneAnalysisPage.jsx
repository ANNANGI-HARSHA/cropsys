import React, { useState } from 'react';
import axios from 'axios';
import './DroneAnalysisPage.css';

const DroneAnalysisPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [geoData, setGeoData] = useState({
    center_lat: '',
    center_lon: '',
    field_size_hectares: ''
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setResults(null); // Clear previous results
    }
  };

  const handleGeoDataChange = (e) => {
    const { name, value } = e.target;
    setGeoData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const analyzeImage = async () => {
    if (!selectedImage) {
      alert('Please select an image first');
      return;
    }

    setAnalyzing(true);
    
    try {
      // Prepare geo data if provided
      const geoDataToSend = (geoData.center_lat && geoData.center_lon) ? {
        center_lat: parseFloat(geoData.center_lat),
        center_lon: parseFloat(geoData.center_lon),
        field_size_hectares: geoData.field_size_hectares ? parseFloat(geoData.field_size_hectares) : 1.0
      } : null;

      const response = await axios.post('http://127.0.0.1:5000/analyze_drone_image', {
        image: imagePreview,
        geo_data: geoDataToSend
      });

      const analysisData = response.data.analysis;
      setResults(analysisData);

      // Save to localStorage for dashboard
      const savedAnalyses = JSON.parse(localStorage.getItem('droneAnalyses') || '[]');
      savedAnalyses.push({
        ...analysisData,
        date: new Date().toISOString()
      });
      // Keep only last 20 analyses
      if (savedAnalyses.length > 20) savedAnalyses.shift();
      localStorage.setItem('droneAnalyses', JSON.stringify(savedAnalyses));

    } catch (error) {
      console.error('Analysis error:', error);
      alert('Error analyzing image: ' + (error.response?.data?.error || error.message));
    } finally {
      setAnalyzing(false);
    }
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: '#dc3545',
      severe: '#fd7e14',
      moderate: '#ffc107',
      mild: '#28a745'
    };
    return colors[severity] || '#6c757d';
  };

  const getPriorityBadge = (severity) => {
    const badges = {
      critical: 'URGENT',
      severe: 'HIGH',
      moderate: 'MEDIUM',
      mild: 'LOW'
    };
    return badges[severity] || 'NORMAL';
  };

  return (
    <div className="drone-analysis-container">
      <div className="drone-header">
        <h1>🚁 AI Drone Image Analysis</h1>
        <p>Upload agricultural field images for disease detection and crop health assessment</p>
      </div>

      <div className="upload-section">
        <div className="upload-card">
          <h2>📸 Upload Drone Image</h2>
          <div className="upload-area">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              id="image-upload"
              className="file-input"
            />
            <label htmlFor="image-upload" className="upload-label">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="image-preview" />
              ) : (
                <div className="upload-placeholder">
                  <span className="upload-icon">📷</span>
                  <p>Click to upload or drag & drop</p>
                  <small>Supports: JPG, PNG, JPEG</small>
                </div>
              )}
            </label>
          </div>

          <div className="geo-inputs">
            <h3>📍 Geolocation Data (Optional)</h3>
            <div className="input-group">
              <input
                type="number"
                step="0.000001"
                name="center_lat"
                placeholder="Latitude (e.g., 28.7041)"
                value={geoData.center_lat}
                onChange={handleGeoDataChange}
                className="geo-input"
              />
              <input
                type="number"
                step="0.000001"
                name="center_lon"
                placeholder="Longitude (e.g., 77.1025)"
                value={geoData.center_lon}
                onChange={handleGeoDataChange}
                className="geo-input"
              />
              <input
                type="number"
                step="0.1"
                name="field_size_hectares"
                placeholder="Field size (hectares)"
                value={geoData.field_size_hectares}
                onChange={handleGeoDataChange}
                className="geo-input"
              />
            </div>
          </div>

          <button
            onClick={analyzeImage}
            disabled={!selectedImage || analyzing}
            className="analyze-btn"
          >
            {analyzing ? (
              <>
                <span className="spinner"></span>
                Analyzing...
              </>
            ) : (
              <>🔍 Analyze Image</>
            )}
          </button>
        </div>
      </div>

      {results && (
        <div className="results-section">
          {/* Overview Statistics */}
          <div className="overview-card">
            <h2>📊 Field Health Overview</h2>
            <div className="stats-grid">
              <div className="stat-item healthy">
                <span className="stat-value">{results.overview.healthy_percentage}%</span>
                <span className="stat-label">Healthy</span>
              </div>
              <div className="stat-item diseased">
                <span className="stat-value">{results.overview.diseased_percentage}%</span>
                <span className="stat-label">Diseased</span>
              </div>
              <div className="stat-item moderate">
                <span className="stat-value">{results.overview.moderate_stress_percentage}%</span>
                <span className="stat-label">Moderate Stress</span>
              </div>
            </div>
          </div>

          {/* Visualizations */}
          <div className="visualizations-card">
            <h2>🗺️ Field Visualizations</h2>
            <div className="viz-grid">
              <div className="viz-item">
                <h3>Segmented Analysis</h3>
                <img src={results.visualizations.segmented_image} alt="Segmented" className="viz-image" />
                <p className="viz-description">Diseased zones highlighted with severity indicators</p>
              </div>
              <div className="viz-item">
                <h3>Health Heatmap</h3>
                <img src={results.visualizations.heatmap} alt="Heatmap" className="viz-image" />
                <p className="viz-description">Color-coded crop health distribution</p>
              </div>
            </div>
          </div>

          {/* Diseased Zones */}
          {results.zones.diseased && results.zones.diseased.length > 0 && (
            <div className="zones-card diseased-zones">
              <h2>⚠️ Diseased Zones ({results.zones.diseased.length})</h2>
              {results.zones.diseased.map((zone, index) => (
                <div key={index} className="zone-detail" style={{ borderLeftColor: getSeverityColor(zone.severity) }}>
                  <div className="zone-header">
                    <h3>Zone {zone.zone_id}</h3>
                    <span className="priority-badge" style={{ backgroundColor: getSeverityColor(zone.severity) }}>
                      {getPriorityBadge(zone.severity)}
                    </span>
                  </div>
                  
                  <div className="zone-info">
                    <div className="info-row">
                      <span className="label">Issue Type:</span>
                      <span className="value">{zone.issue_type}</span>
                    </div>
                    <div className="info-row">
                      <span className="label">Severity:</span>
                      <span className="value severity" style={{ color: getSeverityColor(zone.severity) }}>
                        {zone.severity.toUpperCase()}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="label">Confidence:</span>
                      <span className="value">{(zone.confidence * 100).toFixed(0)}%</span>
                    </div>
                    <div className="info-row">
                      <span className="label">Affected Area:</span>
                      <span className="value">{zone.area_percentage}%</span>
                    </div>
                    <div className="info-row">
                      <span className="label">Priority:</span>
                      <span className="value">{zone.priority}</span>
                    </div>
                  </div>

                  <div className="cost-estimate">
                    <h4>💰 Treatment Cost Estimate</h4>
                    <p className="cost-value">₹{zone.estimated_cost.estimated_cost_inr}</p>
                    <small>{zone.estimated_cost.cost_breakdown}</small>
                  </div>

                  <div className="recommendations">
                    <h4>🎯 Recommended Actions</h4>
                    <ol className="action-list">
                      {zone.recommended_actions.map((action, idx) => (
                        <li key={idx}>{action}</li>
                      ))}
                    </ol>
                  </div>

                  {zone.geolocation && (
                    <div className="geolocation">
                      <h4>📍 Location</h4>
                      <p>Lat: {zone.geolocation.center_lat}, Lon: {zone.geolocation.center_lon}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Healthy Zones */}
          {results.zones.healthy && results.zones.healthy.length > 0 && (
            <div className="zones-card healthy-zones">
              <h2>✅ Healthy Zones ({results.zones.healthy.length})</h2>
              <div className="healthy-grid">
                {results.zones.healthy.map((zone, index) => (
                  <div key={index} className="healthy-zone-item">
                    <h3>Zone {zone.zone_id}</h3>
                    <p className="health-score">Health Score: {zone.health_score}</p>
                    <p className="area">Area: {zone.area_percentage}%</p>
                    <p className="status">{zone.status}</p>
                    <p className="action">{zone.action}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Overall Recommendations */}
          <div className="recommendations-card">
            <h2>📋 Overall Field Management Recommendations</h2>
            
            <div className="rec-section">
              <h3>🚨 Immediate Actions</h3>
              <ul>
                {results.recommendations.immediate_actions.map((action, idx) => (
                  <li key={idx}>{action}</li>
                ))}
              </ul>
            </div>

            <div className="rec-section">
              <h3>🛡️ Preventive Measures</h3>
              <ul>
                {results.recommendations.preventive_measures.map((action, idx) => (
                  <li key={idx}>{action}</li>
                ))}
              </ul>
            </div>

            <div className="rec-section">
              <h3>📅 Monitoring Schedule</h3>
              <ul>
                {results.recommendations.monitoring_schedule.map((action, idx) => (
                  <li key={idx}>{action}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DroneAnalysisPage;
