import { Activity, HeartPulse, ShieldCheck, TrendingUp } from 'lucide-react'
import './EnterpriseExperience.css'

function DigitalTwin() {
  return (
    <div className="enterprise-shell">
      <div className="enterprise-header">
        <div>
          <h1>Digital Twin Intelligence</h1>
          <p>Simulated patient-state monitoring and predictive deterioration modeling with explainable insights.</p>
        </div>
        <div className="enterprise-badge">Patient Simulation</div>
      </div>

      <div className="hero-panel">
        <div className="hero-main">
          <h2>Patient trajectory is being projected against historical patterns and live telemetry.</h2>
          <p>Probability of deterioration is currently low, with a mild upward trend in respiratory load.</p>
          <div className="hero-pills">
            <span className="hero-pill">Risk score 38/100</span>
            <span className="hero-pill">Intervention window 90 min</span>
            <span className="hero-pill">Care pathway stable</span>
          </div>
        </div>
        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><HeartPulse size={18} /> Current twin state</h3>
          <div className="list-stack">
            <div className="info-pill"><span>Heart rate</span><strong>72 bpm</strong></div>
            <div className="info-pill"><span>Respiratory rate</span><strong>19/min</strong></div>
            <div className="info-pill"><span>Oxygen saturation</span><strong>97%</strong></div>
          </div>
        </div>
      </div>

      <div className="enterprise-grid">
        <div className="enterprise-card">
          <h3>Clinical trajectory</h3>
          <div className="metric-value">Stable</div>
          <div className="metric-tag">No immediate intervention</div>
        </div>
        <div className="enterprise-card">
          <h3>Probability shift</h3>
          <div className="metric-value">+6%</div>
          <div className="metric-tag">Respiratory strain</div>
        </div>
        <div className="enterprise-card">
          <h3>Care model fit</h3>
          <div className="metric-value">94%</div>
          <div className="metric-tag">High confidence</div>
        </div>
        <div className="enterprise-card">
          <h3>Next action</h3>
          <div className="metric-value">Observe</div>
          <div className="metric-tag">Within 2 hrs</div>
        </div>
      </div>

      <div className="two-column">
        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><TrendingUp size={18} /> Forecast trend</h3>
          <div className="timeline-list">
            <div className="timeline-item"><div className="timeline-time">Now</div><div><strong>Clinical state near baseline</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>No critical deviation detected</p></div></div>
            <div className="timeline-item"><div className="timeline-time">+30m</div><div><strong>Respiratory load gently rising</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>Watch for shortness of breath</p></div></div>
            <div className="timeline-item"><div className="timeline-time">+90m</div><div><strong>Care team review advised</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>Escalate if symptoms regress</p></div></div>
          </div>
        </div>

        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ShieldCheck size={18} /> Safety guardrails</h3>
          <div className="list-stack">
            <div className="info-pill"><span><Activity size={14} style={{ marginRight: '6px' }} /> Alerting</span><strong>Enabled</strong></div>
            <div className="info-pill"><span><ShieldCheck size={14} style={{ marginRight: '6px' }} /> Privacy</span><strong>Protected</strong></div>
            <div className="info-pill"><span><TrendingUp size={14} style={{ marginRight: '6px' }} /> Trend band</span><strong>Moderate</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DigitalTwin
