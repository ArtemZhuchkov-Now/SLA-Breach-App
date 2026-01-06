import React, { useState, useEffect } from 'react';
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
      const data = await service.getEscalations();
      setEscalations(data);
    } catch (error) {
      console.error('Failed to load escalations:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return '#c05621';
      case 'in_progress': return '#2c5282';
      case 'completed': return '#22543d';
      case 'failed': return '#c53030';
      case 'cancelled': return '#4a5568';
      default: return '#718096';
    }
  };

  const formatTime = (timeField) => {
    const timeStr = display(timeField);
    if (!timeStr) return 'Not set';
    
    try {
      const date = new Date(timeStr);
      return date.toLocaleString();
    } catch (e) {
      return timeStr;
    }
  };

  const getEscalationIcon = (type) => {
    switch (value(type)?.toLowerCase()) {
      case 'notification': return '📧';
      case 'reassignment': return '👤';
      case 'priority_increase': return '🔺';
      case 'manager_notification': return '👔';
      case 'emergency_response': return '🚨';
      default: return '⚡';
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner">⏳</div>
        <p>Loading escalations...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="card-header">
        <h2 className="card-title">
          <span>🚨</span>
          SLA Breach Escalations
        </h2>
        <div>
          <button 
            className="btn btn-primary"
            onClick={() => {
              loadEscalations();
              onRefresh();
            }}
            style={{ marginRight: '1rem' }}
          >
            🔄 Refresh
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => service.openNativeView('escalations')}
          >
            📋 Open in ServiceNow
          </button>
        </div>
      </div>

      {escalations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🚨</div>
          <h3>No Escalations Found</h3>
          <p>No escalations are currently active or recorded.</p>
          <button 
            className="btn btn-primary" 
            onClick={() => service.openNativeView('escalations')}
          >
            📋 View All in ServiceNow
          </button>
        </div>
      ) : (
        <div className="records-container">
          {escalations.map((escalation) => (
            <div key={value(escalation.sys_id)} className="record-card">
              <div className="record-header">
                <div className="record-title">
                  {getEscalationIcon(escalation.escalation_type)} {display(escalation.escalation_type)}
                </div>
                <span 
                  className="status-badge"
                  style={{ 
                    backgroundColor: getStatusColor(value(escalation.status)) + '20',
                    color: getStatusColor(value(escalation.status))
                  }}
                >
                  {display(escalation.status)}
                </span>
              </div>

              <div className="record-details">
                <div className="detail-row">
                  <span className="detail-label">Escalation Level:</span>
                  <span className="detail-value">{display(escalation.escalation_level)}</span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">Triggered Time:</span>
                  <span className="detail-value">{formatTime(escalation.triggered_time)}</span>
                </div>
                
                {escalation.escalated_to && (
                  <div className="detail-row">
                    <span className="detail-label">Escalated To:</span>
                    <span className="detail-value">{display(escalation.escalated_to)}</span>
                  </div>
                )}
                
                {escalation.escalated_to_group && (
                  <div className="detail-row">
                    <span className="detail-label">Escalated To Group:</span>
                    <span className="detail-value">{display(escalation.escalated_to_group)}</span>
                  </div>
                )}
                
                {escalation.completed_time && (
                  <div className="detail-row">
                    <span className="detail-label">Completed Time:</span>
                    <span className="detail-value">{formatTime(escalation.completed_time)}</span>
                  </div>
                )}
                
                {escalation.escalation_reason && (
                  <div className="detail-row">
                    <span className="detail-label">Reason:</span>
                    <span className="detail-value">{display(escalation.escalation_reason)}</span>
                  </div>
                )}
                
                {escalation.action_taken && (
                  <div className="detail-row">
                    <span className="detail-label">Action Taken:</span>
                    <span className="detail-value">{display(escalation.action_taken)}</span>
                  </div>
                )}
                
                {escalation.result && (
                  <div className="detail-row">
                    <span className="detail-label">Result:</span>
                    <span className="detail-value">{display(escalation.result)}</span>
                  </div>
                )}
              </div>

              <div className="action-buttons" style={{ marginTop: '1rem' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => service.openRecord('x_snc_sla_breach_2_breach_escalation', value(escalation.sys_id))}
                >
                  👁️ View Details
                </button>
                
                {value(escalation.prediction) && (
                  <button
                    className="btn btn-secondary"
                    onClick={() => service.openRecord('x_snc_sla_breach_2_breach_prediction', value(escalation.prediction))}
                  >
                    🔮 View Prediction
                  </button>
                )}
                
                {value(escalation.task_sla) && (
                  <button
                    className="btn btn-secondary"
                    onClick={() => service.openRecord('task_sla', value(escalation.task_sla))}
                  >
                    📋 View SLA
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
          onClick={() => service.openNativeView('escalations', 'active=true')}
        >
          📊 View All Active Escalations
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => service.openNativeView('escalations', 'status=pending^ORstatus=in_progress')}
        >
          ⏳ View Pending/In Progress
        </button>
      </div>
    </div>
  );
}