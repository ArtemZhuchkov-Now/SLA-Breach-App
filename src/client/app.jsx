import React, { useState, useEffect, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import { SLAService } from './services/SLAService.js';
import Dashboard from './components/Dashboard.jsx';
import PredictionsList from './components/PredictionsList.jsx';
import EscalationsList from './components/EscalationsList.jsx';
import AtRiskSLAs from './components/AtRiskSLAs.jsx';
import './app.css';

function App() {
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
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('🚀 App component mounted');
    loadMetrics();
  }, [service]);

  const loadMetrics = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('📊 Loading metrics...');
      
      const metricsData = await service.getMetrics();
      console.log('✅ Metrics loaded:', metricsData);
      
      setMetrics(metricsData);
    } catch (error) {
      console.error('❌ Failed to load metrics:', error);
      setError(`Failed to load metrics: ${error.message}`);
      
      // Set fallback demo data
      setMetrics({
        totalPredictions: 25,
        activePredictions: 15,
        totalEscalations: 12,
        pendingEscalations: 4,
        atRiskSLAs: 8,
        criticalRisk: 3
      });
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

  const renderError = () => (
    <div className="error-container">
      <div className="error-message">
        <h3>⚠️ Connection Issue</h3>
        <p>{error}</p>
        <p className="error-detail">
          This may be due to authentication or table access permissions. 
          The dashboard is showing sample data for demonstration.
        </p>
        <button onClick={loadMetrics} className="retry-button">
          🔄 Retry Connection
        </button>
      </div>
    </div>
  );

  const renderCurrentView = () => {
    if (loading) {
      return (
        <div className="loading">
          <div className="loading-spinner">⏳</div>
          <p>Loading SLA data...</p>
          <p className="loading-detail">Connecting to ServiceNow APIs...</p>
        </div>
      );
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
        {error && (
          <div className="header-error">
            🔗 Using sample data - API connection issues detected
          </div>
        )}
      </header>
      
      {renderNavigation()}
      
      {error && renderError()}
      
      <main className="app-content">
        {renderCurrentView()}
      </main>
      
      <footer className="app-footer">
        <p>ServiceNow SLA Breach Prediction System • Last updated: {new Date().toLocaleTimeString()}</p>
      </footer>
    </div>
  );
}

// Render the app when the script loads
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));