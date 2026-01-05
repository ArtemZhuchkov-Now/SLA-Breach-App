import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

/**
 * Realistic SLA Breach Prediction Records
 * Connected to actual incidents and task_sla records for demonstration
 */

// Critical Database Outage - Imminent Breach
export const dbOutagePrediction = Record({
  $id: Now.ID['pred-db-outage'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '0b9cecb02fdaf690d00abc0cbfa4e381', // Existing task_sla
    task: 'db_outage_task_ref', // Will reference incident
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12', // Existing SLA
    predicted_breach_time: '2024-12-20 16:15:00',
    confidence_score: 95,
    current_percentage: 8,
    time_remaining: '20 minutes',
    breach_risk_level: 'imminent',
    prediction_method: 'ml_model',
    escalation_triggered: true,
    escalation_time: '2024-12-20 15:45:00',
    active: true,
    notes: 'Critical database outage affecting all production systems. Immediate executive attention required.'
  }
});

// Security Incident - Critical Risk
export const securityPrediction = Record({
  $id: Now.ID['pred-security'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '039cacb02fdaf690d00abc0cbfa4e3e2', // Existing task_sla
    task: 'security_incident_ref', // Will reference security incident
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-20 17:30:00',
    confidence_score: 92,
    current_percentage: 25,
    time_remaining: '1 hour, 45 minutes',
    breach_risk_level: 'critical',
    prediction_method: 'linear',
    escalation_triggered: true,
    escalation_time: '2024-12-20 15:50:00',
    active: true,
    notes: 'Security breach investigation must be completed within SLA timeframe to meet compliance requirements.'
  }
});

// Payment System - Imminent Breach
export const paymentSystemPrediction = Record({
  $id: Now.ID['pred-payment'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '4b9cecb02fdaf690d00abc0cbfa4e34a', // Existing task_sla
    task: 'payment_system_ref', // Will reference payment incident
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-20 16:00:00',
    confidence_score: 97,
    current_percentage: 5,
    time_remaining: '15 minutes',
    breach_risk_level: 'imminent',
    prediction_method: 'historical',
    escalation_triggered: true,
    escalation_time: '2024-12-20 15:30:00',
    active: true,
    notes: 'Payment system outage causing significant revenue impact. Emergency response activated.'
  }
});

// Data Center Cooling - Critical Risk
export const coolingSystemPrediction = Record({
  $id: Now.ID['pred-cooling'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '7e9cacb02fdaf690d00abc0cbfa4e380', // Existing task_sla
    task: 'cooling_system_ref', // Will reference cooling incident
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-20 16:45:00',
    confidence_score: 89,
    current_percentage: 18,
    time_remaining: '1 hour',
    breach_risk_level: 'critical',
    prediction_method: 'ml_model',
    escalation_triggered: true,
    escalation_time: '2024-12-20 15:35:00',
    active: true,
    notes: 'Data center cooling failure could result in catastrophic system shutdown if not resolved quickly.'
  }
});

// Network Connectivity - High Risk
export const networkPrediction = Record({
  $id: Now.ID['pred-network'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '329cacb02fdaf690d00abc0cbfa4e3b7', // Existing task_sla
    task: 'network_connectivity_ref', // Will reference network incident
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-20 19:00:00',
    confidence_score: 78,
    current_percentage: 40,
    time_remaining: '3 hours, 15 minutes',
    breach_risk_level: 'high',
    prediction_method: 'historical',
    escalation_triggered: false,
    active: true,
    notes: 'Network connectivity issues affecting Building A East Wing. Monitoring for escalation triggers.'
  }
});

// Email System - High Risk
export const emailPrediction = Record({
  $id: Now.ID['pred-email'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: 'a69cacb02fdaf690d00abc0cbfa4e356', // Existing task_sla
    task: 'email_delivery_ref', // Will reference email incident
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-20 20:30:00',
    confidence_score: 81,
    current_percentage: 45,
    time_remaining: '4 hours, 45 minutes',
    breach_risk_level: 'high',
    prediction_method: 'linear',
    escalation_triggered: true,
    escalation_time: '2024-12-20 16:00:00',
    active: true,
    notes: 'Email delivery delays impacting business communication. Performance degradation trending toward SLA breach.'
  }
});

// Hardware Replacement - Medium Risk
export const hardwarePrediction = Record({
  $id: Now.ID['pred-hardware'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '129c6cb02fdaf690d00abc0cbfa4e3ab', // Existing task_sla
    task: 'hardware_replacement_ref', // Will reference hardware request
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-21 14:00:00',
    confidence_score: 72,
    current_percentage: 62,
    time_remaining: '22 hours, 15 minutes',
    breach_risk_level: 'medium',
    prediction_method: 'linear',
    escalation_triggered: false,
    active: true,
    notes: 'Scheduled hardware replacement proceeding on schedule. Low risk of SLA breach with current progress.'
  }
});

// Additional Predictions for Variety
export const webAppPerformance = Record({
  $id: Now.ID['pred-webapp'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '269c6cb02fdaf690d00abc0cbfa4e3ee', // Existing task_sla
    task: 'web_app_performance_ref',
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-20 21:15:00',
    confidence_score: 76,
    current_percentage: 48,
    time_remaining: '5 hours, 30 minutes',
    breach_risk_level: 'high',
    prediction_method: 'historical',
    escalation_triggered: false,
    active: true,
    notes: 'Web application performance degradation during peak usage hours. Trending toward potential SLA breach.'
  }
});

export const apiGatewayIssue = Record({
  $id: Now.ID['pred-api'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '129c6cb02fdaf690d00abc0cbfa4e38d', // Existing task_sla
    task: 'api_gateway_ref',
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-20 17:45:00',
    confidence_score: 88,
    current_percentage: 30,
    time_remaining: '2 hours',
    breach_risk_level: 'critical',
    prediction_method: 'ml_model',
    escalation_triggered: true,
    escalation_time: '2024-12-20 16:10:00',
    active: true,
    notes: 'API Gateway showing high error rates and increased response times. Critical for all integrations.'
  }
});

export const backupSystemVerification = Record({
  $id: Now.ID['pred-backup'],
  table: 'x_snc_sla_breach_2_breach_prediction',
  data: {
    task_sla: '8e9c6cb02fdaf690d00abc0cbfa4e317', // Existing task_sla
    task: 'backup_verification_ref',
    sla_definition: 'ebe0c4e4c3f71110da915e683640dd12',
    predicted_breach_time: '2024-12-21 10:00:00',
    confidence_score: 69,
    current_percentage: 58,
    time_remaining: '18 hours, 15 minutes',
    breach_risk_level: 'medium',
    prediction_method: 'linear',
    escalation_triggered: false,
    active: true,
    notes: 'Backup system verification taking longer than expected but still within acceptable parameters.'
  }
});