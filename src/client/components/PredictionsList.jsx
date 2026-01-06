import React, { useState, useEffect } from 'react';
import { display, value } from '../utils/fields.js';

export default function PredictionsList({ service, onRefresh }) {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPredictions();
  }, [service]);

  const loadPredictions = async () => {
    try {
      setLoading(true);
      const data = await service.getPredictions();
      setPredictions(data);
    } catch (error) {
      console.error('Failed to load predictions:', error);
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

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner">⏳</div>
        <p>Loading SLA breach predictions...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="card-header">
        <h2 className="card-title">
          <span>🔮</span>
          SLA Breach Predictions
        </h2>
        <div>
          <button 
            className="btn btn-primary"
            onClick={() => {
              loadPredictions();
              onRefresh();
            }}
            style={{ marginRight: '1rem' }}
          >
            🔄 Refresh
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => service.openNativeView('predictions')}
          >
            📋 Open in ServiceNow
          </button>
        </div>
      </div>

      {predictions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔮</div>
          <h3>No Predictions Found</h3>
          <p>No active SLA breach predictions are currently available.</p>
          <button 
            className="btn btn-primary" 
            onClick={() => service.openNativeView('predictions')}
          >
            📋 View All in ServiceNow
          </button>
        </div>
      ) : (
        <div className="records-container">
          {predictions.map((prediction) => (
            <div key={value(prediction.sys_id)} className="record-card">
              <div className="record-header">
                <div className="record-title">
                  {display(prediction.task)} - {display(prediction.sla_definition)}
                </div>
                <span 
                  className="risk-badge"
                  style={{ 
                    backgroundColor: getRiskColor(value(prediction.breach_risk_level)) + '20',
                    color: getRiskColor(value(prediction.breach_risk_level))
                  }}
                >
                  {display(prediction.breach_risk_level)}
                </span>
              </div>

              <div className="record-details">
                <div className="detail-row">
                  <span className="detail-label">Predicted Breach Time:</span>
                  <span className="detail-value">{formatTime(prediction.predicted_breach_time)}</span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">Confidence Score:</span>
                  <span className="detail-value">{display(prediction.confidence_score)}%</span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">Current Progress:</span>
                  <span className="detail-value">{display(prediction.current_percentage)}%</span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">Time Remaining:</span>
                  <span className="detail-value">{display(prediction.time_remaining)}</span>
                </div>
                
                {prediction.prediction_method && (
                  <div className="detail-row">
                    <span className="detail-label">Prediction Method:</span>
                    <span className="detail-value">{display(prediction.prediction_method)}</span>
                  </div>
                )}
                
                {prediction.notes && (
                  <div className="detail-row">
                    <span className="detail-label">Notes:</span>
                    <span className="detail-value">{display(prediction.notes)}</span>
                  </div>
                )}
              </div>

              <div className="action-buttons" style={{ marginTop: '1rem' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => service.openRecord('x_snc_sla_breach_2_breach_prediction', value(prediction.sys_id))}
                >
                  👁️ View Details
                </button>
                
                {value(prediction.task) && (
                  <button
                    className="btn btn-secondary"
                    onClick={() => service.openRecord('task', value(prediction.task))}
                  >
                    📋 View Task
                  </button>
                )}
                
                {display(prediction.escalation_triggered) === 'true' && (
                  <button
                    className="btn btn-secondary"
                    onClick={() => service.openNativeView('escalations', `prediction=${value(prediction.sys_id)}`)}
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
          onClick={() => service.openNativeView('predictions', 'active=true')}
        >
          📊 View All Active Predictions
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => service.openNativeView('predictions', 'breach_risk_level=critical^ORbreach_risk_level=imminent')}
        >
          ⚠️ View Critical Risk Only
        </button>
      </div>
    </div>
  );
}