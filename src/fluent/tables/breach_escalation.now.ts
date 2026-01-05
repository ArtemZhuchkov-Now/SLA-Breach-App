import '@servicenow/sdk/global'
import { 
  Table, 
  ReferenceColumn, 
  DateTimeColumn, 
  StringColumn, 
  BooleanColumn 
} from '@servicenow/sdk/core'

/**
 * SLA Breach Escalation Table
 * Tracks escalation actions triggered by breach predictions
 */
export const x_snc_sla_breach_2_breach_escalation = Table({
  name: 'x_snc_sla_breach_2_breach_escalation',
  label: 'SLA Breach Escalation',
  schema: {
    prediction: ReferenceColumn({
      label: 'Breach Prediction',
      referenceTable: 'x_snc_sla_breach_2_breach_prediction',
      mandatory: true
    }),
    task_sla: ReferenceColumn({
      label: 'Task SLA',
      referenceTable: 'task_sla',
      mandatory: true
    }),
    escalation_type: StringColumn({
      label: 'Escalation Type',
      choices: {
        notification: { label: 'Notification', sequence: 0 },
        reassignment: { label: 'Task Reassignment', sequence: 1 },
        priority_increase: { label: 'Priority Increase', sequence: 2 },
        manager_notification: { label: 'Manager Notification', sequence: 3 },
        emergency_response: { label: 'Emergency Response', sequence: 4 }
      },
      dropdown: 'dropdown_with_none'
    }),
    escalation_level: StringColumn({
      label: 'Escalation Level',
      choices: {
        level_1_team_lead: { label: 'Level 1 - Team Lead', sequence: 0 },
        level_2_manager: { label: 'Level 2 - Manager', sequence: 1 },
        level_3_director: { label: 'Level 3 - Director', sequence: 2 },
        level_4_executive: { label: 'Level 4 - Executive', sequence: 3 }
      },
      dropdown: 'dropdown_with_none'
    }),
    escalated_to: ReferenceColumn({
      label: 'Escalated To User',
      referenceTable: 'sys_user'
    }),
    escalated_to_group: ReferenceColumn({
      label: 'Escalated To Group',
      referenceTable: 'sys_user_group'
    }),
    triggered_time: DateTimeColumn({
      label: 'Triggered Time',
      mandatory: true
    }),
    completed_time: DateTimeColumn({
      label: 'Completed Time'
    }),
    status: StringColumn({
      label: 'Status',
      choices: {
        pending: { label: 'Pending', sequence: 0 },
        in_progress: { label: 'In Progress', sequence: 1 },
        completed: { label: 'Completed', sequence: 2 },
        failed: { label: 'Failed', sequence: 3 },
        cancelled: { label: 'Cancelled', sequence: 4 }
      },
      dropdown: 'dropdown_with_none'
    }),
    escalation_reason: StringColumn({
      label: 'Escalation Reason',
      maxLength: 500
    }),
    action_taken: StringColumn({
      label: 'Action Taken',
      maxLength: 1000
    }),
    result: StringColumn({
      label: 'Result',
      maxLength: 500
    }),
    active: BooleanColumn({
      label: 'Active',
      default: true
    })
  },
  display: 'escalation_type',
  extensible: false,
  allow_web_service_access: true,
  accessible_from: 'public',
  actions: ['create', 'read', 'update', 'delete']
})