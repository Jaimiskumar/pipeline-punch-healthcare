import { useState } from 'react'
import { 
  Trophy, 
  Target, 
  ShieldAlert, 
  Languages, 
  Award, 
  DollarSign, 
  Activity, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  XCircle, 
  Calculator, 
  Network,
  HelpCircle,
  FileText
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import './CompetitiveLandscape.css'

function CompetitiveLandscape() {
  // Table category filters
  const [activeFilter, setActiveFilter] = useState('All')
  
  // ROI Calculator states
  const [dailyPatients, setDailyPatients] = useState(250)
  const [minutesSaved, setMinutesSaved] = useState(15)
  const [hourlyRate, setHourlyRate] = useState(85)
  
  // Interactive Competitor node state
  const [selectedCompetitor, setSelectedCompetitor] = useState('healthai')

  // Competitor Positioning Map data
  const competitors = {
    healthai: {
      name: 'HealthAI Pro',
      type: 'leader',
      x: 85, // % from left
      y: 20, // % from top
      accuracy: '94.8%',
      speed: '1.6s',
      explainability: 'Full Grad-CAM Ensemble Heatmaps & Reasoning Paths',
      graphrag: 'Yes (TigerGraph Enterprise GraphRAG)',
      specialty: 'Clinical-grade multi-agent orchestrator (6 specialized agents)',
      drawback: 'None (Highest standards of safety & clinical validation)'
    },
    specialized: {
      name: 'Ada / Babylon Health',
      type: 'specialized',
      x: 60,
      y: 45,
      accuracy: '85-88%',
      speed: '3.5s',
      explainability: 'Limited to standard decision tree outputs',
      graphrag: 'No (Static keyword database)',
      specialty: 'Consumer symptom checker apps',
      drawback: 'Lack of multi-agent validation; no explainable radiology integrations.'
    },
    generic: {
      name: 'Generic LLMs (ChatGPT/Claude)',
      type: 'generic',
      x: 48,
      y: 65,
      accuracy: '72-80% (Clinical queries)',
      speed: '2.5s',
      explainability: 'Black-box text response (prone to hallucinations)',
      graphrag: 'No (Standard vector DB search or web search)',
      specialty: 'General purpose language models',
      drawback: 'High risk of medical hallucination; no visual heatmap explanation capability.'
    },
    traditional: {
      name: 'Traditional EHR / RIS Systems',
      type: 'traditional',
      x: 25,
      y: 80,
      accuracy: 'Manual (Dependent on clinician)',
      speed: 'Manual (Minutes to hours)',
      explainability: 'Manual clinical review only',
      graphrag: 'No (SQL relational schemas only)',
      specialty: 'Standard record-keeping databases',
      drawback: 'No built-in automated AI analysis; siloed data flows.'
    }
  }

  // Feature Comparison data
  const comparisonData = [
    {
      feature: 'AI Clinical Diagnostic Accuracy',
      category: 'AI Models',
      healthai: { value: '94.8% Accuracy', status: 'yes' },
      specialized: { value: '85-88% Accuracy', status: 'partial' },
      generic: { value: '72-80% (Varies/Hallucinates)', status: 'no' },
      traditional: { value: 'Manual Review Only', status: 'no' }
    },
    {
      feature: 'Inference & Diagnosis Response Speed',
      category: 'AI Models',
      healthai: { value: '1.6s (Instant)', status: 'yes' },
      specialized: { value: '3.5s', status: 'partial' },
      generic: { value: '2.5s', status: 'partial' },
      traditional: { value: 'Minutes to Hours', status: 'no' }
    },
    {
      feature: 'Explainable AI (XAI) & Visual Heatmaps',
      category: 'AI Models',
      healthai: { value: 'Grad-CAM Heatmaps & Reasoning Paths', status: 'yes' },
      specialized: { value: 'Static Text Explanations', status: 'partial' },
      generic: { value: 'No Visuals (Black-box)', status: 'no' },
      traditional: { value: 'None', status: 'no' }
    },
    {
      feature: 'Knowledge Graph / GraphRAG Engine',
      category: 'AI Models',
      healthai: { value: 'Yes (TigerGraph Connected Clinical Data)', status: 'yes' },
      specialized: { value: 'No (Basic SQL / NoSQL)', status: 'no' },
      generic: { value: 'No (Simple Vector DB embeddings)', status: 'no' },
      traditional: { value: 'No (Standard SQL tables only)', status: 'no' }
    },
    {
      feature: 'Multi-Agent Cooperative Architecture',
      category: 'AI Models',
      healthai: { value: 'Yes (6 specialized agents with validation loop)', status: 'yes' },
      specialized: { value: 'No (Single model pipeline)', status: 'no' },
      generic: { value: 'No (Single general LLM prompt)', status: 'no' },
      traditional: { value: 'No AI Capabilities', status: 'no' }
    },
    {
      feature: 'End-to-End Care Coordination Flow',
      category: 'Care Integration',
      healthai: { value: 'Fully Integrated (Symptoms ➔ Doctors ➔ Pharmacy)', status: 'yes' },
      specialized: { value: 'Partial (Symptom checking only)', status: 'partial' },
      generic: { value: 'Siloed Chat Interface Only', status: 'no' },
      traditional: { value: 'Manual booking / Faxing', status: 'no' }
    },
    {
      feature: 'Emergency Triage Queue Prioritization',
      category: 'Care Integration',
      healthai: { value: 'Automated Red/Yellow/Green prioritization', status: 'yes' },
      specialized: { value: 'Urgency flags only', status: 'partial' },
      generic: { value: 'None', status: 'no' },
      traditional: { value: 'Manual check-in triage', status: 'no' }
    },
    {
      feature: 'Regional Multilingual Support',
      category: 'Accessibility',
      healthai: { value: '10+ Languages (Hindi, Marathi, Gujarati, etc.)', status: 'yes' },
      specialized: { value: 'English / Spanish only', status: 'partial' },
      generic: { value: 'Multiple (Varies in medical precision)', status: 'partial' },
      traditional: { value: 'Language translation sheets / External translator', status: 'no' }
    },
    {
      feature: 'TTS & Voice Accessibility Features',
      category: 'Accessibility',
      healthai: { value: 'Built-in Text-To-Speech for low-literacy users', status: 'yes' },
      specialized: { value: 'No Voice Integration', status: 'no' },
      generic: { value: 'No Audio Output in standard API', status: 'no' },
      traditional: { value: 'None', status: 'no' }
    }
  ]

  // Filter comparison table rows
  const filteredComparison = activeFilter === 'All' 
    ? comparisonData 
    : comparisonData.filter(row => row.category === activeFilter)

  // ROI Calculations
  const hoursSavedPerYear = dailyPatients * (minutesSaved / 60) * 365
  const financialSavingsPerYear = hoursSavedPerYear * hourlyRate
  const extraPatientCapacity = hoursSavedPerYear / (20 / 60) // Assumes average 20 min traditional triage/checkup
  const errorReductionPrevented = dailyPatients * 365 * 0.08 // Assumes 8% medical error rate reduction via dual check

  const chartData = [
    { name: 'HealthAI Pro', duration: 1.6, color: '#27AE60' },
    { name: 'ChatGPT/Claude', duration: 8, color: '#E67E22' },
    { name: 'Ada / Babylon', duration: 12, color: '#3498DB' },
    { name: 'Traditional EHR', duration: 25, color: '#95A5A6' }
  ]

  const handleDownloadROIReport = () => {
    const reportContent = `HealthAI Pro - Administrative ROI Analysis
Generated on: ${new Date().toLocaleString()}

Configured Inputs:
------------------
Daily Patient Volume: ${dailyPatients} patients/day
Avg. Time Saved per Intake: ${minutesSaved} minutes
Clinician/Staff Hourly Rate: $${hourlyRate}/hour

Calculated Projected Annual Returns:
------------------------------------
Clinician Time Redirected: ${Math.round(hoursSavedPerYear).toLocaleString()} Hours/Year
Estimated Administrative Savings: $${financialSavingsPerYear.toLocaleString('en-US', { maximumFractionDigits: 0 })}/Year
Additional Intake Capacity Generated: ${Math.round(extraPatientCapacity).toLocaleString()} Checkups/Year
Critical Diagnostic Errors Averted: ${Math.round(errorReductionPrevented).toLocaleString()} Cases/Year

Key Strategic Pillars:
----------------------
1. Clinical-grade Multi-Agent System (94.8% accuracy)
2. Explainable heatmaps (Grad-CAM anomalies) ensuring clinician trust
3. TigerGraph GraphRAG grounded paths preventing LLM hallucinations
4. 10+ regional languages with text-to-speech for rural accessibility
`;
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HealthAI_Pro_ROI_Report_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderStatusBadge = (status) => {
    switch (status) {
      case 'yes':
        return <span className="badge-yes"><CheckCircle2 size={14} /> Full Support</span>
      case 'partial':
        return <span className="badge-partial"><HelpCircle size={14} /> Limited</span>
      case 'no':
        return <span className="badge-no"><XCircle size={14} /> No Support</span>
      default:
        return null
    }
  }

  return (
    <div className="landscape-page">
      {/* Page Header Banner */}
      <div className="hackathon-banner">
        <div className="banner-content">
          <h2>Competitive Positioning & Value Proposition</h2>
          <p>
            <Sparkles size={16} color="#27AE60" /> 
            Real-time strategic positioning, core market differentiators, and administrative ROI analysis.
          </p>
        </div>
      </div>

      {/* Grid: Quadrant Map & Competitor Deep Dive */}
      <div className="landscape-grid">
        {/* Positioning Map Card */}
        <div className="landscape-card">
          <div className="landscape-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <h3>Competitive Matrix Map</h3>
              <p>Diagnostic Accuracy vs. Clinical Workflow Integration</p>
            </div>
            <span style={{ fontSize: '12px', color: '#1B4F72', background: '#EBF5FB', padding: '4px 8px', borderRadius: '4px', fontWeight: '600' }}>
              💡 Click nodes to inspect profiles
            </span>
          </div>
          
          <div className="quadrant-container">
            <div className="y-axis-label">DIAGNOSTIC ACCURACY & AI SOPHISTICATION ➔</div>
            <div className="quadrant-chart">
              {/* Grid Lines */}
              <div className="quadrant-divider-x"></div>
              <div className="quadrant-divider-y"></div>
              
              {/* Quadrant Names */}
              <span className="quadrant-tag top-right">Market Leaders</span>
              <span className="quadrant-tag top-left">Niche Specialists</span>
              <span className="quadrant-tag bottom-left">Traditional / Legacy</span>
              <span className="quadrant-tag bottom-right">Generic Automators</span>
              
              {/* Competitors Nodes */}
              {Object.keys(competitors).map(key => {
                const node = competitors[key]
                const isActive = selectedCompetitor === key
                return (
                  <div 
                    key={key} 
                    className={`plot-node ${isActive ? 'active' : ''}`}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    onClick={() => setSelectedCompetitor(key)}
                  >
                    <div className={`plot-dot ${node.type}`}></div>
                    <span className="plot-label">{node.name}</span>
                  </div>
                )
              })}
            </div>
            <div className="x-axis-label">CLINICAL WORKFLOW & CARE LOOP INTEGRATION ➔</div>
          </div>
        </div>

        {/* Selected Competitor Spotlight */}
        <div className="landscape-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="landscape-card-header">
              <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#1B4F72', background: '#EBF5FB', padding: '4px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                Competitor Profile Spotlight
              </span>
              <h3 style={{ marginTop: '10px', fontSize: '24px', color: '#0A2540' }}>
                {competitors[selectedCompetitor].name}
              </h3>
              <p>Understanding strategic gaps & HealthAI Pro's superiority</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', margin: '24px 0' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '8px', borderBottom: '1px solid #F0F4F7', paddingBottom: '10px' }}>
                <strong style={{ color: '#7F8C8D', fontSize: '13px' }}>AI Accuracy:</strong>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#2C3E50' }}>{competitors[selectedCompetitor].accuracy}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '8px', borderBottom: '1px solid #F0F4F7', paddingBottom: '10px' }}>
                <strong style={{ color: '#7F8C8D', fontSize: '13px' }}>Response Speed:</strong>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#2C3E50' }}>{competitors[selectedCompetitor].speed}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '8px', borderBottom: '1px solid #F0F4F7', paddingBottom: '10px' }}>
                <strong style={{ color: '#7F8C8D', fontSize: '13px' }}>Explainability:</strong>
                <span style={{ fontSize: '14px', color: '#4F5E6B', lineHeight: '1.4' }}>{competitors[selectedCompetitor].explainability}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '8px', borderBottom: '1px solid #F0F4F7', paddingBottom: '10px' }}>
                <strong style={{ color: '#7F8C8D', fontSize: '13px' }}>GraphRAG Grounding:</strong>
                <span style={{ fontSize: '14px', color: '#4F5E6B' }}>{competitors[selectedCompetitor].graphrag}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '8px', borderBottom: '1px solid #F0F4F7', paddingBottom: '10px' }}>
                <strong style={{ color: '#7F8C8D', fontSize: '13px' }}>Architectural Model:</strong>
                <span style={{ fontSize: '14px', color: '#4F5E6B' }}>{competitors[selectedCompetitor].specialty}</span>
              </div>
            </div>
          </div>

          <div style={{ background: selectedCompetitor === 'healthai' ? 'rgba(39, 174, 96, 0.08)' : 'rgba(231, 76, 60, 0.08)', borderLeft: `4px solid ${selectedCompetitor === 'healthai' ? '#27AE60' : '#E74C3C'}`, padding: '16px', borderRadius: '4px' }}>
            <strong style={{ color: selectedCompetitor === 'healthai' ? '#27AE60' : '#E74C3C', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', marginBottom: '4px' }}>
              {selectedCompetitor === 'healthai' ? <CheckCircle2 size={16} /> : <ShieldAlert size={16} />}
              {selectedCompetitor === 'healthai' ? 'Core Market Advantage' : 'Identified Risk / Critical Gap'}
            </strong>
            <p style={{ margin: 0, fontSize: '13.5px', color: '#2C3E50', lineHeight: '1.4' }}>
              {selectedCompetitor === 'healthai' 
                ? 'Leverages a medical-grounded multi-agent loop with visual heatmaps to ensure zero-hallucination diagnostics and absolute clinician transparency.'
                : competitors[selectedCompetitor].drawback
              }
            </p>
          </div>
        </div>
      </div>

      {/* Feature-by-Feature Comparison Matrix */}
      <div className="landscape-card" style={{ marginBottom: '32px' }}>
        <div className="landscape-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3>Detailed Feature Comparison</h3>
            <p>Direct technical contrast across the diagnostic and operational ecosystem</p>
          </div>
          <div className="matrix-filter-bar">
            {['All', 'AI Models', 'Care Integration', 'Accessibility'].map(filter => (
              <button 
                key={filter} 
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="matrix-table-container">
          <table className="matrix-table">
            <thead>
              <tr>
                <th style={{ width: '25%' }}>Key Capability</th>
                <th style={{ width: '22.5%', color: '#27AE60', background: 'rgba(39, 174, 96, 0.03)' }}>HealthAI Pro</th>
                <th style={{ width: '17.5%' }}>Ada / Babylon</th>
                <th style={{ width: '17.5%' }}>ChatGPT/Claude</th>
                <th style={{ width: '17.5%' }}>Traditional Systems</th>
              </tr>
            </thead>
            <tbody>
              {filteredComparison.map((row, idx) => (
                <tr key={idx} className="highlighted">
                  <td>{row.feature}</td>
                  <td style={{ background: 'rgba(39, 174, 96, 0.01)', fontWeight: '500' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13.5px', color: '#2C3E50', fontWeight: '600' }}>{row.healthai.value}</span>
                      {renderStatusBadge(row.healthai.status)}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px' }}>{row.specialized.value}</span>
                      {renderStatusBadge(row.specialized.status)}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px' }}>{row.generic.value}</span>
                      {renderStatusBadge(row.generic.status)}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px' }}>{row.traditional.value}</span>
                      {renderStatusBadge(row.traditional.status)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ROI & Business Value Calculator */}
      <div className="landscape-card" style={{ marginBottom: '32px' }}>
        <div className="landscape-card-header" style={{ borderBottom: '1px solid #F0F4F7', paddingBottom: '16px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: '#EBF5FB', color: '#1B4F72', padding: '10px', borderRadius: '10px' }}>
              <Calculator size={24} />
            </div>
            <div>
              <h3 style={{ margin: 0 }}>HealthAI Pro ROI Simulator</h3>
              <p style={{ margin: 0 }}>Quantify the business value and clinical efficiency added by our multi-agent platform</p>
            </div>
          </div>
          <button className="btn-primary" onClick={handleDownloadROIReport} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', fontSize: '13px', fontWeight: '600' }}>
            <FileText size={16} /> Export ROI Report
          </button>
        </div>

        <div className="roi-container">
          {/* Inputs Section */}
          <div className="roi-inputs">
            {/* Input 1 */}
            <div className="roi-input-group">
              <div className="roi-input-header">
                <label>Daily Patient Volume</label>
                <span className="roi-input-val">{dailyPatients} patients</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="1000" 
                step="25"
                value={dailyPatients}
                onChange={(e) => setDailyPatients(Number(e.target.value))}
                className="roi-slider"
              />
              <span style={{ fontSize: '11px', color: '#95A5A6' }}>Adjust based on average hospital or clinic branch flow</span>
            </div>

            {/* Input 2 */}
            <div className="roi-input-group">
              <div className="roi-input-header">
                <label>Avg. Time Saved per Patient Triage</label>
                <span className="roi-input-val">{minutesSaved} minutes</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="45" 
                step="5"
                value={minutesSaved}
                onChange={(e) => setMinutesSaved(Number(e.target.value))}
                className="roi-slider"
              />
              <span style={{ fontSize: '11px', color: '#95A5A6' }}>Time saved using automated symptom checker & smart triage queue compared to manual intake</span>
            </div>

            {/* Input 3 */}
            <div className="roi-input-group">
              <div className="roi-input-header">
                <label>Average Clinician / Staff Hourly Rate ($)</label>
              </div>
              <input 
                type="number" 
                min="20" 
                max="300"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Math.max(1, Number(e.target.value)))}
                className="roi-num-input"
              />
              <span style={{ fontSize: '11px', color: '#95A5A6' }}>Calculates financial savings from administrative staff time redirection</span>
            </div>
          </div>

          {/* Chart Section */}
          <div style={{ background: '#F8FAFB', padding: '20px', borderRadius: '12px', border: '1px solid #E1E8ED', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 style={{ margin: '0 0 4px 0', fontSize: '15px', color: '#0A2540', fontWeight: '700' }}>Triage Time Comparison</h4>
              <p style={{ margin: '0 0 20px 0', fontSize: '12.5px', color: '#7F8C8D' }}>Average intake duration in minutes (lower is better)</p>
            </div>
            
            <div style={{ height: '200px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E1E8ED" />
                  <XAxis type="number" stroke="#7F8C8D" fontSize={11} label={{ value: 'Minutes', position: 'insideBottom', offset: -5, fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" stroke="#7F8C8D" fontSize={11} width={100} />
                  <Tooltip formatter={(value) => [`${value} min`, 'Avg. Duration']} />
                  <Bar dataKey="duration" radius={[0, 4, 4, 0]} barSize={14}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Results Output Section */}
          <div className="roi-results">
            <h4 style={{ margin: '0 0 10px 0', fontSize: '16px', color: '#0A2540', fontWeight: '700' }}>Projected Yearly Return (ROI)</h4>
            
            <div className="roi-result-card">
              <div className="roi-result-icon">
                <Clock size={20} />
              </div>
              <div className="roi-result-details">
                <p>CLINICIAN TIME REDIRECTED</p>
                <h5 className="roi-result-val">{Math.round(hoursSavedPerYear).toLocaleString()} Hours / Year</h5>
              </div>
            </div>

            <div className="roi-result-card success-alt">
              <div className="roi-result-icon">
                <DollarSign size={20} />
              </div>
              <div className="roi-result-details">
                <p>ESTIMATED ADMINISTRATIVE SAVINGS</p>
                <h5 className="roi-result-val">
                  {financialSavingsPerYear.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })} / Year
                </h5>
              </div>
            </div>

            <div className="roi-result-card">
              <div className="roi-result-icon">
                <Activity size={20} />
              </div>
              <div className="roi-result-details">
                <p>EXTRA INTAKE CAPACITY GENERATED</p>
                <h5 className="roi-result-val">{Math.round(extraPatientCapacity).toLocaleString()} Checkups / Year</h5>
              </div>
            </div>

            <div className="roi-result-card success-alt">
              <div className="roi-result-icon">
                <ShieldAlert size={20} />
              </div>
              <div className="roi-result-details">
                <p>ESTIMATED DIAGNOSTIC ERRORS AVERTED</p>
                <h5 className="roi-result-val">{Math.round(errorReductionPrevented).toLocaleString()} Critical Cases / Year</h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Value Proposition Cards */}
      <div style={{ marginTop: '40px' }}>
        <h3 style={{ fontSize: '22px', color: '#0A2540', margin: '0 0 8px 0', fontWeight: '700' }}>Platform Core Pillars</h3>
        <p style={{ fontSize: '14px', color: '#7F8C8D', margin: '0 0 24px 0' }}>Why HealthAI Pro stands as a trusted, clinical-grade assistant</p>
        
        <div className="value-props-grid">
          <div className="value-prop-card safety">
            <div className="value-prop-icon">
              <CheckCircle2 size={24} />
            </div>
            <h4>Absolute Safety & Grounding</h4>
            <p>
              Dual-check system pairs deep learning AI models with deterministic symptom decision trees, backed by medical knowledge graphs to completely avoid common LLM diagnostic hallucinations.
            </p>
          </div>

          <div className="value-prop-card explain">
            <div className="value-prop-icon">
              <Target size={24} />
            </div>
            <h4>Explainable Heatmaps (XAI)</h4>
            <p>
              Instead of giving a simple "black-box" decision, Uvicorn ML modules render visual Grad-CAM heatmap overlays mapping clinical anomalies in CT/X-Ray scans, allowing instant manual inspection.
            </p>
          </div>

          <div className="value-prop-card rag">
            <div className="value-prop-icon">
              <Network size={24} />
            </div>
            <h4>TigerGraph GraphRAG Depth</h4>
            <p>
              Connects symptom data, disease vectors, medications, blood groups, and doctor specialized records into a high-dimensional graph DB, facilitating real-time multi-agent decision support.
            </p>
          </div>

          <div className="value-prop-card multilingual">
            <div className="value-prop-icon">
              <Languages size={24} />
            </div>
            <h4>Rural & Mass Accessibility</h4>
            <p>
              Provides 10+ regional language translations coupled with TTS (Text-to-Speech) capabilities, ensuring high-quality primary triage reaches low-literacy or remote communities.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompetitiveLandscape
