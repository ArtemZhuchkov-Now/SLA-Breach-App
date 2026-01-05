import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

/**
 * Default Configuration Records for SLA Breach Prediction Rules
 */

// Standard Thresholds Configuration
export const standardConfig = Record({
  $id: Now.ID['config-standard'],
  table: 'x_snc_sla_breach_2_prediction_config',
  data: {
    rule_name: 'Standard Thresholds',
    rule_type: 'threshold_based',
    medium_risk_threshold: 50,
    high_risk_threshold: 80,
    critical_risk_threshold: 95,
    imminent_time_threshold: '1 hour',
    auto_escalation_enabled: true,
    escalation_delay_minutes: 30,
    prediction_method: 'linear',
    active: true,
    description: 'Standard configuration with balanced risk thresholds suitable for most SLA types.'
  }
});

// Emergency Response Configuration
export const emergencyConfig = Record({
  $id: Now.ID['config-emergency'],
  table: 'x_snc_sla_breach_2_prediction_config',
  data: {
    rule_name: 'Emergency Response',
    rule_type: 'threshold_based',
    medium_risk_threshold: 30,
    high_risk_threshold: 60,
    critical_risk_threshold: 85,
    imminent_time_threshold: '30 minutes',
    auto_escalation_enabled: true,
    escalation_delay_minutes: 15,
    prediction_method: 'ml_model',
    active: false,
    description: 'Aggressive configuration for critical systems requiring immediate attention.'
  }
});

// Notification Only Configuration
export const notificationConfig = Record({
  $id: Now.ID['config-notification'],
  table: 'x_snc_sla_breach_2_prediction_config',
  data: {
    rule_name: 'Notification Only',
    rule_type: 'threshold_based',
    medium_risk_threshold: 50,
    high_risk_threshold: 80,
    critical_risk_threshold: 95,
    imminent_time_threshold: '2 hours',
    auto_escalation_enabled: false,
    escalation_delay_minutes: 60,
    prediction_method: 'historical',
    active: false,
    description: 'Conservative configuration that only tracks predictions without automatic escalations.'
  }
});