import { gs, GlideRecord, GlideDateTime } from '@servicenow/glide'

/**
 * SLA Breach Predictor Module
 * Contains all logic for predicting SLA breaches and triggering escalations
 */

export function processSLABreachPrediction(current, previous) {
  try {
    // Only process active SLAs that are in progress or paused
    if (!current.getValue('active') || 
        !['in_progress', 'paused'].includes(current.getValue('stage'))) {
      return;
    }

    // Calculate breach probability and risk level
    const prediction = calculateBreachProbability(current);
    
    if (prediction.shouldCreatePrediction) {
      createOrUpdatePrediction(current, prediction);
      
      // Check if escalation is needed
      if (prediction.requiresEscalation) {
        triggerEscalation(current, prediction);
      }
    }
    
  } catch (error) {
    gs.error('SLA Breach Predictor Error: ' + error.message);
  }
}

function calculateBreachProbability(taskSLA) {
  const percentage = parseFloat(taskSLA.getValue('percentage')) || 0;
  const businessTimeLeft = parseFloat(taskSLA.getValue('business_time_left')) || 0;
  const businessDuration = parseFloat(taskSLA.getValue('business_duration')) || 1;
  
  // Calculate current completion percentage
  const completionPercentage = ((businessDuration - businessTimeLeft) / businessDuration) * 100;
  
  // Calculate time remaining in human readable format
  const timeRemaining = formatTimeRemaining(businessTimeLeft);
  
  // Determine prediction method (simplified for this example)
  let predictionMethod = 'linear';
  let confidenceScore = 75;
  
  // Linear progression prediction
  if (percentage > 0 && businessTimeLeft > 0) {
    const timeElapsed = businessDuration - businessTimeLeft;
    const progressRate = percentage / timeElapsed;
    
    if (progressRate > 0) {
      const estimatedTimeToCompletion = (100 - percentage) / progressRate;
      confidenceScore = Math.min(95, Math.max(65, 100 - (businessTimeLeft / estimatedTimeToCompletion) * 20));
    }
  }
  
  // Determine risk level based on completion percentage and time
  const riskLevel = determineRiskLevel(completionPercentage, businessTimeLeft, businessDuration);
  
  // Calculate predicted breach time
  const predictedBreachTime = calculatePredictedBreachTime(taskSLA);
  
  return {
    completionPercentage: completionPercentage,
    confidenceScore: confidenceScore,
    riskLevel: riskLevel,
    predictionMethod: predictionMethod,
    timeRemaining: timeRemaining,
    predictedBreachTime: predictedBreachTime,
    shouldCreatePrediction: riskLevel !== 'low',
    requiresEscalation: ['high', 'critical', 'imminent'].includes(riskLevel)
  };
}

function determineRiskLevel(completionPercentage, timeLeft, duration) {
  const config = getActiveConfig();
  
  // Convert time to percentage
  const timePercentage = (timeLeft / duration) * 100;
  
  // Risk increases as completion percentage is low and time percentage is low
  const riskScore = Math.max(0, 100 - completionPercentage - timePercentage);
  
  if (timeLeft < 3600000) { // Less than 1 hour (in milliseconds)
    return 'imminent';
  } else if (riskScore >= config.critical_threshold) {
    return 'critical';
  } else if (riskScore >= config.high_threshold) {
    return 'high';
  } else if (riskScore >= config.medium_threshold) {
    return 'medium';
  } else {
    return 'low';
  }
}

function getActiveConfig() {
  const config = new GlideRecord('x_snc_sla_breach_2_prediction_config');
  config.addQuery('active', true);
  config.orderByDesc('sys_created_on');
  config.setLimit(1);
  config.query();
  
  if (config.next()) {
    return {
      medium_threshold: parseFloat(config.getValue('medium_risk_threshold')) || 50,
      high_threshold: parseFloat(config.getValue('high_risk_threshold')) || 80,
      critical_threshold: parseFloat(config.getValue('critical_risk_threshold')) || 95,
      auto_escalation: config.getValue('auto_escalation_enabled') === 'true',
      escalation_delay: parseInt(config.getValue('escalation_delay_minutes')) || 30
    };
  }
  
  // Default configuration
  return {
    medium_threshold: 50,
    high_threshold: 80,
    critical_threshold: 95,
    auto_escalation: true,
    escalation_delay: 30
  };
}

function formatTimeRemaining(milliseconds) {
  if (!milliseconds || milliseconds <= 0) {
    return 'Overdue';
  }
  
  const hours = Math.floor(milliseconds / (1000 * 60 * 60));
  const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
  
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return days + ' days, ' + remainingHours + ' hours';
  } else if (hours > 0) {
    return hours + ' hours, ' + minutes + ' minutes';
  } else {
    return minutes + ' minutes';
  }
}

function calculatePredictedBreachTime(taskSLA) {
  const businessTimeLeft = parseFloat(taskSLA.getValue('business_time_left')) || 0;
  const currentTime = new GlideDateTime();
  
  // Add the remaining business time to current time (simplified calculation)
  const breachTime = new GlideDateTime(currentTime);
  breachTime.addSeconds(Math.floor(businessTimeLeft / 1000));
  
  return breachTime.getDisplayValue();
}

function createOrUpdatePrediction(taskSLA, prediction) {
  // Check if prediction already exists
  const existing = new GlideRecord('x_snc_sla_breach_2_breach_prediction');
  existing.addQuery('task_sla', taskSLA.getValue('sys_id'));
  existing.addQuery('active', true);
  existing.query();
  
  let predictionRecord;
  if (existing.next()) {
    predictionRecord = existing;
  } else {
    predictionRecord = new GlideRecord('x_snc_sla_breach_2_breach_prediction');
    predictionRecord.setValue('task_sla', taskSLA.getValue('sys_id'));
    predictionRecord.setValue('task', taskSLA.getValue('task'));
    predictionRecord.setValue('sla_definition', taskSLA.getValue('sla'));
  }
  
  // Update prediction fields
  predictionRecord.setValue('predicted_breach_time', prediction.predictedBreachTime);
  predictionRecord.setValue('confidence_score', prediction.confidenceScore);
  predictionRecord.setValue('current_percentage', prediction.completionPercentage);
  predictionRecord.setValue('time_remaining', prediction.timeRemaining);
  predictionRecord.setValue('breach_risk_level', prediction.riskLevel);
  predictionRecord.setValue('prediction_method', prediction.predictionMethod);
  predictionRecord.setValue('active', true);
  
  if (existing.isValidRecord()) {
    predictionRecord.update();
  } else {
    predictionRecord.insert();
  }
  
  return predictionRecord.getValue('sys_id');
}

function triggerEscalation(taskSLA, prediction) {
  const config = getActiveConfig();
  
  if (!config.auto_escalation) {
    return;
  }
  
  // Get the prediction record
  const predictionRecord = new GlideRecord('x_snc_sla_breach_2_breach_prediction');
  predictionRecord.addQuery('task_sla', taskSLA.getValue('sys_id'));
  predictionRecord.addQuery('active', true);
  predictionRecord.query();
  
  if (!predictionRecord.next()) {
    return;
  }
  
  // Check if escalation already exists and is recent
  const existingEscalation = new GlideRecord('x_snc_sla_breach_2_breach_escalation');
  existingEscalation.addQuery('prediction', predictionRecord.getValue('sys_id'));
  existingEscalation.addQuery('status', 'IN', 'pending,in_progress');
  existingEscalation.query();
  
  if (existingEscalation.hasNext()) {
    return; // Escalation already in progress
  }
  
  // Create new escalation
  const escalation = new GlideRecord('x_snc_sla_breach_2_breach_escalation');
  escalation.setValue('prediction', predictionRecord.getValue('sys_id'));
  escalation.setValue('task_sla', taskSLA.getValue('sys_id'));
  escalation.setValue('escalation_type', getEscalationType(prediction.riskLevel));
  escalation.setValue('escalation_level', getEscalationLevel(prediction.riskLevel));
  escalation.setValue('triggered_time', new GlideDateTime().getDisplayValue());
  escalation.setValue('status', 'pending');
  escalation.setValue('escalation_reason', 
    'Automatic escalation triggered for ' + prediction.riskLevel + ' risk SLA breach prediction');
  escalation.setValue('active', true);
  
  escalation.insert();
  
  // Mark prediction as escalated
  predictionRecord.setValue('escalation_triggered', true);
  predictionRecord.setValue('escalation_time', new GlideDateTime().getDisplayValue());
  predictionRecord.update();
  
  gs.info('SLA Breach Escalation triggered for Task SLA: ' + taskSLA.getValue('sys_id'));
}

function getEscalationType(riskLevel) {
  switch (riskLevel) {
    case 'imminent':
      return 'emergency_response';
    case 'critical':
      return 'manager_notification';
    case 'high':
      return 'reassignment';
    default:
      return 'notification';
  }
}

function getEscalationLevel(riskLevel) {
  switch (riskLevel) {
    case 'imminent':
      return 'level_4_executive';
    case 'critical':
      return 'level_3_director';
    case 'high':
      return 'level_2_manager';
    default:
      return 'level_1_team_lead';
  }
}