import { Activity, AlertTriangle, ShieldCheck, Radio, Users, Zap } from 'lucide-react'
import './EnterpriseExperience.css'

function EmergencyCommandCenter() {
  const incidents = [
    { id: 'INC-214', title: 'Cardiac surge detected', location: 'North Wing', severity: 'Critical' },
    { id: 'INC-221', title: 'Ambulance convoy rerouted', location: 'Highway 12', severity: 'High' },
    { id: 'INC-228', title: 'Bed pressure alert', location: 'ICU', severity: 'Medium' },
  ]

  const agents = [
    { name: 'Triage Orchestrator', status: 'Monitoring 14 patients' },
    { name: 'Radiology Copilot', status: '3 scans awaiting review' },
    { name: 'Supply Coordinator', status: 'Critical stock stable' },
  ]

  return (
    <div className="enterprise-shell">
      <div className="enterprise-header">
        <div>
          <h1>Emergency Command Center</h1>
          <p>Mission control for high-acuity operations, resource prioritization, and rapid escalation.</p>
        </div>
        <div className="enterprise-badge">Live Ops • 24/7 Presence</div>
      </div>

      <div className="hero-panel">
        <div className="hero-main">
          <h2>Unified situational awareness across triage, imaging, logistics, and command.</h2>
          <p>New AI-assisted overlays highlight escalation risk, ambulance ETA drift, and hospital capacity pressure in real time.</p>
          <div className="hero-pills">
            <span className="hero-pill">AI escalation score 92</span>
            <span className="hero-pill">7 active alerts</span>
            <span className="hero-pill">3 critical beds available</span>
          </div>
        </div>
        <div className="agent-panel">
          <h3 style={{ margin: '0 0 8px', color: '#0A2540' }}>Active AI agents</h3>
          <p style={{ margin: 0, fontSize: '13px', color: '#7F8C8D' }}>Animated agents keep every response stream synchronized.</p>
          <div className="agent-list">
            {agents.map((agent) => (
              <div key={agent.name} className="agent-item">
                <div>
                  <div className="agent-name">{agent.name}</div>
                  <div style={{ fontSize: '12px', color: '#7F8C8D' }}>{agent.status}</div>
                </div>
                <div className="agent-status">
                  <span className="agent-dot" />
                  Online
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="enterprise-grid">
        <div className="enterprise-card">
          <h3>Critical incidents</h3>
          <div className="metric-value">14</div>
          <div className="metric-tag">High acuity events</div>
        </div>
        <div className="enterprise-card">
          <h3>Response confidence</h3>
          <div className="metric-value">96.4%</div>
          <div className="metric-tag">Model consensus</div>
        </div>
        <div className="enterprise-card">
          <h3>Dispatch coverage</h3>
          <div className="metric-value">88%</div>
          <div className="metric-tag">Coverage healthy</div>
        </div>
        <div className="enterprise-card">
          <h3>Resource readiness</h3>
          <div className="metric-value">4/5</div>
          <div className="metric-tag">Prepared</div>
        </div>
      </div>

      <div className="two-column">
        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle size={18} /> Live incident feed</h3>
          <div className="timeline-list">
            {incidents.map((incident) => (
              <div key={incident.id} className="timeline-item">
                <div className="timeline-time">{incident.id}</div>
                <div>
                  <strong>{incident.title}</strong>
                  <p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>{incident.location}</p>
                </div>
                <span className="metric-tag" style={{ marginLeft: 'auto' }}>{incident.severity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ShieldCheck size={18} /> Command readiness</h3>
          <div className="list-stack">
            <div className="info-pill"><span><Activity size={14} style={{ marginRight: '6px' }} /> AI triage sync</span><strong>Stable</strong></div>
            <div className="info-pill"><span><Radio size={14} style={{ marginRight: '6px' }} /> Radio network</span><strong>Nominal</strong></div>
            <div className="info-pill"><span><Users size={14} style={{ marginRight: '6px' }} /> Clinical support</span><strong>On call</strong></div>
            <div className="info-pill"><span><Zap size={14} style={{ marginRight: '6px' }} /> Backup power</span><strong>Ready</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmergencyCommandCenter
