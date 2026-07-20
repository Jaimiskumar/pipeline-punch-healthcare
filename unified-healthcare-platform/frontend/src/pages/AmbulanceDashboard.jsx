import { CarFront, Clock3, MapPin, Navigation, PhoneCall } from 'lucide-react'
import './EnterpriseExperience.css'

function AmbulanceDashboard() {
  const vehicles = [
    { id: 'AMB-12', eta: '4 min', status: 'En route', district: 'Central Zone' },
    { id: 'AMB-18', eta: '8 min', status: 'Staged', district: 'Harbor' },
    { id: 'AMB-24', eta: '12 min', status: 'Arrived', district: 'North Point' },
  ]

  return (
    <div className="enterprise-shell">
      <div className="enterprise-header">
        <div>
          <h1>Ambulance Fleet Dashboard</h1>
          <p>Real-time ambulance positioning, ETA estimates, and field readiness for rapid deployment.</p>
        </div>
        <div className="enterprise-badge">Vehicle Command</div>
      </div>

      <div className="enterprise-grid">
        <div className="enterprise-card">
          <h3>Active dispatches</h3>
          <div className="metric-value">9</div>
          <div className="metric-tag">Live missions</div>
        </div>
        <div className="enterprise-card">
          <h3>Average ETA</h3>
          <div className="metric-value">6 min</div>
          <div className="metric-tag">Improved</div>
        </div>
        <div className="enterprise-card">
          <h3>Route confidence</h3>
          <div className="metric-value">94%</div>
          <div className="metric-tag">Optimized</div>
        </div>
        <div className="enterprise-card">
          <h3>Medical crew status</h3>
          <div className="metric-value">100%</div>
          <div className="metric-tag">Ready</div>
        </div>
      </div>

      <div className="enterprise-card">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CarFront size={18} /> Fleet status</h3>
        <div className="timeline-list">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="timeline-item">
              <div className="timeline-time">{vehicle.id}</div>
              <div>
                <strong>{vehicle.status}</strong>
                <p style={{ margin: '4px 0 0', color: '#7F8C8D', fontSize: '13px' }}>{vehicle.district}</p>
              </div>
              <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#0A2540' }}>{vehicle.eta}</div>
                <div style={{ fontSize: '12px', color: '#7F8C8D' }}>ETA</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="two-column">
        <div className="enterprise-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Navigation size={18} /> Route intelligence</h3>
          <div className="list-stack">
            <div className="info-pill"><span><MapPin size={14} style={{ marginRight: '6px' }} /> Priority corridor</span><strong>East highway</strong></div>
            <div className="info-pill"><span><Clock3 size={14} style={{ marginRight: '6px' }} /> Estimated arrival</span><strong>5 min</strong></div>
            <div className="info-pill"><span><PhoneCall size={14} style={{ marginRight: '6px' }} /> Incident contact</span><strong>Dispatch line 2</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AmbulanceDashboard
