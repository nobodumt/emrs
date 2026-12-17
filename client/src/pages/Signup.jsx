import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Signup() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const submit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({firstName, lastName, email, password})
      })
      const data = await res.json()
      if(!res.ok) {
        setError(data.error || 'Signup failed')
        setLoading(false)
        return
      }
      nav('/login')
    } catch(err) {
      setError('An error occurred. Please try again.')
      setLoading(false)
    }
  }

  return (
    <article style={{maxWidth:400, margin:'0 auto'}}>
      <h1 style={{textAlign:'center'}}>Create Account</h1>
      <p style={{textAlign:'center', color:'#666', marginBottom:30}}>
        Already have an account? <Link to="/login" style={{color:'#0066cc', fontWeight:600}}>Login here</Link>
      </p>
      {error && <div style={{padding:12, background:'#fee2e2', color:'#991b1b', borderRadius:6, marginBottom:20, borderLeft:'4px solid #dc2626'}}>{error}</div>}
      <form onSubmit={submit}>
        <div>
          <label htmlFor="firstName">First Name</label>
          <input type="text" id="firstName" value={firstName} onChange={e=>setFirstName(e.target.value)} required style={{width:'100%'}} />
        </div>
        
        <div>
          <label htmlFor="lastName">Last Name</label>
          <input type="text" id="lastName" value={lastName} onChange={e=>setLastName(e.target.value)} required style={{width:'100%'}} />
        </div>
        
        <div>
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" value={email} onChange={e=>setEmail(e.target.value)} required style={{width:'100%'}} />
        </div>
        
        <div>
          <label htmlFor="password">Password (min 8 characters)</label>
          <input type="password" id="password" value={password} onChange={e=>setPassword(e.target.value)} minLength="8" maxLength="64" required style={{width:'100%'}} />
        </div>
        
        <button type="submit" style={{width:'100%', padding:12, fontSize:16, fontWeight:600}} disabled={loading}>
          {loading ? 'Creating Account...' : 'Sign Up'}
        </button>
      </form>
    </article>
  )
}
