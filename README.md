# 🎯 SLA Breach Predictor

A modern ServiceNow application that proactively monitors SLA performance and predicts potential breaches before they occur, enabling teams to take preventive action and maintain service quality.

![ServiceNow](https://img.shields.io/badge/ServiceNow-Compatible-green)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)

## 🚀 Overview

The SLA Breach Predictor transforms reactive SLA management into proactive service excellence. Instead of responding to breaches after they happen, this application uses predictive analytics to identify at-risk SLAs and automatically triggers escalation workflows to prevent violations.

### ✨ Key Features

- **🔮 Predictive Analytics** - AI-powered breach prediction with confidence scoring
- **🚨 Automated Escalations** - Multi-level escalation workflows triggered by predictions
- **📊 Real-time Dashboard** - Modern React interface with live metrics and monitoring
- **⚠️ Risk Assessment** - Color-coded risk levels from low to imminent
- **🔗 ServiceNow Integration** - Seamless navigation to native ServiceNow views
- **📈 Activity Monitoring** - Real-time feed of predictions and escalation actions
- **🎯 Configurable Predictions** - Customizable prediction algorithms and thresholds

## 🖼️ Screenshots

### Dashboard Overview
*Modern dashboard showing SLA metrics, recent activity, and quick actions*

### Predictions Management
*Individual prediction cards with detailed risk assessment and action buttons*

### Escalation Tracking
*Comprehensive escalation management with status tracking and results*

## 🏗️ Architecture

```
├── 📊 Frontend (React)
│   ├── Dashboard Component
│   ├── Predictions List
│   ├── Escalations Management
│   └── At-Risk SLAs View
├── 🗄️ Backend (ServiceNow)
│   ├── Breach Prediction Table
│   ├── Breach Escalation Table
│   ├── Prediction Configuration
│   └── Business Rules
└── 🔌 Integration
    ├── ServiceNow Table API
    ├── Cross-table Navigation
    └── Real-time Data Sync
```

## 🚀 Getting Started

### Prerequisites

- ServiceNow instance (Developer or higher)
- ServiceNow SDK installed
- Node.js 18+ (for development)
- ServiceNow IDE or VS Code with ServiceNow extension

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/sla-breach-predictor.git
   cd sla-breach-predictor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure ServiceNow connection**
   ```bash
   # Update now.config.json with your instance details
   snc configure
   ```

4. **Build and deploy**
   ```bash
   npm run build
   npm run deploy
   ```

### Quick Setup

1. **Deploy to ServiceNow**
   - Build and deploy the application to your ServiceNow instance
   - The application will create the necessary tables and business rules

2. **Access the Dashboard**
   - Navigate to: `https://yourinstance.service-now.com/x_snc_sla_breach_2_monitor.do`
   - The dashboard will display sample data initially

3. **Configure Predictions**
   - Access the Prediction Configuration table to customize algorithms
   - Set up business rules for your specific SLA definitions

## 📱 Usage Guide

### Dashboard Navigation

- **📊 Dashboard** - Overview metrics and recent activity
- **🔮 Predictions** - Individual breach predictions with details
- **🚨 Escalations** - Escalation tracking and management
- **⚠️ At-Risk SLAs** - Prioritized view of high-risk SLAs

### Key Workflows

1. **Monitoring Predictions**
   - Review predicted breach times and confidence scores
   - Assess risk levels (Low → Medium → High → Critical → Imminent)
   - Take preventive actions based on recommendations

2. **Managing Escalations**
   - Track escalation status and assigned personnel
   - Review escalation outcomes and effectiveness
   - Adjust escalation triggers based on results

3. **ServiceNow Integration**
   - Click "📋 Open in ServiceNow" to access native views
   - Use "👁️ View Details" to open individual records
   - Navigate between related records seamlessly

## ⚙️ Configuration

### Prediction Settings

Configure prediction algorithms in the Prediction Configuration table:

- **Prediction Method** - Linear, Historical, ML Model, Manual
- **Confidence Thresholds** - Minimum confidence for escalation triggers
- **Risk Level Mapping** - Time-based risk level assignments
- **Escalation Triggers** - Automated escalation conditions

### Escalation Workflows

Customize escalation processes:

- **Escalation Levels** - Team Lead → Manager → Director → Executive
- **Escalation Types** - Notification, Reassignment, Priority Increase
- **Escalation Timing** - Based on prediction confidence and time remaining
- **Escalation Recipients** - Users and groups for each level

## 🛠️ Development

### Project Structure

```
src/
├── client/                 # React frontend
│   ├── components/         # React components
│   ├── services/          # API services
│   ├── utils/             # Utility functions
│   └── app.css           # Styling
├── fluent/                # ServiceNow metadata
│   ├── tables/           # Table definitions
│   ├── business-rules/   # Business logic
│   ├── records/         # Sample data
│   └── ui-pages/        # UI Page definitions
└── server/               # Server-side scripts
```

### Development Workflow

1. **Local Development**
   ```bash
   npm run dev          # Start development server
   npm run build        # Build application
   npm run deploy       # Deploy to ServiceNow
   ```

2. **Code Standards**
   - ESLint for JavaScript linting
   - Prettier for code formatting
   - ServiceNow Fluent DSL for metadata

3. **Testing**
   - Unit tests for React components
   - Integration tests for ServiceNow APIs
   - End-to-end testing for user workflows

## 🔧 API Reference

### SLA Service Methods

```javascript
// Get prediction metrics
await service.getMetrics()

// Retrieve predictions
await service.getPredictions(limit)

// Fetch escalations
await service.getEscalations(limit)

// Get at-risk SLAs
await service.getAtRiskSLAs(limit)

// Open ServiceNow records
service.openRecord(table, sysId)
service.openNativeView(type, filter)
```

### Data Models

**Breach Prediction**
- `task_sla` - Reference to Task SLA
- `predicted_breach_time` - Predicted breach timestamp
- `confidence_score` - Prediction confidence (0-100%)
- `breach_risk_level` - Risk assessment level
- `current_percentage` - SLA completion percentage

**Breach Escalation**
- `prediction` - Reference to breach prediction
- `escalation_type` - Type of escalation action
- `escalation_level` - Escalation hierarchy level
- `status` - Current escalation status
- `action_taken` - Description of actions performed

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow ServiceNow development best practices
- Write comprehensive tests for new features
- Update documentation for any API changes
- Ensure responsive design for all UI components

## 🐛 Troubleshooting

### Common Issues

**Dashboard not loading (404 errors)**
- Ensure the UI Page endpoint doesn't conflict with ServiceNow naming conventions
- Check that all script references are properly configured

**API connection failures**
- Verify table web service access is enabled
- Check user permissions for table access
- Confirm authentication tokens are properly configured

**Missing data in dashboard**
- Run the business rule to generate sample predictions
- Verify sample records are created in prediction tables
- Check API query filters and permissions

### Support

- 📧 Email: support@yourcompany.com
- 💬 Slack: #sla-breach-predictor
- 📖 Documentation: [Wiki](https://github.com/yourusername/sla-breach-predictor/wiki)
- 🐛 Bug Reports: [Issues](https://github.com/yourusername/sla-breach-predictor/issues)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏆 Acknowledgments

- ServiceNow community for development best practices
- React team for the excellent frontend framework
- Contributors who helped improve this application

## 🚀 Roadmap

### Version 2.0
- [ ] Machine learning integration for improved predictions
- [ ] Advanced analytics and reporting dashboard
- [ ] Mobile-responsive design enhancements
- [ ] Integration with external monitoring tools

### Version 2.1
- [ ] Custom notification channels (Slack, Teams, Email)
- [ ] Automated remediation actions
- [ ] Historical trend analysis
- [ ] Performance metrics and KPIs

---

**Built with ❤️ for ServiceNow administrators and IT service management teams**

*Transform your SLA management from reactive to proactive with intelligent breach prediction and automated escalation workflows.*