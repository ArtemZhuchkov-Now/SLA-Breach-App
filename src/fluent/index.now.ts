import '@servicenow/sdk/global'

// Import and export all tables
export * from './tables/breach_prediction.now'
export * from './tables/breach_escalation.now'
export * from './tables/prediction_config.now'

// Import and export business rules
export * from './business-rules/sla-breach-predictor.now'

// Import and export UI pages
export * from './ui-pages/dashboard.now'

// Import and export configuration records
export * from './records/config-records.now'

// Import and export realistic sample data
export * from './records/realistic-incidents.now'
export * from './records/realistic-predictions.now'
export * from './records/realistic-escalations.now'