import React, {useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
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
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, password})
      })
      const data = await res.json()
      console.log('Login response:', res.status, data)
      if(!res.ok) {
        setError(data.error || 'Login failed')
        setLoading(false)
        return
      }
      nav('/')
    } catch(err) {
      console.error('Login error:', err)
      setError('An error occurred. Please try again.')
      setLoading(false)
    }
  }

  return (
    <article style={{maxWidth:400, margin:'0 auto'}}>
      <h1 style={{textAlign:'center'}}>Login</h1>
      <p style={{textAlign:'center', color:'#666', marginBottom:30}}>
        Don't have an account? <Link to="/signup" style={{color:'#0066cc', fontWeight:600}}>Sign up here</Link>
      </p>
      {error && <div style={{padding:12, background:'#fee2e2', color:'#991b1b', borderRadius:6, marginBottom:20, borderLeft:'4px solid #dc2626'}}>{error}</div>}
      <form onSubmit={submit}>
        <div>
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" value={email} onChange={e=>setEmail(e.target.value)} required style={{width:'100%'}} />
        </div>
        
        <div>
          <label htmlFor="password">Password</label>
          <input type="password" id="password" value={password} onChange={e=>setPassword(e.target.value)} required style={{width:'100%'}} />
        </div>
        
        <button type="submit" style={{width:'100%', padding:12, fontSize:16, fontWeight:600}} disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </article>
  )
}
