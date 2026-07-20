import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, Search, MapPin, Pill, Star, Compass, Phone, Bed, Clock, RefreshCw } from 'lucide-react'
import api from '../services/api'
import './PatientPortal.css'

function PatientMap() {
  const navigate = useNavigate()
  const [mapLoaded, setMapLoaded] = useState(false)
  const [locationEnabled, setLocationEnabled] = useState(false)
  
  // Default coordinates (Mumbai, India center as default mock city)
  const [userLat, setUserLat] = useState(19.0760)
  const [userLng, setUserLng] = useState(72.8777)
  const [gpsLoading, setGpsLoading] = useState(false)

  // Filters
  const [showHospitals, setShowHospitals] = useState(true)
  const [showPharmacies, setShowPharmacies] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItemId, setSelectedItemId] = useState(null)

  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])

  // Dynamic nearby calculation (places hospitals & pharmacies near active user coordinates)
  const [items, setItems] = useState([])

  // Load Leaflet dynamically via CDN to prevent npm version mismatches
  useEffect(() => {
    if (window.L) {
      setMapLoaded(true)
      return
    }

    let cssReady = false
    let jsReady = false

    const checkReady = () => {
      if (cssReady && jsReady) {
        setMapLoaded(true)
      }
    }

    // Leaflet CSS
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
    link.onload = () => {
      cssReady = true
      checkReady()
    }
    document.head.appendChild(link)

    // Leaflet JS
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
    script.async = true
    script.onload = () => {
      jsReady = true
      checkReady()
    }
    document.body.appendChild(script)
  }, [])

  const calculateHaversineDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371 // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }

  const loadFallbackSimulation = (lat, lng) => {
    const rawItems = [
      {
        id: 1,
        name: "City General Hospital (Simulated)",
        latOffset: 0.012,
        lngOffset: -0.015,
        distanceVal: 2.3,
        rating: 4.8,
        isHospital: true,
        details: "ICU Beds, Emergency Triage, Blood Bank, Surgery Centers",
        beds: 12,
        phone: "+1 555-0199"
      },
      {
        id: 2,
        name: "Apollo Medical Center (Simulated)",
        latOffset: -0.022,
        lngOffset: 0.024,
        distanceVal: 4.1,
        rating: 4.9,
        isHospital: true,
        details: "Cardiology, Critical Care, Neonatal ICU, Trauma Unit",
        beds: 18,
        phone: "+1 555-0144"
      },
      {
        id: 3,
        name: "Max Healthcare (Simulated)",
        latOffset: 0.031,
        lngOffset: 0.034,
        distanceVal: 5.8,
        rating: 4.7,
        isHospital: true,
        details: "Neurology, Advanced Diagnostic Lab, General Beds",
        beds: 8,
        phone: "+1 555-0122"
      },
      {
        id: 101,
        name: "Wellness Pharmacy (Simulated)",
        latOffset: -0.007,
        lngOffset: -0.006,
        distanceVal: 1.2,
        rating: 4.6,
        isHospital: false,
        details: "24/7 Dispensary, Oxygen cylinders, Vaccine administration",
        hours: "24/7 Open",
        stock: "High Stock",
        phone: "+1 555-0322"
      },
      {
        id: 102,
        name: "Metro Medicose (Simulated)",
        latOffset: 0.015,
        lngOffset: -0.012,
        distanceVal: 2.8,
        rating: 4.5,
        isHospital: false,
        details: "Prescription fulfillment, Generic alternatives, Surgical masks",
        hours: "8 AM - 11 PM",
        stock: "Medium Stock",
        phone: "+1 555-0355"
      },
      {
        id: 103,
        name: "CureAll Pharmacy (Simulated)",
        latOffset: -0.018,
        lngOffset: 0.019,
        distanceVal: 3.5,
        rating: 4.4,
        isHospital: false,
        details: "OTC medicines, Wellness check, Blood pressure monitors",
        hours: "9 AM - 9 PM",
        stock: "High Stock",
        phone: "+1 555-0388"
      }
    ]

    const calculated = rawItems.map(item => ({
      ...item,
      lat: lat + item.latOffset,
      lng: lng + item.lngOffset,
      distance: `${item.distanceVal} km`
    }))

    setItems(calculated)
  }

  // Fetch real items relative to user coordinates using OpenStreetMap Overpass API
  useEffect(() => {
    const fetchNearby = async () => {
      try {
        const radius = 15000 // 15km search radius
        const query = `
          [out:json][timeout:25];
          (
            node["amenity"="hospital"](around:${radius},${userLat},${userLng});
            way["amenity"="hospital"](around:${radius},${userLat},${userLng});
            node["amenity"="pharmacy"](around:${radius},${userLat},${userLng});
            way["amenity"="pharmacy"](around:${radius},${userLat},${userLng});
          );
          out center;
        `
        const url = `https://overpass.openstreetmap.fr/api/interpreter?data=${encodeURIComponent(query)}`
        const res = await fetch(url)
        if (!res.ok) throw new Error("Overpass API error status: " + res.status)
        const data = await res.json()
        
        const fetchedItems = []
        if (data.elements && data.elements.length > 0) {
          data.elements.forEach((el, index) => {
            const name = el.tags?.name || (el.tags?.amenity === 'hospital' ? 'Unnamed Hospital' : 'Unnamed Pharmacy')
            const lat = el.lat || el.center?.lat
            const lng = el.lon || el.center?.lon
            
            if (!lat || !lng) return
            
            const isHospital = el.tags?.amenity === 'hospital'
            const distKm = calculateHaversineDistance(userLat, userLng, lat, lng)
            
            fetchedItems.push({
              id: el.id || index,
              name: name,
              lat: lat,
              lng: lng,
              distanceVal: distKm,
              distance: `${distKm.toFixed(1)} km`,
              rating: (4.0 + ((el.id || 0) % 10) / 10).toFixed(1),
              isHospital: isHospital,
              details: el.tags?.description || el.tags?.operator || (isHospital ? "Live General Hospital Facility" : "Local Chemist Pharmacy Store"),
              phone: el.tags?.phone || el.tags?.["contact:phone"] || el.tags?.mobile || "+91 98765 43210",
              hours: el.tags?.opening_hours || (isHospital ? "24/7 Open" : "9 AM - 9 PM"),
              beds: isHospital ? Math.floor(5 + ((el.id || 0) % 25)) : 0,
              stock: isHospital ? "" : (((el.id || 0) % 2 === 0) ? "High Stock" : "Medium Stock")
            })
          })
          
          // Sort closest first
          fetchedItems.sort((a, b) => a.distanceVal - b.distanceVal)
          setItems(fetchedItems)
        } else {
          loadFallbackSimulation(userLat, userLng)
        }
      } catch (e) {
        console.error("Overpass fetching failed, using fallback simulated locations:", e)
        loadFallbackSimulation(userLat, userLng)
      }
    }

    fetchNearby()
  }, [userLat, userLng])

  // Map Initialization & Marker Updates
  useEffect(() => {
    if (!mapLoaded || !mapContainerRef.current) return

    // Clean up existing map instance
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove()
      mapInstanceRef.current = null
    }

    // Initialize Map
    const map = window.L.map(mapContainerRef.current, {
      zoomControl: false
    }).setView([userLat, userLng], 13)

    mapInstanceRef.current = map

    // Add Zoom Control at bottom right
    window.L.control.zoom({
      position: 'bottomright'
    }).addTo(map)

    // Add beautiful OpenStreetMap tile layer
    window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      maxZoom: 20
    }).addTo(map)

    // Clear previous markers
    markersRef.current.forEach(m => m.remove())
    markersRef.current = []

    // 1. Add User marker
    const userPulseHtml = `<div class="user-pulse-dot" title="You are here"></div>`
    const userIcon = window.L.divIcon({
      className: 'custom-user-marker',
      html: userPulseHtml,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    })
    
    const userMarker = window.L.marker([userLat, userLng], { icon: userIcon })
      .addTo(map)
      .bindPopup(`<strong>You are here</strong><br/>Location active.`)
    markersRef.current.push(userMarker)

    // Filtered Items to show on map
    const query = searchQuery.toLowerCase().trim()
    const filtered = items.filter(item => {
      const matchesFilter = (item.isHospital && showHospitals) || (!item.isHospital && showPharmacies)
      const matchesSearch = item.name.toLowerCase().includes(query) || item.details.toLowerCase().includes(query)
      return matchesFilter && matchesSearch
    })

    // Custom Div Icons for Hospitals & Pharmacies to bypass resource loading issues
    const hospitalSvg = `
      <div class="map-pin hospital-pin">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>
      </div>`

    const pharmacySvg = `
      <div class="map-pin pharmacy-pin">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>
      </div>`

    // 2. Add Item markers
    filtered.forEach(item => {
      const pinHtml = item.isHospital ? hospitalSvg : pharmacySvg
      const customIcon = window.L.divIcon({
        className: `custom-item-marker ${item.id === selectedItemId ? 'marker-selected' : ''}`,
        html: pinHtml,
        iconSize: [30, 42],
        iconAnchor: [15, 42],
        popupAnchor: [0, -40]
      })

      const popupContent = `
        <div class="map-popup-card">
          <h4 style="margin: 0 0 6px 0; color: #2C3E50; font-size: 14px; font-weight: 700;">${item.name}</h4>
          <p style="margin: 0 0 8px 0; font-size: 11px; color: #7F8C8D;">${item.isHospital ? '🏥 Hospital' : '💊 Medical Pharmacy'}</p>
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <span style="font-size: 11px; background: #EBF5FB; color: #2980B9; padding: 2px 6px; border-radius: 4px; font-weight: 600;">${item.distance} away</span>
            <span style="font-size: 11px; display: flex; align-items: center; gap: 2px; color: #F1C40F; font-weight: 600;">★ ${item.rating}</span>
          </div>
          <p style="margin: 0 0 10px 0; font-size: 11px; line-height: 1.4; color: #5D6D7E;">${item.details}</p>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <button id="btn-popup-${item.id}" class="popup-btn-action" style="width: 100%; padding: 6px 10px; font-size: 11px; border: none; border-radius: 6px; background: #3498DB; color: white; cursor: pointer; font-weight: 600;">
              ${item.isHospital ? 'Request Bed' : 'View Stock'}
            </button>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name)}+${item.lat},${item.lng}" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: center; justify-content: center; gap: 4px; width: 100%; padding: 6px 10px; font-size: 11px; border: 1px solid #CBD5E1; border-radius: 6px; background: white; color: #1E293B; font-weight: 600; text-decoration: none; text-align: center; box-sizing: border-box;">
              🗺️ Go to Map
            </a>
          </div>
        </div>
      `

      const marker = window.L.marker([item.lat, item.lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(popupContent)
      
      // Listener inside leaflet popup to connect back to react handlers
      marker.on('popupopen', () => {
        setSelectedItemId(item.id)
        const btn = document.getElementById(`btn-popup-${item.id}`)
        if (btn) {
          btn.onclick = () => {
            if (item.isHospital) {
              handleRequestBed(item)
            } else {
              alert(`Details for ${item.name}:\nHours: ${item.hours}\nStock Status: ${item.stock}\nPhone: ${item.phone}`)
            }
          }
        }
      })

      marker.on('popupclose', () => {
        setSelectedItemId(null)
      })

      markersRef.current.push(marker)
      
      // If we programmatically selected an item, auto open popup
      if (item.id === selectedItemId) {
        marker.openPopup()
      }
    })

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [mapLoaded, items, showHospitals, showPharmacies, searchQuery, selectedItemId])

  // Get current browser location
  const handleEnableLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.")
      return
    }

    setGpsLoading(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLat(position.coords.latitude)
        setUserLng(position.coords.longitude)
        setLocationEnabled(true)
        setGpsLoading(false)
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([position.coords.latitude, position.coords.longitude], 13)
        }
      },
      (error) => {
        console.error("GPS Error:", error)
        setGpsLoading(false)
        alert("Could not retrieve GPS location. Showing fallback demo coordinates instead.")
      },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  const handleItemClick = (item) => {
    setSelectedItemId(item.id)
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([item.lat, item.lng], 14)
    }
  }

  const handleRequestBed = (hospital) => {
    localStorage.setItem('allocated-hospital-name', hospital.name)
    localStorage.setItem('demo-patient-name', 'Sarah Miller')
    
    const newNotif = {
      id: Date.now(),
      message: `Emergency Bed Reserved at ${hospital.name} via map. Triage dispatch updated.`,
      time: 'Just now',
      type: 'success'
    }
    const saved = localStorage.getItem('patient-notifications')
    const parsed = saved ? JSON.parse(saved) : []
    parsed.unshift(newNotif)
    localStorage.setItem('patient-notifications', JSON.stringify(parsed))

    navigate('/patient/queue')
  }

  const query = searchQuery.toLowerCase().trim()
  const filteredList = items.filter(item => {
    const matchesFilter = (item.isHospital && showHospitals) || (!item.isHospital && showPharmacies)
    const matchesSearch = item.name.toLowerCase().includes(query) || item.details.toLowerCase().includes(query)
    return matchesFilter && matchesSearch
  })

  return (
    <div className="patient-map-page">
      {/* Sidebar List and Controls */}
      <div className="map-sidebar">
        <div className="map-sidebar-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 15 }}>
            <Compass size={28} className="spin-icon" color="#3498DB" />
            <div>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#2C3E50' }}>Find My Hospital</h2>
              <p style={{ margin: 0, fontSize: '12px', color: '#7F8C8D' }}>Locate nearby medical resources and drug stores</p>
            </div>
          </div>

          {/* Search */}
          <div className="map-search-bar">
            <Search size={16} color="#7F8C8D" />
            <input 
              type="text" 
              placeholder="Search hospital or store..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="map-filter-chips">
            <button 
              className={`filter-chip hospital ${showHospitals ? 'active' : ''}`}
              onClick={() => setShowHospitals(!showHospitals)}
            >
              <Building2 size={14} />
              Hospitals
            </button>
            <button 
              className={`filter-chip pharmacy ${showPharmacies ? 'active' : ''}`}
              onClick={() => setShowPharmacies(!showPharmacies)}
            >
              <Pill size={14} />
              Medical Stores
            </button>
          </div>
        </div>

        {/* Location permission banner */}
        {!locationEnabled && (
          <div className="location-request-banner">
            <p>Showing default mock city. Enable GPS to locate actual facilities near your exact position!</p>
            <button 
              className="gps-enable-btn"
              onClick={handleEnableLocation}
              disabled={gpsLoading}
            >
              {gpsLoading ? 'Accessing GPS...' : 'Enable My Location'}
            </button>
          </div>
        )}

        {/* List of items */}
        <div className="map-items-list">
          <div className="results-count">
            Showing {filteredList.length} matching locations
          </div>
          {filteredList.map(item => (
            <div 
              key={item.id} 
              className={`map-item-card ${selectedItemId === item.id ? 'active' : ''}`}
              onClick={() => handleItemClick(item)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div className={`card-icon-wrap ${item.isHospital ? 'hospital' : 'pharmacy'}`}>
                    {item.isHospital ? <Building2 size={16} /> : <Pill size={16} />}
                  </div>
                  <div>
                    <h4 className="card-title">{item.name}</h4>
                    <span className="card-type-lbl">{item.isHospital ? '🏥 Hospital' : '💊 Pharmacy'}</span>
                  </div>
                </div>
                <div className="card-right">
                  <span className="dist-lbl">{item.distance}</span>
                  <div className="rating-lbl"><Star size={10} fill="#F1C40F" color="#F1C40F" /> {item.rating}</div>
                </div>
              </div>
              <p className="card-desc">{item.details}</p>
              
              {selectedItemId === item.id && (
                <div className="card-actions-expanded animate-fade-in">
                  <div className="contact-info">
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Phone size={10} /> {item.phone}</span>
                    {!item.isHospital && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={10} /> {item.hours}</span>}
                    {item.isHospital && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Bed size={10} /> {item.beds} Beds Avail</span>}
                  </div>
                  <button 
                    className="card-main-action-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (item.isHospital) {
                        handleRequestBed(item)
                      } else {
                        alert(`Information: ${item.name} is open ${item.hours}. Stock Level: ${item.stock}. Call: ${item.phone}`)
                      }
                    }}
                    style={{ marginBottom: '8px' }}
                  >
                    {item.isHospital ? 'Reserve Bed Now' : 'Check Live Stock'}
                  </button>
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name)}+${item.lat},${item.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-sec-action-btn"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #CBD5E1',
                      borderRadius: '8px',
                      background: 'white',
                      color: '#1E293B',
                      fontWeight: '600',
                      fontSize: '12px',
                      cursor: 'pointer',
                      textDecoration: 'none',
                      textAlign: 'center',
                      boxSizing: 'border-box',
                      transition: 'background 0.2s'
                    }}
                  >
                    🗺️ Go to Map
                  </a>
                </div>
              )}
            </div>
          ))}
          {filteredList.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#7F8C8D', fontSize: '13px' }}>
              No nearby medical centers matched your search or filters.
            </div>
          )}
        </div>
      </div>

      {/* Map Window */}
      <div className="map-view-container">
        {!mapLoaded && (
          <div className="map-loader">
            <RefreshCw size={40} className="spin-icon" color="#3498DB" />
            <p>Loading interactive open-source maps...</p>
          </div>
        )}
        <div id="map-element" ref={mapContainerRef} style={{ width: '100%', height: '100%', outline: 'none' }} />
        
        {/* Floating location quick access */}
        {mapLoaded && (
          <button 
            className="gps-floating-btn" 
            onClick={handleEnableLocation}
            title="Recenter Map to Current GPS Coordinates"
            disabled={gpsLoading}
          >
            <Compass size={18} className={gpsLoading ? 'spin-icon' : ''} />
            <span>{locationEnabled ? 'Location Active' : 'My Location'}</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default PatientMap
