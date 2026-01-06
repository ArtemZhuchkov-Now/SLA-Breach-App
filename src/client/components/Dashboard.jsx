import React, { useState, useEffect } from 'react';

export default function Dashboard({ service, metrics, onRefresh }) {
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecentActivity();
  }, [service]);

  const loadRecentActivity = async () => {
    try {
      setLoading(true);
      const activity = await service.getRecentActivity(10);
      setRecentActivity(activity);
    } catch (error) {
      console.error('Failed to load recent activity:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timeField) => {
    const timeStr = timeField?.display_value || timeField?.value || timeField;
    if (!timeStr) return 'Unknown time';
    
    try {
      const date = new Date(timeStr);
      return date.toLocaleString();
    } catch (e) {
      return timeStr;
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'prediction': return '🔮';
      case 'escalation': return '🚨';
      default: return '📊';
    }
  };

  const getActivityTitle = (activity) => {
    if (activity.type === 'prediction') {
      return `New SLA breach prediction for ${activity.data.task?.display_value || 'Task'}`;
    } else if (activity.type === 'escalation') {
      return `Escalation ${activity.data.escalation_type?.display_value || 'triggered'}`;
    }
    return 'Activity';
  };

  return (
    <div>
      {/* Metrics Overview */}
      <div className="metrics-grid">
        <div className="metric-card predictions">
          <div className="metric-value">{metrics.totalPredictions}</div>
          <div className="metric-label">Total Predictions</div>
          <button 
            className="btn btn-secondary" 
            onClick={() => service.openNativeView('predictions')}
            style={{ marginTop: '0.5rem', fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            📋 View in ServiceNow
          </button>
        </div>
        
        <div className="metric-card escalations">
          <div className="metric-value">{metrics.activePredictions}</div>
          <div className="metric-label">Active Predictions</div>
          <button 
            className="btn btn-secondary" 
            onClick={() => service.openNativeView('predictions', 'active=true')}
            style={{ marginTop: '0.5rem', fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            📋 View Active
          </button>
        </div>
        
        <div className="metric-card at-risk">
          <div className="metric-value">{metrics.totalEscalations}</div>
          <div className="metric-label">Total Escalations</div>
          <button 
            className="btn btn-secondary" 
            onClick={() => service.openNativeView('escalations')}
            style={{ marginTop: '0.5rem', fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            📋 View in ServiceNow
          </button>
        </div>
        
        <div className="metric-card critical">
          <div className="metric-value">{metrics.criticalRisk}</div>
          <div className="metric-label">Critical Risk SLAs</div>
          <button 
            className="btn btn-secondary" 
            onClick={() => service.openNativeView('predictions', 'breach_risk_level=critical')}
            style={{ marginTop: '0.5rem', fontSize: '0.8rem', padding: '0.5rem 1rem' }}
          >
            📋 View Critical
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">
            <span>⚡</span>
            Recent Activity
          </h3>
          <button 
            className="btn btn-primary"
            onClick={() => {
              loadRecentActivity();
              onRefresh();
            }}
          >
            🔄 Refresh
          </button>
        </div>
        
        <div className="card-content">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#718096' }}>
              Loading recent activity...
            </div>
          ) : recentActivity.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📊</div>
              <h3>No Recent Activity</h3>
              <p>No recent predictions or escalations found.</p>
            </div>
          ) : (
            <div className="activity-list">
              {recentActivity.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="activity-content">
                    <div className="activity-title">
                      {getActivityTitle(activity)}
                    </div>
                    <div className="activity-details">
                      <span className="activity-time">
                        {formatTime(activity.time)}
                      </span>
                      {activity.data.breach_risk_level && (
                        <span className={`risk-badge ${activity.data.breach_risk_level.value}`}>
                          {activity.data.breach_risk_level.display_value}
                        </span>
                      )}
                      {activity.data.status && (
                        <span className={`status-badge ${activity.data.status.value}`}>
                          {activity.data.status.display_value}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      const table = activity.type === 'prediction' 
                        ? 'x_snc_sla_breach_2_breach_prediction'
                        : 'x_snc_sla_breach_2_breach_escalation';
                      service.openRecord(table, activity.data.sys_id?.value || activity.data.sys_id);
                    }}
                    style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
                  >
                    👁️ View
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button 
          className="btn btn-primary"
          onClick={() => service.openNativeView('predictions')}
        >
          📊 View All Predictions
        </button>
        <button 
          className="btn btn-primary"
          onClick={() => service.openNativeView('escalations')}
        >
          🚨 View All Escalations
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => service.openNativeView('config')}
        >
          ⚙️ Configuration
        </button>
      </div>
    </div>
  );
}