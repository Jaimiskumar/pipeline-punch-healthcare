import { Brain, Lightbulb, ShieldCheck, Sparkles } from 'lucide-react'
import './EnterpriseExperience.css'

function AIExplainability() {
  return (
    <div className="enterprise-shell">
      <div className="enterprise-header">
        <div>
          <h1>AI Explainability Center</h1>
          <p>Transparent model reasoning, confidence attribution, and human-readable decision support for clinicians.</p>
        </div>
        <div className="enterprise-badge">Audit Friendly</div>
      </div>

      <div className="enterprise-grid">
        <div className="enterprise-card">
          <h3>Model confidence</h3>
          <div className="metric-value">94.8%</div>
          <div className="metric-tag">High confidence</div>
        </div>
        <div className="enterprise-card">
          <h3>Key drivers</h3>
          <div className="metric-value">5</div>
          <div className="metric-tag">Feature factors</div>
        </div>
        <div className="enterprise-card">
          <h3>Clinical rationale</h3>
          <div className="metric-value">87%</div>
          <div className="metric-tag">Human aligned</div>
        </div>
        <div className="enterprise-card">
          <h3>Review state</h3>
          <div className="metric-value">Ready</div>
          <div className="metric-tag">Approved</div>
        </div>
      </div>

      <div className="two-column">
        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Brain size={18} /> Decision pathway</h3>
          <div className="timeline-list">
            <div className="timeline-item"><div className="timeline-time">01</div><div><strong>Symptoms encoded</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>Key symptom clusters were mapped to risk vectors.</p></div></div>
            <div className="timeline-item"><div className="timeline-time">02</div><div><strong>Model confidence assessed</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>The ensemble showed strong alignment across models.</p></div></div>
            <div className="timeline-item"><div className="timeline-time">03</div><div><strong>Recommendation generated</strong><p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>Suggested next action was surfaced for clinician review.</p></div></div>
          </div>
        </div>

        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Sparkles size={18} /> Explainability notes</h3>
          <div className="list-stack">
            <div className="info-pill"><span><Lightbulb size={14} style={{ marginRight: '6px' }} /> Interpretability</span><strong>High</strong></div>
            <div className="info-pill"><span><ShieldCheck size={14} style={{ marginRight: '6px' }} /> Safety check</span><strong>Passed</strong></div>
            <div className="info-pill"><span><Brain size={14} style={{ marginRight: '6px' }} /> Supporting evidence</span><strong>Displayed</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIExplainability
