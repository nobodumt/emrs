import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch('/api/users/me').then(r => r.ok ? r.json() : null).then(setUser).catch(() => setUser(null))
  }, [])

  return (
    <div>
      {!user ? (
        <article style={{textAlign:'center', padding:'60px 30px', background:'linear-gradient(135deg, #0066cc 0%, #004399 100%)', color:'white', borderRadius:8, marginBottom:40}}>
          <h1 style={{color:'white', fontSize:40, marginBottom:20}}>Welcome to Novocare EMRS</h1>
          <p style={{fontSize:18, marginBottom:30, opacity:0.9}}>Electronic Medical Records System</p>
          <Link to="/login" style={{display:'inline-block', background:'white', color:'#0066cc', padding:'12px 30px', borderRadius:6, fontWeight:600, textDecoration:'none', marginRight:15}}>
            Login
          </Link>
          <Link to="/signup" style={{display:'inline-block', background:'rgba(255,255,255,0.2)', color:'white', padding:'12px 30px', borderRadius:6, fontWeight:600, textDecoration:'none', border:'2px solid white'}}>
            Sign Up
          </Link>
        </article>
      ) : (
        <article style={{textAlign:'center', padding:'40px 30px', background:'linear-gradient(135deg, #0066cc 0%, #004399 100%)', color:'white', borderRadius:8, marginBottom:40}}>
          <h1 style={{color:'white', fontSize:32, marginBottom:10}}>Welcome back, {user.firstName}!</h1>
          <p style={{fontSize:16, opacity:0.9}}>Manage your appointments and patients</p>
          
          <div style={{marginTop:40, display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(150px, 1fr))', gap:20}}>
            <Link to="/profile" style={{background:'white', color:'#0066cc', padding:'20px', borderRadius:6, textDecoration:'none', fontWeight:600}}>
              📊 Dashboard
            </Link>
            <Link to="/appts" style={{background:'white', color:'#0066cc', padding:'20px', borderRadius:6, textDecoration:'none', fontWeight:600}}>
              📅 All Appointments
            </Link>
            <Link to="/patients" style={{background:'white', color:'#0066cc', padding:'20px', borderRadius:6, textDecoration:'none', fontWeight:600}}>
              👥 All Patients
            </Link>
            <Link to="/appts/new" style={{background:'white', color:'#0066cc', padding:'20px', borderRadius:6, textDecoration:'none', fontWeight:600}}>
              ➕ New Appointment
            </Link>
          </div>
        </article>
      )}
    </div>
  )
}
