import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { processSLABreachPrediction } from '../../server/sla-breach-predictor.js'

/**
 * SLA Breach Predictor Business Rule
 * Monitors task_sla records and triggers breach predictions and escalations
 */
export const sla_breach_predictor = BusinessRule({
  $id: Now.ID['sla-breach-predictor'],
  name: 'SLA Breach Predictor',
  table: 'task_sla',
  when: 'after',
  action: ['insert', 'update'],
  condition: "current.active == 'true' && (current.stage == 'in_progress' || current.stage == 'paused')",
  script: processSLABreachPrediction,
  order: 100,
  active: true,
  description: 'Automatically predicts SLA breaches and triggers escalations based on configurable rules'
})