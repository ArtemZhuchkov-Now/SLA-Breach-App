import React, { useEffect, useState } from 'react';
import { display, value } from '../utils/fields.js';

export default function Dashboard({ service, metrics, onRefresh }) {
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecentActivity();
  }, [service]);

  const loadRecentActivity = async () => {
    try {
      setLoading(true);
      const activity = await service.getRecentActivity(15);
      setRecentActivity(activity);
    } catch (error) {
      console.error('Failed to load recent activity:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    await Promise.all([
      onRefresh(),
      loadRecentActivity()
    ]);
  };

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffMinutes < 60) {
      return `${diffMinutes}m ago`;
    } else if (diffMinutes < 1440) {
      return `${Math.floor(diffMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffMinutes / 1440)}d ago`;
    }
  };

  return (
    <div className="dashboard">
      {/* Metrics Overview */}
      <div className="metrics-grid">
        <div className="metric-card predictions">
          <div className="metric-value">{metrics.activePredictions}</div>
          <div className="metric-label">Active Predictions</div>
        </div>
        <div className="metric-card escalations">
          <div className="metric-value">{metrics.pendingEscalations}</div>
          <div className="metric-label">Pending Escalations</div>
        </div>
        <div className="metric-card at-risk">
          <div className="metric-value">{metrics.atRiskSLAs}</div>
          <div className="metric-label">At-Risk SLAs</div>
        </div>
        <div className="metric-card critical">
          <div className="metric-value">{metrics.criticalRisk}</div>
          <div className="metric-label">Critical Risk</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <span>⚡</span>
            Quick Actions
          </h3>
          <button className="btn btn-secondary" onClick={handleRefresh}>
            🔄 Refresh
          </button>
        </div>
        <div className="action-buttons">
          <button 
            className="btn btn-primary"
            onClick={() => service.openListView(`${service.scope}_breach_prediction`, 'active=true^breach_risk_levelINhigh,critical,imminent')}
          >
            📋 View Critical Predictions
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => service.openListView(`${service.scope}_breach_escalation`, 'status=pending')}
          >
            🚨 Manage Escalations
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => service.openListView(`${service.scope}_prediction_config`, 'active=true')}
          >
            ⚙️ Configure Rules
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <span>📈</span>
            Recent Activity
          </h3>
        </div>
        <div className="card-content">
          {loading ? (
            <div className="loading">Loading recent activity...</div>
          ) : recentActivity.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📭</div>
              <h3>No Recent Activity</h3>
              <p>No predictions or escalations in the last 24 hours</p>
            </div>
          ) : (
            <div className="activity-list">
              {recentActivity.slice(0, 10).map((item, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">
                    {item.type === 'prediction' ? '🔮' : '🚨'}
                  </div>
                  <div className="activity-content">
                    <div className="activity-title">
                      {item.type === 'prediction' ? 'New Breach Prediction' : 'Escalation Triggered'}
                    </div>
                    <div className="activity-details">
                      {item.type === 'prediction' ? (
                        <>
                          Task: {display(item.data.task)} | 
                          Risk: <span className={`risk-badge ${value(item.data.breach_risk_level)}`}>
                            {display(item.data.breach_risk_level)}
                          </span>
                        </>
                      ) : (
                        <>
                          Type: {display(item.data.escalation_type)} | 
                          Level: {display(item.data.escalation_level)}
                        </>
                      )}
                    </div>
                  </div>
                  <div className="activity-time">
                    {formatRelativeTime(display(item.time))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}