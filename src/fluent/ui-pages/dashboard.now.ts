import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import dashboardPage from '../../client/index.html';

/**
 * SLA Breach Predictor Dashboard
 * Modern, responsive dashboard for monitoring SLA breach predictions and escalations
 */
export const sla_breach_dashboard = UiPage({
  $id: Now.ID['sla-breach-dashboard'],
  endpoint: 'x_snc_sla_breach_2_dashboard.do',
  html: dashboardPage,
  direct: true
});