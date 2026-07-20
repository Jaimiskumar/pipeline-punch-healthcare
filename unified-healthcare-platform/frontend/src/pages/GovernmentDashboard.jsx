import { Building2, FileCheck, Landmark, ShieldCheck, TrendingUp } from 'lucide-react'
import './EnterpriseExperience.css'

function GovernmentDashboard() {
  return (
    <div className="enterprise-shell">
      <div className="enterprise-header">
        <div>
          <h1>Government Health Dashboard</h1>
          <p>Policy readiness, public health oversight, and regional incident visibility for executive stakeholders.</p>
        </div>
        <div className="enterprise-badge">Public Sector View</div>
      </div>

      <div className="enterprise-grid">
        <div className="enterprise-card">
          <h3>Regional readiness</h3>
          <div className="metric-value">91%</div>
          <div className="metric-tag">Prepared</div>
        </div>
        <div className="enterprise-card">
          <h3>Compliance score</h3>
          <div className="metric-value">98.2</div>
          <div className="metric-tag">Audit ready</div>
        </div>
        <div className="enterprise-card">
          <h3>Policy alerts</h3>
          <div className="metric-value">6</div>
          <div className="metric-tag">Action needed</div>
        </div>
        <div className="enterprise-card">
          <h3>Population impact</h3>
          <div className="metric-value">1.42M</div>
          <div className="metric-tag">Coverage</div>
        </div>
      </div>

      <div className="two-column">
        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Landmark size={18} /> Executive priorities</h3>
          <div className="timeline-list">
            <div className="timeline-item"><div className="timeline-time">01</div><div><strong>Emergency stock distribution</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>Provincial coordination peak expected at 18:00</p></div></div>
            <div className="timeline-item"><div className="timeline-time">02</div><div><strong>Hospital surge planning</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>Bed balancing strategy active across 4 networks</p></div></div>
            <div className="timeline-item"><div className="timeline-time">03</div><div><strong>Public communications</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>New guidance to be shared in next 30 minutes</p></div></div>
          </div>
        </div>

        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ShieldCheck size={18} /> Governance controls</h3>
          <div className="list-stack">
            <div className="info-pill"><span><Building2 size={14} style={{ marginRight: '6px' }} /> Health authority</span><strong>Aligned</strong></div>
            <div className="info-pill"><span><FileCheck size={14} style={{ marginRight: '6px' }} /> Consent reports</span><strong>Up to date</strong></div>
            <div className="info-pill"><span><TrendingUp size={14} style={{ marginRight: '6px' }} /> Trend posture</span><strong>Improving</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GovernmentDashboard
