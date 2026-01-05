export class SLAService {
  constructor() {
    this.baseUrl = '/api/now/table';
    this.scope = 'x_snc_sla_breach_2';
  }

  async apiCall(url, options = {}) {
    const defaultOptions = {
      headers: {
        "Accept": "application/json",
        "X-UserToken": window.g_ck,
        ...options.headers
      }
    };

    try {
      const response = await fetch(url, { ...defaultOptions, ...options });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || `HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async getMetrics() {
    try {
      const [predictions, escalations, atRiskSLAs] = await Promise.all([
        this.getPredictionsSummary(),
        this.getEscalationsSummary(),
        this.getAtRiskSLAsSummary()
      ]);

      return {
        totalPredictions: predictions.total,
        activePredictions: predictions.active,
        totalEscalations: escalations.total,
        pendingEscalations: escalations.pending,
        atRiskSLAs: atRiskSLAs.total,
        criticalRisk: atRiskSLAs.critical
      };
    } catch (error) {
      console.error('Failed to load metrics:', error);
      return {
        totalPredictions: 0,
        activePredictions: 0,
        totalEscalations: 0,
        pendingEscalations: 0,
        atRiskSLAs: 0,
        criticalRisk: 0
      };
    }
  }

  async getPredictionsSummary() {
    const activeQuery = `active=true`;
    const totalQuery = `sys_created_onRELATIVEGE@day@ago@1`;
    
    const [active, total] = await Promise.all([
      this.apiCall(`${this.baseUrl}/${this.scope}_breach_prediction?sysparm_query=${activeQuery}&sysparm_display_value=all&sysparm_limit=1000`),
      this.apiCall(`${this.baseUrl}/${this.scope}_breach_prediction?sysparm_query=${totalQuery}&sysparm_display_value=all&sysparm_limit=1000`)
    ]);

    return {
      active: active.result?.length || 0,
      total: total.result?.length || 0
    };
  }

  async getEscalationsSummary() {
    const pendingQuery = `status=pending^ORstatus=in_progress`;
    const recentQuery = `sys_created_onRELATIVEGE@day@ago@7`;
    
    const [pending, total] = await Promise.all([
      this.apiCall(`${this.baseUrl}/${this.scope}_breach_escalation?sysparm_query=${pendingQuery}&sysparm_display_value=all&sysparm_limit=1000`),
      this.apiCall(`${this.baseUrl}/${this.scope}_breach_escalation?sysparm_query=${recentQuery}&sysparm_display_value=all&sysparm_limit=1000`)
    ]);

    return {
      pending: pending.result?.length || 0,
      total: total.result?.length || 0
    };
  }

  async getAtRiskSLAsSummary() {
    const criticalQuery = `active=true^breach_risk_level=critical^ORbreach_risk_level=imminent`;
    const atRiskQuery = `active=true^breach_risk_levelIN=medium,high,critical,imminent`;
    
    const [critical, atRisk] = await Promise.all([
      this.apiCall(`${this.baseUrl}/${this.scope}_breach_prediction?sysparm_query=${criticalQuery}&sysparm_display_value=all&sysparm_limit=1000`),
      this.apiCall(`${this.baseUrl}/${this.scope}_breach_prediction?sysparm_query=${atRiskQuery}&sysparm_display_value=all&sysparm_limit=1000`)
    ]);

    return {
      critical: critical.result?.length || 0,
      total: atRisk.result?.length || 0
    };
  }

  async getPredictions(limit = 50) {
    const query = `active=true^ORDERBYDESCsys_updated_on`;
    const response = await this.apiCall(
      `${this.baseUrl}/${this.scope}_breach_prediction?sysparm_query=${query}&sysparm_display_value=all&sysparm_limit=${limit}`
    );
    return response.result || [];
  }

  async getEscalations(limit = 50) {
    const query = `active=true^ORDERBYDESCsys_created_on`;
    const response = await this.apiCall(
      `${this.baseUrl}/${this.scope}_breach_escalation?sysparm_query=${query}&sysparm_display_value=all&sysparm_limit=${limit}`
    );
    return response.result || [];
  }

  async getAtRiskSLAs(limit = 50) {
    const query = `active=true^breach_risk_levelINmedium,high,critical,imminent^ORDERBYDESCconfidence_score`;
    const response = await this.apiCall(
      `${this.baseUrl}/${this.scope}_breach_prediction?sysparm_query=${query}&sysparm_display_value=all&sysparm_limit=${limit}`
    );
    return response.result || [];
  }

  async getRecentActivity(limit = 20) {
    // Get recent predictions and escalations
    const [predictions, escalations] = await Promise.all([
      this.apiCall(`${this.baseUrl}/${this.scope}_breach_prediction?sysparm_query=sys_created_onRELATIVEGE@hour@ago@24&sysparm_display_value=all&sysparm_limit=${limit}`),
      this.apiCall(`${this.baseUrl}/${this.scope}_breach_escalation?sysparm_query=sys_created_onRELATIVEGE@hour@ago@24&sysparm_display_value=all&sysparm_limit=${limit}`)
    ]);

    const activity = [];
    
    // Add predictions
    (predictions.result || []).forEach(pred => {
      activity.push({
        type: 'prediction',
        time: pred.sys_created_on,
        data: pred
      });
    });
    
    // Add escalations
    (escalations.result || []).forEach(esc => {
      activity.push({
        type: 'escalation',
        time: esc.sys_created_on,
        data: esc
      });
    });

    // Sort by time, most recent first
    return activity
      .sort((a, b) => new Date(b.time.display_value) - new Date(a.time.display_value))
      .slice(0, limit);
  }

  openRecord(table, sysId) {
    const url = `/${table}.do?sys_id=${sysId}`;
    window.open(url, '_blank');
  }

  openListView(table, query = '') {
    const url = query ? 
      `/${table}_list.do?sysparm_query=${encodeURIComponent(query)}` : 
      `/${table}_list.do`;
    window.open(url, '_blank');
  }
}