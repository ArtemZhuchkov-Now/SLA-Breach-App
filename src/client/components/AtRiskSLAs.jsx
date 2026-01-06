import React, { useState, useEffect } from 'react';
import { display, value } from '../utils/fields.js';

export default function AtRiskSLAs({ service, onRefresh }) {
  const [atRiskSLAs, setAtRiskSLAs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAtRiskSLAs();
  }, [service]);

  const loadAtRiskSLAs = async () => {
    try {
      setLoading(true);
      const data = await service.getAtRiskSLAs();
      setAtRiskSLAs(data);
    } catch (error) {
      console.error('Failed to load at-risk SLAs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel?.toLowerCase()) {
      case 'low': return '#22543d';
      case 'medium': return '#c05621';
      case 'high': return '#c53030';
      case 'critical': return '#97266d';
      case 'imminent': return '#1a202c';
      default: return '#4a5568';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel?.toLowerCase()) {
      case 'low': return '🟢';
      case 'medium': return '🟡';
      case 'high': return '🟠';
      case 'critical': return '🔴';
      case 'imminent': return '🚨';
      default: return '⚪';
    }
  };

  const formatTime = (timeField) => {
    const timeStr = display(timeField);
    if (!timeStr) return 'Not set';
    
    try {
      const date = new Date(timeStr);
      const now = new Date();
      const diffMs = date - now;
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      
      if (diffMs < 0) {
        return `Overdue by ${Math.abs(diffHours)}h ${Math.abs(diffMins)}m`;
      } else if (diffHours < 24) {
        return `${diffHours}h ${diffMins}m remaining`;
      } else {
        return date.toLocaleString();
      }
    } catch (e) {
      return timeStr;
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner">⏳</div>
        <p>Loading at-risk SLAs...</p>
      </div>
    );
  }

  // Sort by risk level (imminent -> critical -> high -> medium)
  const sortedSLAs = [...atRiskSLAs].sort((a, b) => {
    const riskOrder = { imminent: 5, critical: 4, high: 3, medium: 2, low: 1 };
    const aRisk = riskOrder[value(a.breach_risk_level)?.toLowerCase()] || 0;
    const bRisk = riskOrder[value(b.breach_risk_level)?.toLowerCase()] || 0;
    return bRisk - aRisk;
  });

  return (
    <div>
      <div className="card-header">
        <h2 className="card-title">
          <span>⚠️</span>
          At-Risk SLAs
        </h2>
        <div>
          <button 
            className="btn btn-primary"
            onClick={() => {
              loadAtRiskSLAs();
              onRefresh();
            }}
            style={{ marginRight: '1rem' }}
          >
            🔄 Refresh
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => service.openNativeView('predictions', 'breach_risk_levelINmedium,high,critical,imminent')}
          >
            📋 Open in ServiceNow
          </button>
        </div>
      </div>

      {sortedSLAs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">✅</div>
          <h3>No At-Risk SLAs</h3>
          <p>Great news! No SLAs are currently at medium or higher risk of breach.</p>
          <button 
            className="btn btn-primary" 
            onClick={() => service.openNativeView('predictions')}
          >
            📋 View All Predictions
          </button>
        </div>
      ) : (
        <div className="records-container">
          {sortedSLAs.map((sla) => (
            <div key={value(sla.sys_id)} className="record-card">
              <div className="record-header">
                <div className="record-title">
                  {display(sla.task)} - {display(sla.sla_definition)}
                </div>
                <span 
                  className="risk-badge"
                  style={{ 
                    backgroundColor: getRiskColor(value(sla.breach_risk_level)) + '20',
                    color: getRiskColor(value(sla.breach_risk_level)),
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  {getRiskIcon(value(sla.breach_risk_level))} {display(sla.breach_risk_level)}
                </span>
              </div>

              <div className="record-details">
                <div className="detail-row">
                  <span className="detail-label">Time to Breach:</span>
                  <span className="detail-value" style={{ 
                    color: getRiskColor(value(sla.breach_risk_level)), 
                    fontWeight: 'bold' 
                  }}>
                    {formatTime(sla.predicted_breach_time)}
                  </span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">Confidence:</span>
                  <span className="detail-value">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ 
                        width: '100px', 
                        height: '8px', 
                        backgroundColor: '#e2e8f0', 
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{ 
                          width: `${display(sla.confidence_score)}%`, 
                          height: '100%', 
                          backgroundColor: getRiskColor(value(sla.breach_risk_level))
                        }}></div>
                      </div>
                      {display(sla.confidence_score)}%
                    </div>
                  </span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">Progress:</span>
                  <span className="detail-value">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ 
                        width: '100px', 
                        height: '8px', 
                        backgroundColor: '#e2e8f0', 
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{ 
                          width: `${display(sla.current_percentage)}%`, 
                          height: '100%', 
                          backgroundColor: '#3182ce'
                        }}></div>
                      </div>
                      {display(sla.current_percentage)}%
                    </div>
                  </span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">Time Remaining:</span>
                  <span className="detail-value">{display(sla.time_remaining)}</span>
                </div>
                
                {sla.prediction_method && (
                  <div className="detail-row">
                    <span className="detail-label">Method:</span>
                    <span className="detail-value">{display(sla.prediction_method)}</span>
                  </div>
                )}
                
                {display(sla.escalation_triggered) === 'true' && (
                  <div className="detail-row">
                    <span className="detail-label">Status:</span>
                    <span className="detail-value" style={{ color: '#e53e3e', fontWeight: 'bold' }}>
                      🚨 Escalation Triggered
                    </span>
                  </div>
                )}
              </div>

              <div className="action-buttons" style={{ marginTop: '1rem' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => service.openRecord('x_snc_sla_breach_2_breach_prediction', value(sla.sys_id))}
                >
                  👁️ View Prediction
                </button>
                
                {value(sla.task) && (
                  <button
                    className="btn btn-secondary"
                    onClick={() => service.openRecord('task', value(sla.task))}
                  >
                    📋 View Task
                  </button>
                )}
                
                {display(sla.escalation_triggered) === 'true' && (
                  <button
                    className="btn btn-secondary"
                    onClick={() => service.openNativeView('escalations', `prediction=${value(sla.sys_id)}`)}
                  >
                    🚨 View Escalations
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="action-buttons" style={{ marginTop: '2rem' }}>
        <button 
          className="btn btn-primary"
          onClick={() => service.openNativeView('predictions', 'breach_risk_level=critical^ORbreach_risk_level=imminent')}
        >
          🚨 View Critical/Imminent Only
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => service.openNativeView('predictions', 'escalation_triggered=true')}
        >
          ⚡ View Escalated SLAs
        </button>
      </div>
    </div>
  );
}