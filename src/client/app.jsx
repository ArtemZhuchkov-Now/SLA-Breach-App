import React, { useState, useEffect, useMemo } from 'react';
import { SLAService } from './services/SLAService.js';
import Dashboard from './components/Dashboard.jsx';
import PredictionsList from './components/PredictionsList.jsx';
import EscalationsList from './components/EscalationsList.jsx';
import AtRiskSLAs from './components/AtRiskSLAs.jsx';
import './app.css';

export default function App() {
  const service = useMemo(() => new SLAService(), []);
  const [currentView, setCurrentView] = useState('dashboard');
  const [metrics, setMetrics] = useState({
    totalPredictions: 0,
    activePredictions: 0,
    totalEscalations: 0,
    pendingEscalations: 0,
    atRiskSLAs: 0,
    criticalRisk: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMetrics();
  }, [service]);

  const loadMetrics = async () => {
    try {
      setLoading(true);
      const metricsData = await service.getMetrics();
      setMetrics(metricsData);
    } catch (error) {
      console.error('Failed to load metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  const renderNavigation = () => (
    <nav className="nav-tabs">
      <button 
        className={`nav-tab ${currentView === 'dashboard' ? 'active' : ''}`}
        onClick={() => handleViewChange('dashboard')}
      >
        <span className="nav-icon">📊</span>
        Dashboard
      </button>
      <button 
        className={`nav-tab ${currentView === 'predictions' ? 'active' : ''}`}
        onClick={() => handleViewChange('predictions')}
      >
        <span className="nav-icon">🔮</span>
        Predictions ({metrics.activePredictions})
      </button>
      <button 
        className={`nav-tab ${currentView === 'escalations' ? 'active' : ''}`}
        onClick={() => handleViewChange('escalations')}
      >
        <span className="nav-icon">🚨</span>
        Escalations ({metrics.pendingEscalations})
      </button>
      <button 
        className={`nav-tab ${currentView === 'at-risk' ? 'active' : ''}`}
        onClick={() => handleViewChange('at-risk')}
      >
        <span className="nav-icon">⚠️</span>
        At-Risk SLAs ({metrics.criticalRisk})
      </button>
    </nav>
  );

  const renderCurrentView = () => {
    if (loading) {
      return <div className="loading">Loading SLA data...</div>;
    }

    switch (currentView) {
      case 'predictions':
        return <PredictionsList service={service} onRefresh={loadMetrics} />;
      case 'escalations':
        return <EscalationsList service={service} onRefresh={loadMetrics} />;
      case 'at-risk':
        return <AtRiskSLAs service={service} onRefresh={loadMetrics} />;
      default:
        return <Dashboard service={service} metrics={metrics} onRefresh={loadMetrics} />;
    }
  };

  return (
    <div className="sla-app">
      <header className="app-header">
        <h1>
          <span className="header-icon">🎯</span>
          SLA Breach Predictor
        </h1>
        <p className="app-subtitle">Proactive SLA monitoring and escalation management</p>
      </header>
      
      {renderNavigation()}
      
      <main className="app-content">
        {renderCurrentView()}
      </main>
    </div>
  );
}