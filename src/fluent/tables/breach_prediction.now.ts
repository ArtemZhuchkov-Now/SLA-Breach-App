import '@servicenow/sdk/global'
import { 
  Table, 
  ReferenceColumn, 
  DateTimeColumn, 
  DecimalColumn, 
  StringColumn, 
  BooleanColumn 
} from '@servicenow/sdk/core'

/**
 * SLA Breach Prediction Table
 * Stores predictions about potential SLA breaches with confidence scores and risk levels
 */
export const x_snc_sla_breach_2_breach_prediction = Table({
  name: 'x_snc_sla_breach_2_breach_prediction',
  label: 'SLA Breach Prediction',
  schema: {
    task_sla: ReferenceColumn({
      label: 'Task SLA',
      referenceTable: 'task_sla',
      mandatory: true
    }),
    task: ReferenceColumn({
      label: 'Task',  
      referenceTable: 'task',
      mandatory: true
    }),
    sla_definition: ReferenceColumn({
      label: 'SLA Definition',
      referenceTable: 'contract_sla',
      mandatory: true
    }),
    predicted_breach_time: DateTimeColumn({
      label: 'Predicted Breach Time',
      mandatory: true
    }),
    confidence_score: DecimalColumn({
      label: 'Confidence Score (%)',
      mandatory: true
    }),
    current_percentage: DecimalColumn({
      label: 'Current SLA Completion %'
    }),
    time_remaining: StringColumn({
      label: 'Time Remaining',
      maxLength: 100
    }),
    breach_risk_level: StringColumn({
      label: 'Breach Risk Level',
      choices: {
        low: { label: 'Low', sequence: 0 },
        medium: { label: 'Medium', sequence: 1 },
        high: { label: 'High', sequence: 2 },
        critical: { label: 'Critical', sequence: 3 },
        imminent: { label: 'Imminent', sequence: 4 }
      },
      dropdown: 'dropdown_with_none'
    }),
    prediction_method: StringColumn({
      label: 'Prediction Method',
      choices: {
        linear: { label: 'Linear Progression', sequence: 0 },
        historical: { label: 'Historical Pattern', sequence: 1 },
        ml_model: { label: 'Machine Learning Model', sequence: 2 },
        manual: { label: 'Manual Assessment', sequence: 3 }
      },
      dropdown: 'dropdown_with_none'
    }),
    escalation_triggered: BooleanColumn({
      label: 'Escalation Triggered',
      default: false
    }),
    escalation_time: DateTimeColumn({
      label: 'Escalation Time'
    }),
    active: BooleanColumn({
      label: 'Active',
      default: true
    }),
    notes: StringColumn({
      label: 'Notes',
      maxLength: 1000
    })
  },
  display: 'task',
  extensible: false,
  allow_web_service_access: true,
  accessible_from: 'public',
  actions: ['create', 'read', 'update', 'delete']
})