import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './UserDashboard.css';

const UserDashboard = () => {
  const [userData, setUserData] = useState({
    name: 'Farmer User',
    email: 'farmer@example.com',
    location: 'Maharashtra, India'
  });

  const [cropPredictions, setCropPredictions] = useState([]);
  const [droneAnalyses, setDroneAnalyses] = useState([]);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(0);

  useEffect(() => {
    // Load data from localStorage or API
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    // Simulate loading saved predictions
    const savedPredictions = JSON.parse(localStorage.getItem('cropPredictions') || '[]');
    setCropPredictions(savedPredictions.slice(-5)); // Last 5 predictions

    const savedAnalyses = JSON.parse(localStorage.getItem('droneAnalyses') || '[]');
    setDroneAnalyses(savedAnalyses.slice(-5)); // Last 5 analyses

    const feedbackCount = JSON.parse(localStorage.getItem('feedbackCount') || '0');
    setFeedbackSubmitted(feedbackCount);
  };

  const getRecentActivity = () => {
    const activities = [];
    
    cropPredictions.forEach(pred => {
      activities.push({
        type: 'crop',
        date: pred.date || new Date().toISOString(),
        description: `Crop prediction for ${pred.crop || 'unknown crop'}`
      });
    });

    droneAnalyses.forEach(analysis => {
      activities.push({
        type: 'drone',
        date: analysis.date || new Date().toISOString(),
        description: `Drone image analysis performed`
      });
    });

    return activities.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>👨‍🌾 Welcome, {userData.name}!</h1>
        <p className="dashboard-subtitle">Your Agricultural Management Dashboard</p>
      </div>

      {/* Quick Stats */}
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-icon">🌾</div>
          <div className="stat-content">
            <h3>{cropPredictions.length}</h3>
            <p>Crop Predictions</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🚁</div>
          <div className="stat-content">
            <h3>{droneAnalyses.length}</h3>
            <p>Drone Analyses</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💬</div>
          <div className="stat-content">
            <h3>{feedbackSubmitted}</h3>
            <p>Feedback Submitted</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📍</div>
          <div className="stat-content">
            <h3>{userData.location}</h3>
            <p>Your Location</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Recent Crop Predictions */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>🌱 Recent Crop Predictions</h2>
            <Link to="/new-crop-prediction" className="action-link">+ New Prediction</Link>
          </div>
          <div className="section-content">
            {cropPredictions.length > 0 ? (
              <div className="predictions-list">
                {cropPredictions.map((prediction, index) => (
                  <div key={index} className="prediction-item">
                    <div className="prediction-icon">🌾</div>
                    <div className="prediction-details">
                      <h4>{prediction.crop || 'Crop Prediction'}</h4>
                      <p>Profit Estimate: ₹{prediction.profit || 'N/A'}</p>
                      <p className="prediction-date">
                        {new Date(prediction.date || Date.now()).toLocaleDateString()}
                      </p>
                    </div>
                    <Link to="/crop-plan" className="view-btn">View Plan</Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No crop predictions yet. Start by getting a new prediction!</p>
                <Link to="/new-crop-prediction" className="cta-btn">Get Started</Link>
              </div>
            )}
          </div>
        </div>

        {/* Recent Drone Analyses */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>🚁 Recent Drone Analyses</h2>
            <Link to="/drone-analysis" className="action-link">+ New Analysis</Link>
          </div>
          <div className="section-content">
            {droneAnalyses.length > 0 ? (
              <div className="analyses-list">
                {droneAnalyses.map((analysis, index) => (
                  <div key={index} className="analysis-item">
                    <div className="analysis-icon">📊</div>
                    <div className="analysis-details">
                      <h4>Field Analysis #{index + 1}</h4>
                      <div className="analysis-stats">
                        {analysis.overview && (
                          <>
                            <span className="stat-badge healthy">
                              Healthy: {analysis.overview.healthy_percentage}%
                            </span>
                            <span className="stat-badge diseased">
                              Diseased: {analysis.overview.diseased_percentage}%
                            </span>
                          </>
                        )}
                      </div>
                      <p className="analysis-date">
                        {new Date(analysis.date || Date.now()).toLocaleDateString()}
                      </p>
                    </div>
                    <button className="view-btn">View Details</button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No drone analyses yet. Upload a drone image to get started!</p>
                <Link to="/drone-analysis" className="cta-btn">Analyze Image</Link>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-section full-width">
          <div className="section-header">
            <h2>📋 Recent Activity</h2>
          </div>
          <div className="section-content">
            {getRecentActivity().length > 0 ? (
              <div className="activity-timeline">
                {getRecentActivity().map((activity, index) => (
                  <div key={index} className="activity-item">
                    <div className={`activity-marker ${activity.type}`}></div>
                    <div className="activity-content">
                      <p className="activity-description">{activity.description}</p>
                      <p className="activity-date">
                        {new Date(activity.date).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No activity yet. Start using the system to see your activity here!</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-section full-width">
          <div className="section-header">
            <h2>⚡ Quick Actions</h2>
          </div>
          <div className="quick-actions">
            <Link to="/new-crop-prediction" className="quick-action-card">
              <div className="action-icon">🌾</div>
              <h3>Predict Crop</h3>
              <p>Get AI-powered crop recommendations</p>
            </Link>
            <Link to="/drone-analysis" className="quick-action-card">
              <div className="action-icon">🚁</div>
              <h3>Analyze Field</h3>
              <p>Upload drone images for disease detection</p>
            </Link>
            <Link to="/statistical-data" className="quick-action-card">
              <div className="action-icon">📊</div>
              <h3>View Statistics</h3>
              <p>Check market data and trends</p>
            </Link>
            <Link to="/feedback" className="quick-action-card">
              <div className="action-icon">💬</div>
              <h3>Give Feedback</h3>
              <p>Help us improve the system</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
