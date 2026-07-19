import React, { useState, useEffect, useRef } from 'react'
import { MessageSquare, X, Send, Bot, User, Minimize2, Maximize2 } from 'lucide-react'
import './CopilotWidget.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function CopilotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  
  // Determine role and accent color dynamically based on route
  const path = window.location.pathname
  const isPatientPortal = path.startsWith('/patient')
  const role = isPatientPortal ? 'patient' : 'doctor'
  const accentColor = isPatientPortal ? '#1abc9c' : '#9b59b6' // Teal for patient, purple/indigo for doctor
  const accentClass = isPatientPortal ? 'accent-teal' : 'accent-indigo'

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  // Load welcome message when widget is opened for the first time
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeText = isPatientPortal
        ? "Hello! I am your AI Health Co-Pilot. I am connected to your patient record and medical graph. Ask me about your vitals, medications, or doctor recommendations!"
        : "Welcome Doctor. I am your AI Clinical Co-Pilot. I have direct access to this patient's vitals, diagnosed conditions, and the MedGraph knowledge base. You can ask me to fetch vitals, suggest specialists, or query the graph."
      
      setMessages([
        { id: 'welcome', sender: 'assistant', text: welcomeText, timestamp: new Date() }
      ])
    }
  }, [isOpen, isPatientPortal])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!input.trim() || isTyping) return

    const userMessage = input.trim()
    setInput('')
    
    // Add user message to chat
    const userMsgId = Date.now().toString()
    setMessages(prev => [...prev, { id: userMsgId, sender: 'user', text: userMessage, timestamp: new Date() }])
    setIsTyping(true)

    // Add temporary empty assistant message that will be populated by the stream
    const assistantMsgId = (Date.now() + 1).toString()
    setMessages(prev => [...prev, { id: assistantMsgId, sender: 'assistant', text: '', timestamp: new Date() }])

    try {
      // Determine patient ID from localStorage if possible
      let patientId = 'P001' // default
      if (isPatientPortal) {
        const savedName = localStorage.getItem('demo-patient-name')
        if (savedName && savedName.includes('Sarah')) {
          patientId = 'P002'
        }
      } else {
        // If clinician portal, see if a patient is currently selected
        // We can inspect URL or local storage
        const currentPatient = localStorage.getItem('selected-patient-id')
        if (currentPatient) {
          patientId = currentPatient
        }
      }

      const response = await fetch(`${API_URL}/api/copilot/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage,
          patient_id: patientId,
          role: role,
          language: 'en'
        })
      })

      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let done = false
      let buffer = ''

      while (!done) {
        const { value, done: doneReading } = await reader.read()
        done = doneReading
        const chunkValue = decoder.decode(value, { stream: !done })
        buffer += chunkValue

        // Process SSE lines
        let boundary = buffer.indexOf('\n\n')
        while (boundary !== -1) {
          const rawMessage = buffer.substring(0, boundary).trim()
          buffer = buffer.substring(boundary + 2)
          boundary = buffer.indexOf('\n\n')

          if (rawMessage.startsWith('data: ')) {
            try {
              const jsonStr = rawMessage.replace(/^data:\s*/, '')
              const data = JSON.parse(jsonStr)
              if (data.token) {
                // Update assistant message text in real-time
                setMessages(prev => prev.map(msg => {
                  if (msg.id === assistantMsgId) {
                    return { ...msg, text: msg.text + data.token }
                  }
                  return msg
                }))
              }
            } catch (err) {
              console.warn('SSE JSON parse error:', err)
            }
          }
        }
      }
    } catch (error) {
      console.error('Copilot connection error:', error)
      setMessages(prev => prev.map(msg => {
        if (msg.id === assistantMsgId) {
          return { 
            ...msg, 
            text: `Sorry, I'm experiencing connectivity issues with the clinical orchestrator. Vitals summary fallback: BP is stable, heart rate is within normal limits.` 
          }
        }
        return msg
      }))
    } finally {
      setIsTyping(false)
    }
  }

  // If not open, show simple floating bubble
  if (!isOpen) {
    return (
      <button 
        className={`copilot-bubble ${accentClass} animate-bounce-subtle`}
        style={{ '--accent-color': accentColor }}
        onClick={() => setIsOpen(true)}
        title="Open AI Clinical Co-Pilot"
      >
        <MessageSquare size={26} color="#ffffff" />
        <span className="pulse-ring"></span>
      </button>
    )
  }

  return (
    <div 
      className={`copilot-card ${accentClass} ${isMinimized ? 'minimized' : ''} glass-panel`}
      style={{ '--accent-color': accentColor }}
    >
      {/* Card Header */}
      <div className="copilot-header" style={{ background: `linear-gradient(135deg, ${accentColor}, #2c3e50)` }}>
        <div className="header-info">
          <Bot size={20} className="bot-icon animate-pulse-slow" />
          <div>
            <h3>Clinical Co-Pilot</h3>
            <span className="status-indicator-live">Live Orchestration</span>
          </div>
        </div>
        <div className="header-actions">
          <button onClick={() => setIsMinimized(!isMinimized)} title={isMinimized ? "Restore" : "Minimize"}>
            {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
          </button>
          <button onClick={() => setIsOpen(false)} title="Close">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Card Body (Messages) */}
      {!isMinimized && (
        <>
          <div className="copilot-body">
            <div className="messages-list">
              {messages.map((msg) => (
                <div key={msg.id} className={`message-row ${msg.sender === 'user' ? 'user-row' : 'bot-row'}`}>
                  <div className="message-avatar">
                    {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className="message-content">
                    <p style={{ whiteSpace: 'pre-line' }}>{msg.text}</p>
                    <span className="time-stamp">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
              {isTyping && messages[messages.length - 1]?.text === '' && (
                <div className="message-row bot-row">
                  <div className="message-avatar">
                    <Bot size={14} />
                  </div>
                  <div className="message-content typing-indicator">
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                    <span className="typing-dot"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Card Footer (Input Form) */}
          <form className="copilot-footer" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Ask anything or request tools..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" disabled={!input.trim() || isTyping}>
              <Send size={16} />
            </button>
          </form>
        </>
      )}
    </div>
  )
}

export default CopilotWidget
