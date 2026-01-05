import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

/**
 * Realistic Incident Records with Various Severities and Types
 * These will be used as the basis for SLA monitoring and breach predictions
 */

// Critical Infrastructure Incidents
export const criticalDatabaseOutage = Record({
  $id: Now.ID['inc-db-outage'],
  table: 'incident',
  data: {
    number: 'INC0010001',
    short_description: 'Critical Database Server Outage - Production Environment',
    description: 'Primary production database server (DB-PROD-01) is completely unresponsive. All customer-facing applications are down. Initial investigation shows potential hardware failure on the primary storage array. This is affecting approximately 10,000 active users and all e-commerce transactions.',
    state: '2', // In Progress
    impact: '1', // High
    urgency: '1', // High  
    priority: '1', // Critical
    category: 'hardware',
    subcategory: 'server',
    active: true,
    caller_id: '6816f79cc0a8016401c5a33be04be441', // System Administrator
    opened_by: '6816f79cc0a8016401c5a33be04be441',
    assigned_to: '5137153cc611227c000bbd1bd8cd2005', // Database Admin
    assignment_group: '287ebd7da9fe198100f92cc8d1d2154e', // Database Team
    business_service: '27d32778c0a8000b00db970eeaa60f16', // Customer Portal
    cmdb_ci: 'b0fdfb01c0a8016e0133xx7137fbfc9f' // Database Server CI
  }
});

export const securityIncident = Record({
  $id: Now.ID['inc-security'],
  table: 'incident',
  data: {
    number: 'INC0010002', 
    short_description: 'Security Breach - Unauthorized Access Detected',
    description: 'Security monitoring systems have detected multiple failed login attempts followed by successful unauthorized access to the HR system. Potentially sensitive employee data may have been compromised. Immediate containment and forensic analysis required.',
    state: '2', // In Progress
    impact: '1', // High
    urgency: '1', // High
    priority: '1', // Critical
    category: 'security',
    subcategory: 'data breach',
    active: true,
    caller_id: '02826bf03710200044e0bfc8bcbe5d3f', // Security Manager
    opened_by: '02826bf03710200044e0bfc8bcbe5d3f',
    assigned_to: '569f0afdc611227b01dc67c9eac5eb72', // Security Analyst
    assignment_group: '6816f79cc0a8016401c5a33be04be441', // Security Team
    business_service: '2831a1054f2231000b5b17ba0310c71c', // HR Systems
    cmdb_ci: 'a47b6c9dc0a8000100b18ee5a9a2f7a4' // HR Application Server
  }
});

// High Priority Network Issues
export const networkConnectivity = Record({
  $id: Now.ID['inc-network'],
  table: 'incident', 
  data: {
    number: 'INC0010003',
    short_description: 'Network Connectivity Issues - Building A East Wing',
    description: 'Multiple users in Building A East Wing reporting intermittent network connectivity issues. Network switch SW-A-E-01 showing high error rates and packet loss. Affecting approximately 150 users including the finance department.',
    state: '2', // In Progress  
    impact: '2', // Medium
    urgency: '2', // Medium
    priority: '2', // High
    category: 'network',
    subcategory: 'connectivity',
    active: true,
    caller_id: '5137153cc611227c000bbd1bd8cd2007', // Network Admin
    opened_by: '5137153cc611227c000bbd1bd8cd2007',
    assigned_to: 'df41e7180a0a0b6500d42e8e4394f2c9', // Network Engineer
    assignment_group: 'db16ee42c0a8016e013fce9eed8b1e82', // Network Team
    business_service: '3c61d108c0a80100033a2c65dc4a8c7b', // Network Services
    cmdb_ci: 'ec19a5b9c0a8010e003e4de18fca2d9b' // Network Switch
  }
});

// Medium Priority Application Issues  
export const emailDeliveryIssues = Record({
  $id: Now.ID['inc-email'],
  table: 'incident',
  data: {
    number: 'INC0010004',
    short_description: 'Email Delivery Delays - Exchange Server Performance',
    description: 'Users reporting significant delays in email delivery, both internal and external. Exchange server showing high CPU utilization and queue backlog. Mail flow appears functional but severely degraded performance.',
    state: '2', // In Progress
    impact: '2', // Medium  
    urgency: '2', // Medium
    priority: '3', // Moderate
    category: 'software',
    subcategory: 'email',
    active: true,
    caller_id: '02fb0afdc611227b01dc67c9eac5eb72', // IT Support Manager
    opened_by: '02fb0afdc611227b01dc67c9eac5eb72',
    assigned_to: '20826bf03710200044e0bfc8bcbe5d3f', // Email Admin  
    assignment_group: '569f0afdc611227b01dc67c9eac5eb72', // Messaging Team
    business_service: 'b9fbc895c0a8016e00a5b2b7a02c5b93', // Email Services
    cmdb_ci: 'd41b53d0c0a801640133eee7137fbfc9' // Exchange Server
  }
});

// Service Request Records
export const hardwareReplacement = Record({
  $id: Now.ID['req-hardware'],
  table: 'sc_request',
  data: {
    number: 'REQ0010001',
    short_description: 'Hardware Replacement - Aging Server Refresh',  
    description: 'Scheduled replacement of aging web server WEB-PROD-03. Server is approaching end-of-life and showing performance degradation. Replacement planned during maintenance window.',
    state: '2', // In Progress
    impact: '3', // Low
    urgency: '3', // Low
    priority: '4', // Planning  
    category: 'hardware',
    active: true,
    opened_by: '5137153cc611227c000bbd1bd8cd2005',
    assigned_to: 'df41e7180a0a0b6500d42e8e4394f2c9',
    assignment_group: '287ebd7da9fe198100f92cc8d1d2154e'
  }
});

export const paymentSystemOutage = Record({
  $id: Now.ID['inc-payment'],
  table: 'incident',
  data: {
    number: 'INC0010005',
    short_description: 'Payment Processing System Down - Transaction Failures',
    description: 'Payment gateway experiencing complete outage. All customer payment transactions are failing with timeout errors. Third-party payment processor API appears to be unresponsive. Revenue impact estimated at $50K per hour.',
    state: '2', // In Progress
    impact: '1', // High
    urgency: '1', // High
    priority: '1', // Critical
    category: 'software',
    subcategory: 'payment processing',
    active: true,
    caller_id: '681ccaf9c0a8016400b98a06818d57c7', // Business Manager
    opened_by: '681ccaf9c0a8016400b98a06818d57c7', 
    assigned_to: '5137153cc611227c000bbd1bd8cd2005', // Senior Developer
    assignment_group: '6816f79cc0a8016401c5a33be04be441', // Application Team
    business_service: '27d32778c0a8000b00db970eeaa60f16', // E-commerce Platform
    cmdb_ci: 'b25a0a59c0a8016e003e4de18fca2d98' // Payment Gateway Server
  }
});

export const dataCenterCooling = Record({
  $id: Now.ID['inc-cooling'],
  table: 'incident', 
  data: {
    number: 'INC0010006',
    short_description: 'Data Center Cooling System Failure - Temperature Rising',
    description: 'Primary cooling unit in Data Center A has failed. Server room temperature rising rapidly from 68°F to current 85°F. Secondary cooling engaged but insufficient. Emergency maintenance required to prevent thermal shutdown of critical systems.',
    state: '2', // In Progress
    impact: '1', // High
    urgency: '1', // High  
    priority: '1', // Critical
    category: 'facilities',
    subcategory: 'hvac',
    active: true,
    caller_id: '681ccaf9c0a8016400b98a06818d57c7', // Facilities Manager
    opened_by: '681ccaf9c0a8016400b98a06818d57c7',
    assigned_to: '02826bf03710200044e0bfc8bcbe5d3f', // Facilities Technician
    assignment_group: '569f0afdc611227b01dc67c9eac5eb72', // Facilities Team  
    business_service: '3c61d108c0a80100033a2c65dc4a8c7b', // Data Center Services
    cmdb_ci: 'dc16f79cc0a8016401c5a33be04be441' // HVAC System
  }
});