import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

/**
 * Realistic SLA Breach Escalation Records
 * Connected to the prediction records and showing various escalation scenarios
 */

// Database Outage - Executive Emergency Response
export const dbOutageEscalation = Record({
  $id: Now.ID['esc-db-outage'],
  table: 'x_snc_sla_breach_2_breach_escalation',
  data: {
    prediction: 'pred_db_outage_ref', // References prediction
    task_sla: '0b9cecb02fdaf690d00abc0cbfa4e381',
    escalation_type: 'emergency_response',
    escalation_level: 'level_4_executive',
    escalated_to: '681ccaf9c0a8016400b98a06818d57c7', // CTO
    triggered_time: '2024-12-20 15:45:00',
    status: 'in_progress',
    escalation_reason: 'Critical database outage affecting all production systems and customer access',
    action_taken: 'Executive team activated, emergency response procedures initiated, vendor support engaged, war room established',
    active: true
  }
});

// Security Incident - Director Level Response
export const securityEscalation = Record({
  $id: Now.ID['esc-security'],
  table: 'x_snc_sla_breach_2_breach_escalation',
  data: {
    prediction: 'pred_security_ref', // References prediction
    task_sla: '039cacb02fdaf690d00abc0cbfa4e3e2',
    escalation_type: 'manager_notification',
    escalation_level: 'level_3_director',
    escalated_to: '02826bf03710200044e0bfc8bcbe5d3f', // Security Director
    triggered_time: '2024-12-20 15:50:00',
    completed_time: '2024-12-20 16:15:00',
    status: 'completed',
    escalation_reason: 'Security breach investigation approaching SLA deadline with compliance implications',
    action_taken: 'Security director briefed, additional forensics team assigned, external security consultants engaged',
    result: 'Investigation accelerated, containment measures reinforced, preliminary forensics completed within SLA',
    active: true
  }
});

// Payment System - Emergency Executive Response  
export const paymentEscalation = Record({
  $id: Now.ID['esc-payment'],
  table: 'x_snc_sla_breach_2_breach_escalation',
  data: {
    prediction: 'pred_payment_ref', // References prediction
    task_sla: '4b9cecb02fdaf690d00abc0cbfa4e34a',
    escalation_type: 'emergency_response',
    escalation_level: 'level_4_executive',
    escalated_to: '681ccaf9c0a8016400b98a06818d57c7', // CEO
    triggered_time: '2024-12-20 15:30:00',
    status: 'in_progress',
    escalation_reason: 'Payment system outage causing $50K/hour revenue impact, imminent SLA breach',
    action_taken: 'CEO notified, emergency leadership team activated, third-party vendor escalation initiated, backup payment processor being evaluated',
    active: true
  }
});

// Cooling System - Facilities Emergency Response
export const coolingEscalation = Record({
  $id: Now.ID['esc-cooling'],
  table: 'x_snc_sla_breach_2_breach_escalation',
  data: {
    prediction: 'pred_cooling_ref', // References prediction
    task_sla: '7e9cacb02fdaf690d00abc0cbfa4e380',
    escalation_type: 'emergency_response',
    escalation_level: 'level_3_director',
    escalated_to: '569f0afdc611227b01dc67c9eac5eb72', // Operations Director
    triggered_time: '2024-12-20 15:35:00',
    status: 'in_progress',
    escalation_reason: 'Data center cooling failure threatening critical infrastructure shutdown',
    action_taken: 'Emergency facilities team dispatched, backup cooling systems activated, preventive server shutdown procedures prepared, vendor emergency support contacted',
    active: true
  }
});

// Email System - Team Lead Reassignment
export const emailEscalation = Record({
  $id: Now.ID['esc-email'],
  table: 'x_snc_sla_breach_2_breach_escalation',
  data: {
    prediction: 'pred_email_ref', // References prediction
    task_sla: 'a69cacb02fdaf690d00abc0cbfa4e356',
    escalation_type: 'reassignment',
    escalation_level: 'level_2_manager',
    escalated_to: '5137153cc611227c000bbd1bd8cd2005', // Senior Email Engineer
    escalated_to_group: '569f0afdc611227b01dc67c9eac5eb72', // Senior Infrastructure Team
    triggered_time: '2024-12-20 16:00:00',
    completed_time: '2024-12-20 16:45:00',
    status: 'completed',
    escalation_reason: 'Email delivery delays approaching SLA breach threshold',
    action_taken: 'Ticket reassigned to senior infrastructure team, priority elevated to P1, additional resources allocated for Exchange server optimization',
    result: 'Performance optimization applied, email queue cleared, delivery delays resolved within SLA',
    active: true
  }
});

// API Gateway - Manager Notification
export const apiGatewayEscalation = Record({
  $id: Now.ID['esc-api'],
  table: 'x_snc_sla_breach_2_breach_escalation',
  data: {
    prediction: 'pred_api_ref', // References prediction
    task_sla: '129c6cb02fdaf690d00abc0cbfa4e38d',
    escalation_type: 'manager_notification',
    escalation_level: 'level_2_manager',
    escalated_to: 'df41e7180a0a0b6500d42e8e4394f2c9', // Architecture Manager
    triggered_time: '2024-12-20 16:10:00',
    status: 'pending',
    escalation_reason: 'API Gateway performance degradation affecting all system integrations',
    action_taken: 'Architecture manager notified, performance analysis initiated, load balancer configuration under review',
    active: true
  }
});

// Example of Failed Escalation
export const failedNotificationEscalation = Record({
  $id: Now.ID['esc-failed'],
  table: 'x_snc_sla_breach_2_breach_escalation',
  data: {
    prediction: 'pred_backup_ref', // References prediction
    task_sla: '8e9c6cb02fdaf690d00abc0cbfa4e317',
    escalation_type: 'notification',
    escalation_level: 'level_1_team_lead',
    escalated_to: '20826bf03710200044e0bfc8bcbe5d3f', // Team Lead
    triggered_time: '2024-12-19 14:30:00',
    completed_time: '2024-12-19 15:00:00',
    status: 'failed',
    escalation_reason: 'Automated escalation test - backup verification delays',
    action_taken: 'Notification email sent to team lead',
    result: 'Email delivery failed due to invalid address, escalation rules updated, manual notification completed',
    active: true
  }
});

// Priority Increase Escalation
export const priorityIncreaseEscalation = Record({
  $id: Now.ID['esc-priority'],
  table: 'x_snc_sla_breach_2_breach_escalation',
  data: {
    prediction: 'pred_webapp_ref', // References prediction
    task_sla: '269c6cb02fdaf690d00abc0cbfa4e3ee',
    escalation_type: 'priority_increase',
    escalation_level: 'level_1_team_lead',
    escalated_to: '02fb0afdc611227b01dc67c9eac5eb72', // Application Team Lead
    triggered_time: '2024-12-20 16:30:00',
    status: 'completed',
    escalation_reason: 'Web application performance issues during peak hours approaching SLA risk',
    action_taken: 'Incident priority increased from P3 to P2, additional monitoring enabled, performance team engaged',
    result: 'Priority escalated successfully, performance optimization in progress',
    active: true
  }
});