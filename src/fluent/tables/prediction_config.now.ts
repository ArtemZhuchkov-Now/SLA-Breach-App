import '@servicenow/sdk/global'
import { 
  Table, 
  StringColumn, 
  DecimalColumn, 
  IntegerColumn, 
  BooleanColumn 
} from '@servicenow/sdk/core'

/**
 * Prediction Configuration Table
 * Stores configurable rules and thresholds for SLA breach predictions
 */
export const x_snc_sla_breach_2_prediction_config = Table({
  name: 'x_snc_sla_breach_2_prediction_config',
  label: 'Prediction Configuration',
  schema: {
    rule_name: StringColumn({
      label: 'Rule Name',
      mandatory: true,
      maxLength: 100
    }),
    rule_type: StringColumn({
      label: 'Rule Type',
      choices: {
        threshold_based: { label: 'Threshold Based', sequence: 0 },
        time_based: { label: 'Time Based', sequence: 1 },
        pattern_based: { label: 'Pattern Based', sequence: 2 }
      },
      dropdown: 'dropdown_with_none'
    }),
    medium_risk_threshold: DecimalColumn({
      label: 'Medium Risk Threshold (%)',
      default: 50
    }),
    high_risk_threshold: DecimalColumn({
      label: 'High Risk Threshold (%)',
      default: 80
    }),
    critical_risk_threshold: DecimalColumn({
      label: 'Critical Risk Threshold (%)',
      default: 95
    }),
    imminent_time_threshold: StringColumn({
      label: 'Imminent Time Threshold',
      default: '1 hour',
      maxLength: 50
    }),
    auto_escalation_enabled: BooleanColumn({
      label: 'Auto Escalation Enabled',
      default: true
    }),
    escalation_delay_minutes: IntegerColumn({
      label: 'Escalation Delay (Minutes)',
      default: 30
    }),
    prediction_method: StringColumn({
      label: 'Preferred Prediction Method',
      choices: {
        linear: { label: 'Linear Progression', sequence: 0 },
        historical: { label: 'Historical Pattern', sequence: 1 },
        ml_model: { label: 'Machine Learning Model', sequence: 2 }
      },
      dropdown: 'dropdown_with_none'
    }),
    active: BooleanColumn({
      label: 'Active',
      default: true
    }),
    description: StringColumn({
      label: 'Description',
      maxLength: 500
    })
  },
  display: 'rule_name',
  extensible: false,
  allow_web_service_access: true,
  accessible_from: 'public',
  actions: ['create', 'read', 'update', 'delete']
})