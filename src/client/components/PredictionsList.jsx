import React, { useEffect, useState } from 'react';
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
      const data = await service.getPredictions(100);
      setPredictions(data);
    } catch (error) {
      console.error('Failed to load predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    await loadPredictions();
    if (onRefresh) await onRefresh();
  };

  const handleCardClick = (prediction) => {
    service.openRecord(`${service.scope}_breach_prediction`, value(prediction.sys_id));
  };

  if (loading) {
    return <div className="loading">Loading breach predictions...</div>;
  }

  if (predictions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🔮</div>
        <h3>No Active Predictions</h3>
        <p>No SLA breach predictions are currently active</p>
        <button className="btn btn-primary" onClick={handleRefresh}>
          🔄 Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="predictions-list">
      <div className="card-header">
        <h2 className="card-title">
          <span>🔮</span>
          SLA Breach Predictions ({predictions.length})
        </h2>
        <div className="action-buttons">
          <button className="btn btn-secondary" onClick={handleRefresh}>
            🔄 Refresh
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => service.openListView(`${service.scope}_breach_prediction`, 'active=true')}
          >
            📋 View All
          </button>
        </div>
      </div>

      <div className="records-container">
        {predictions.map((prediction) => (
          <div 
            key={value(prediction.sys_id)} 
            className="record-card"
            onClick={() => handleCardClick(prediction)}
          >
            <div className="record-header">
              <div className="record-title">
                {display(prediction.task) || 'Unknown Task'}
              </div>
              <span className={`risk-badge ${value(prediction.breach_risk_level)}`}>
                {display(prediction.breach_risk_level)}
              </span>
            </div>
            
            <div className="record-details">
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
              <div className="detail-row">
                <span className="detail-label">Prediction Method:</span>
                <span className="detail-value">{display(prediction.prediction_method)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Predicted Breach:</span>
                <span className="detail-value">
                  {new Date(display(prediction.predicted_breach_time)).toLocaleString()}
                </span>
              </div>
              {value(prediction.escalation_triggered) === 'true' && (
                <div className="detail-row">
                  <span className="detail-label">Escalation:</span>
                  <span className="detail-value" style={{color: '#e53e3e'}}>✅ Triggered</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}