import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Profile from './pages/Profile'
import Appts from './pages/Appts'
import ApptDetail from './pages/ApptDetail'
import ApptNew from './pages/ApptNew'
import ApptEdit from './pages/ApptEdit'
import Patients from './pages/Patients'
import PatientDetail from './pages/PatientDetail'

function NotAuthorized(){
  return (
    <div style={{padding:40}}>
      <h2>Not authorized</h2>
      <p>You do not have permission to view this page.</p>
    </div>
  )
}

export default function AppShell(){
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [messages, setMessages] = useState({success: [], error: []})
  const nav = useNavigate()
  const location = useLocation()
  const ADMIN_ID = '6455b94454180c4f048fae5d'

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/users/me', { credentials: 'same-origin' })
      setUser(response.ok ? await response.json() : null)
    } catch {
      setUser(null)
    } finally {
      setAuthLoading(false)
    }
  }

  useEffect(() => {
    fetchUser()
  }, [location])

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } finally {
      setUser(null)
      nav('/')
    }
  }

  return (
    <div style={{display:'flex', flexDirection:'column', minHeight:'100vh'}}>
      <header style={{background:'white', borderBottom:'1px solid #e5e7eb', padding:'0 30px', boxShadow:'0 1px 3px rgba(0,0,0,0.1)'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', maxWidth:'1200px', margin:'0 auto', paddingTop:20}}>
          <h1 style={{margin:0, color:'#0066cc', fontSize:28}}>Novocare EMRS</h1>
        </div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', maxWidth:'1200px', margin:'0 auto', paddingBottom:20, paddingTop:10}}>
          <nav style={{display:'flex', gap:30, fontSize:15}}>
            <a href="/" style={{textDecoration:'none', color:'#2c3e50', fontWeight:500}}>Home</a>
            {user && String(user._id) === ADMIN_ID && (
              <Link to="/appts" style={{textDecoration:'none', color:'#2c3e50', fontWeight:500}}>All Appointments</Link>
            )}
          </nav>
          <nav id="user-nav" style={{fontSize:14}}>
            {!user ? (
              <a href="/login" style={{textDecoration:'none', color:'#0066cc', fontWeight:600}}>Login</a>
            ) : (
              <div style={{display:'flex', alignItems:'center', gap:20}}>
                <Link to="/appts/new" style={{textDecoration:'none', color:'#2c3e50'}}>Create Appointment</Link>
                <Link to="/profile" style={{textDecoration:'none', color:'#2c3e50'}}>My Dashboard</Link>
                <strong style={{color:'#2c3e50'}}>
                  {user.firstName} {user.lastName}
                </strong>
                <button onClick={logout} style={{background:'#e74c3c', padding:'6px 12px', fontSize:13}}>Logout</button>
              </div>
            )}
          </nav>
        </div>
      </header>

      {messages.error.length > 0 && messages.error.map((msg, i) => (
        <div key={i} style={{padding:15, background:'#fee2e2', color:'#991b1b', borderLeft:'4px solid #dc2626'}}>{msg}</div>
      ))}
      {messages.success.length > 0 && messages.success.map((msg, i) => (
        <div key={i} style={{padding:15, background:'#dcfce7', color:'#166534', borderLeft:'4px solid #16a34a'}}>{msg}</div>
      ))}

      <main style={{flex:1, maxWidth:'1200px', width:'100%', margin:'0 auto', padding:'30px'}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/profile" element={<Profile/>} />
          <Route path="/appts" element={user && String(user._id) === ADMIN_ID ? <Appts/> : <NotAuthorized/>} />
          <Route path="/appts/new" element={
            authLoading
              ? <div>Checking login...</div>
              : user
                ? <ApptNew/>
                : <Navigate to="/login" replace state={{ from: location }} />
          } />
          <Route path="/appts/:id/edit" element={<ApptEdit/>} />
          <Route path="/appts/:id" element={<ApptDetail/>} />
          <Route path="/patients" element={<Patients/>} />
          <Route path="/patients/:id" element={<PatientDetail/>} />
        </Routes>
      </main>

      <footer style={{marginTop:'auto', background:'white', borderTop:'1px solid #e5e7eb', padding:'30px', textAlign:'center', color:'#666', fontSize:14}}>
        <p>©2026 Novocare Inc. All rights reserved.</p>
      </footer>
    </div>
  )
}
