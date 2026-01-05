import React, { useEffect, useState } from 'react';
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
      const data = await service.getAtRiskSLAs(100);
      setAtRiskSLAs(data);
    } catch (error) {
      console.error('Failed to load at-risk SLAs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    await loadAtRiskSLAs();
    if (onRefresh) await onRefresh();
  };

  const handleCardClick = (sla) => {
    // Open the related task record
    if (value(sla.task)) {
      service.openRecord('task', value(sla.task));
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (value(riskLevel)) {
      case 'imminent': return '#9f1239';
      case 'critical': return '#dc2626';
      case 'high': return '#ea580c';
      case 'medium': return '#d97706';
      default: return '#65a30d';
    }
  };

  if (loading) {
    return <div className="loading">Loading at-risk SLAs...</div>;
  }

  if (atRiskSLAs.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">⚠️</div>
        <h3>No At-Risk SLAs</h3>
        <p>No SLAs are currently at risk of breach</p>
        <button className="btn btn-primary" onClick={handleRefresh}>
          🔄 Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="at-risk-slas">
      <div className="card-header">
        <h2 className="card-title">
          <span>⚠️</span>
          At-Risk SLAs ({atRiskSLAs.length})
        </h2>
        <div className="action-buttons">
          <button className="btn btn-secondary" onClick={handleRefresh}>
            🔄 Refresh
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => service.openListView(`${service.scope}_breach_prediction`, 'active=true^breach_risk_levelINmedium,high,critical,imminent')}
          >
            📋 View All
          </button>
        </div>
      </div>

      <div className="records-container">
        {atRiskSLAs.map((sla) => (
          <div 
            key={value(sla.sys_id)} 
            className="record-card"
            onClick={() => handleCardClick(sla)}
            style={{
              borderLeft: `4px solid ${getRiskColor(sla.breach_risk_level)}`
            }}
          >
            <div className="record-header">
              <div className="record-title">
                {display(sla.task) || 'Unknown Task'}
              </div>
              <span className={`risk-badge ${value(sla.breach_risk_level)}`}>
                {display(sla.breach_risk_level)}
              </span>
            </div>
            
            <div className="record-details">
              <div className="detail-row">
                <span className="detail-label">SLA Definition:</span>
                <span className="detail-value">{display(sla.sla_definition)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Confidence Score:</span>
                <span className="detail-value" style={{
                  color: parseFloat(display(sla.confidence_score)) >= 80 ? '#dc2626' : '#059669'
                }}>
                  {display(sla.confidence_score)}%
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Current Progress:</span>
                <span className="detail-value">
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <div style={{
                      width: '60px',
                      height: '8px',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: `${Math.min(100, parseFloat(display(sla.current_percentage)) || 0)}%`,
                        height: '100%',
                        backgroundColor: getRiskColor(sla.breach_risk_level)
                      }} />
                    </div>
                    {display(sla.current_percentage)}%
                  </div>
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Time Remaining:</span>
                <span className="detail-value" style={{
                  color: value(sla.breach_risk_level) === 'imminent' ? '#dc2626' : 
                        value(sla.breach_risk_level) === 'critical' ? '#ea580c' : '#374151'
                }}>
                  {display(sla.time_remaining)}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Predicted Breach:</span>
                <span className="detail-value">
                  {new Date(display(sla.predicted_breach_time)).toLocaleString()}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Escalation Status:</span>
                <span className="detail-value">
                  {value(sla.escalation_triggered) === 'true' ? (
                    <span style={{color: '#dc2626'}}>🚨 Triggered</span>
                  ) : (
                    <span style={{color: '#65a30d'}}>⏳ Pending</span>
                  )}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}