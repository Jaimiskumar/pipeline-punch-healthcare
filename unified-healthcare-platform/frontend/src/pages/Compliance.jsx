import React, { useState, useEffect } from 'react'
import { ShieldAlert, Search, Calendar, UserCheck, UserX, HelpCircle, Filter, CheckCircle, AlertTriangle } from 'lucide-react'
import api from '../services/api'

function Compliance() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterDate, setFilterDate] = useState('')
  
  // Local state for patients consent status to manage from this dashboard
  const [patients, setPatients] = useState([
    { id: 'P001', name: 'John Anderson', age: 45, gender: 'Male', consentStatus: 'Granted' },
    { id: 'P002', name: 'Sarah Miller', age: 32, gender: 'Female', consentStatus: 'Granted' },
    { id: 'P003', name: 'Michael Chen', age: 58, gender: 'Male', consentStatus: 'Granted' },
    { id: 'P004', name: 'Emma Wilson', age: 28, gender: 'Female', consentStatus: 'Granted' },
    { id: 'P005', name: 'David Kumar', age: 51, gender: 'Male', consentStatus: 'Granted' }
  ])

  // Fetch compliance logs
  const fetchLogs = () => {
    setLoading(true)
    api.get('/api/compliance/logs')
      .then(response => {
        setLogs(response.data.logs || [])
      })
      .catch(error => {
        console.error("Error fetching compliance logs:", error)
      })
      .finally(() => {
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchLogs()
    
    // Load patients actual consent status if stored in localStorage
    const savedPatients = localStorage.getItem('healthai-patients')
    if (savedPatients) {
      try {
        const parsed = JSON.parse(savedPatients)
        const updated = patients.map(p => {
          const match = parsed.find(x => x.id === p.id)
          return match ? { ...p, consentStatus: match.consent_status || match.consentStatus || 'Granted' } : p
        })
        setPatients(updated)
      } catch (e) {
        console.error(e)
      }
    }
  }, [])

  // Toggle patient consent status
  const handleToggleConsent = async (patientId, currentStatus) => {
    const nextStatus = currentStatus === 'Granted' ? 'Revoked' : 'Granted'
    
    try {
      // POST to backend
      await api.post(`/api/patients/${patientId}/consent`, { status: nextStatus })
      
      // Update local compliance UI patients state
      const updatedPatients = patients.map(p => {
        if (p.id === patientId) {
          return { ...p, consentStatus: nextStatus }
        }
        return p
      })
      setPatients(updatedPatients)

      // Update main patients database in localStorage so it reflects everywhere
      const savedPatients = localStorage.getItem('healthai-patients')
      if (savedPatients) {
        const parsed = JSON.parse(savedPatients)
        const updatedParsed = parsed.map(p => {
          if (p.id === patientId) {
            return { ...p, consent_status: nextStatus }
          }
          return p
        })
        localStorage.setItem('healthai-patients', JSON.stringify(updatedParsed))
      }

      // Refresh compliance audit logs to show the WRITE event
      fetchLogs()
    } catch (error) {
      console.error("Failed to update consent:", error)
      alert("Error updating consent status on database.")
    }
  }

  // Filter logs based on search query (Patient ID / Accessor / Patient Name) and Date
  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.patient_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.patient_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.who.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDate = !filterDate || log.timestamp.startsWith(filterDate)
    
    return matchesSearch && matchesDate
  })

  // Helper to retrieve consent status for log rows dynamically
  const getConsentForPatient = (patientId) => {
    const match = patients.find(p => p.id === patientId)
    return match ? match.consentStatus : 'Granted'
  }

  return (
    <div style={{ padding: '32px 40px', maxWidth: '1600px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
      {/* Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '32px', borderBottom: '1px solid #E1E8ED', paddingBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#0A2540', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShieldAlert size={36} color="#9B59B6" /> HIPAA Audit & Consent Compliance
          </h1>
          <p style={{ fontSize: '15px', color: '#7F8C8D', margin: 0 }}>
            Real-time tracking of patient record accesses, audit logging, and e-consent authorizations
          </p>
        </div>
        <span style={{
          padding: '8px 16px',
          background: '#E8F8F5',
          color: '#117A65',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          border: '1px solid #A3E4D7'
        }}>
          <CheckCircle size={14} /> HIPAA Compliant
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '24px' }}>
        {/* Left Side: Audit Access Logs Table */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #E1E8ED', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0A2540', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={18} color="#9B59B6" /> Patient Access Logs ({filteredLogs.length})
          </h3>

          {/* Filter Bar */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#7F8C8D' }} />
              <input
                type="text"
                placeholder="Search by Accessor, Patient name, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px 10px 38px',
                  border: '1px solid #E1E8ED',
                  borderRadius: '8px',
                  fontSize: '13.5px',
                  outline: 'none'
                }}
              />
            </div>
            <div style={{ position: 'relative', width: '200px' }}>
              <Calendar size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#7F8C8D' }} />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px 10px 38px',
                  border: '1px solid #E1E8ED',
                  borderRadius: '8px',
                  fontSize: '13.5px',
                  outline: 'none',
                  color: '#2c3e50'
                }}
              />
            </div>
          </div>

          {/* Logs Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#F8FAFB', borderBottom: '2px solid #E1E8ED', color: '#7F8C8D', fontWeight: 600 }}>
                  <th style={{ padding: '12px 16px' }}>Timestamp</th>
                  <th style={{ padding: '12px 16px' }}>Accessor</th>
                  <th style={{ padding: '12px 16px' }}>Accessed Endpoint</th>
                  <th style={{ padding: '12px 16px' }}>Patient (ID)</th>
                  <th style={{ padding: '12px 16px' }}>Consent Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" style={{ padding: '40px', textAlign: 'center' }}>
                      <div className="loading-spinner" style={{ margin: '0 auto', width: '24px', height: '24px' }}></div>
                    </td>
                  </tr>
                ) : filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ padding: '30px', textAlign: 'center', color: '#7F8C8D' }}>
                      No matching compliance trace events found.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => {
                    const consent = getConsentForPatient(log.patient_id)
                    return (
                      <tr key={log.id} style={{ borderBottom: '1px solid #E1E8ED', transition: 'background 0.2s' }}>
                        <td style={{ padding: '14px 16px', color: '#2C3E50', fontWeight: 500 }}>
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                        <td style={{ padding: '14px 16px', color: '#2980B9', fontWeight: 600 }}>
                          👤 {log.who}
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <code style={{ background: '#F0F3F4', padding: '3px 6px', borderRadius: '4px', color: '#E74C3C', fontSize: '12px' }}>
                            {log.method} {log.endpoint}
                          </code>
                        </td>
                        <td style={{ padding: '14px 16px', color: '#2C3E50' }}>
                          {log.patient_name} <span style={{ color: '#7F8C8D', fontSize: '11.5px' }}>({log.patient_id})</span>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{
                            padding: '4px 10px',
                            background: consent === 'Granted' ? '#E8F8F5' : '#FDEDEC',
                            color: consent === 'Granted' ? '#117A65' : '#922B21',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 700,
                            border: `1px solid ${consent === 'Granted' ? '#A3E4D7' : '#FADBD8'}`
                          }}>
                            {consent === 'Granted' ? 'Consent: Granted' : 'Consent: Revoked'}
                          </span>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Consent Authorizations Management */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', border: '1px solid #E1E8ED', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0A2540', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UserCheck size={18} color="#9B59B6" /> Patient Consent Registry
            </h3>
            <p style={{ fontSize: '13px', color: '#7F8C8D', marginBottom: '20px', lineHeight: '1.4' }}>
              Manage legal patient data sharing authorizations. Patients can revoke sharing rights at any time, instantly locking EHR record access.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {patients.map((patient) => (
                <div key={patient.id} style={{
                  padding: '16px',
                  background: '#F8FAFB',
                  border: '1px solid #E1E8ED',
                  borderRadius: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.2s'
                }}>
                  <div>
                    <h4 style={{ fontSize: '14.5px', fontWeight: 700, color: '#0A2540', margin: '0 0 4px 0' }}>
                      {patient.name}
                    </h4>
                    <p style={{ fontSize: '12px', color: '#7F8C8D', margin: 0 }}>
                      ID: {patient.id} • {patient.age}Y • {patient.gender}
                    </p>
                  </div>
                  
                  {/* Toggle Consent Button */}
                  <button
                    onClick={() => handleToggleConsent(patient.id, patient.consentStatus)}
                    style={{
                      padding: '8px 14px',
                      background: patient.consentStatus === 'Granted' ? '#27AE60' : '#E74C3C',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      transition: 'all 0.2s'
                    }}
                  >
                    {patient.consentStatus === 'Granted' ? (
                      <>
                        <UserCheck size={14} /> Granted
                      </>
                    ) : (
                      <>
                        <UserX size={14} /> Revoked
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Guidelines Alert */}
          <div style={{
            background: '#FFF4E6',
            color: '#D35400',
            border: '1px solid #F5CBA7',
            padding: '20px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'start',
            gap: '12px'
          }}>
            <AlertTriangle size={24} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 700, margin: '0 0 6px 0' }}>HIPAA Compliance Rules</h4>
              <p style={{ fontSize: '12.5px', margin: 0, opacity: 0.9, lineHeight: '1.4' }}>
                Under HIPAA Security Rules, all access queries to patient electronic health records (EHR) must be logged with verified digital signatures. Revocation of consent restricts any further read authorizations immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Compliance
