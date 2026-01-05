import React, { useEffect, useState } from 'react';
import { display, value } from '../utils/fields.js';

export default function EscalationsList({ service, onRefresh }) {
  const [escalations, setEscalations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEscalations();
  }, [service]);

  const loadEscalations = async () => {
    try {
      setLoading(true);
      const data = await service.getEscalations(100);
      setEscalations(data);
    } catch (error) {
      console.error('Failed to load escalations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    await loadEscalations();
    if (onRefresh) await onRefresh();
  };

  const handleCardClick = (escalation) => {
    service.openRecord(`${service.scope}_breach_escalation`, value(escalation.sys_id));
  };

  if (loading) {
    return <div className="loading">Loading escalations...</div>;
  }

  if (escalations.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🚨</div>
        <h3>No Active Escalations</h3>
        <p>No escalations are currently active</p>
        <button className="btn btn-primary" onClick={handleRefresh}>
          🔄 Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="escalations-list">
      <div className="card-header">
        <h2 className="card-title">
          <span>🚨</span>
          SLA Breach Escalations ({escalations.length})
        </h2>
        <div className="action-buttons">
          <button className="btn btn-secondary" onClick={handleRefresh}>
            🔄 Refresh
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => service.openListView(`${service.scope}_breach_escalation`, 'active=true')}
          >
            📋 View All
          </button>
        </div>
      </div>

      <div className="records-container">
        {escalations.map((escalation) => (
          <div 
            key={value(escalation.sys_id)} 
            className="record-card"
            onClick={() => handleCardClick(escalation)}
          >
            <div className="record-header">
              <div className="record-title">
                {display(escalation.escalation_type)} Escalation
              </div>
              <span className={`status-badge ${value(escalation.status)}`}>
                {display(escalation.status)}
              </span>
            </div>
            
            <div className="record-details">
              <div className="detail-row">
                <span className="detail-label">Escalation Level:</span>
                <span className="detail-value">{display(escalation.escalation_level)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Triggered:</span>
                <span className="detail-value">
                  {new Date(display(escalation.triggered_time)).toLocaleString()}
                </span>
              </div>
              {display(escalation.escalated_to) && (
                <div className="detail-row">
                  <span className="detail-label">Escalated To:</span>
                  <span className="detail-value">{display(escalation.escalated_to)}</span>
                </div>
              )}
              {display(escalation.escalated_to_group) && (
                <div className="detail-row">
                  <span className="detail-label">Escalated Group:</span>
                  <span className="detail-value">{display(escalation.escalated_to_group)}</span>
                </div>
              )}
              {display(escalation.escalation_reason) && (
                <div className="detail-row">
                  <span className="detail-label">Reason:</span>
                  <span className="detail-value">{display(escalation.escalation_reason)}</span>
                </div>
              )}
              {display(escalation.action_taken) && (
                <div className="detail-row">
                  <span className="detail-label">Action Taken:</span>
                  <span className="detail-value">{display(escalation.action_taken)}</span>
                </div>
              )}
              {display(escalation.completed_time) && (
                <div className="detail-row">
                  <span className="detail-label">Completed:</span>
                  <span className="detail-value">
                    {new Date(display(escalation.completed_time)).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}