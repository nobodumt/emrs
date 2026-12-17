import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function ApptEdit() {
  const { id } = useParams()
  const nav = useNavigate()
  const [trade, setTrade] = useState(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [status, setStatus] = useState('')
  const [details, setDetails] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`/api/appts/${id}`).then(r => r.json()).then(t => {
      setTrade(t)
      setName(t.name)
      setCategory(t.category)
      setSize(t.size)
      setColor(t.color)
      setStatus(t.status)
      setDetails(t.details)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  const submit = async e => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const res = await fetch(`/api/appts/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, category, size, color, status, details})
      })
      const data = await res.json().catch(()=>({}))
      if(res.ok) {
        nav(`/appts/${id}`)
      } else {
        setError(data.error || 'Failed to save appointment')
      }
    } catch(err) {
      setError('Network error while saving appointment')
    } finally {
      setSaving(false)
    }
  }

  if(loading) return <div>Loading...</div>
  if(!trade) return <div>Appointment not found</div>

  return (
    <article>
      <h2>Edit Appointment</h2>
      {error && <p role="alert" style={{color:'#b91c1c'}}>{error}</p>}
      <form onSubmit={submit}>
        <label htmlFor="category">Physician/PA</label><br />
        <select id="category" value={category} onChange={e=>setCategory(e.target.value)} required>
          <option>{category}</option>
        </select><br /><br />
        
        <label htmlFor="name">Patient name</label><br />
        <input type="text" id="name" value={name} onChange={e=>setName(e.target.value)} required /><br /><br />
        
        <label htmlFor="size">Date & Time</label><br />
        <input type="text" id="size" value={size} onChange={e=>setSize(e.target.value)} required /><br /><br />
        
        <label htmlFor="color">Phone number</label><br />
        <input type="text" id="color" value={color} onChange={e=>setColor(e.target.value)} required /><br /><br />
        
        <label htmlFor="status">Appointment Status</label><br />
        <select id="status" value={status} onChange={e=>setStatus(e.target.value)} required>
          <option value={status}>{status}</option>
          {status !== 'Upcoming' && <option value="Upcoming">Upcoming</option>}
          {status !== 'In Progress' && <option value="In Progress">In Progress</option>}
          {status !== 'Completed' && <option value="Completed">Completed</option>}
        </select><br /><br />
        
        <label htmlFor="description">Description/Notes:</label><br />
        <textarea id="description" value={details} onChange={e=>setDetails(e.target.value)} rows="15" placeholder="Enter in any patient and appointment notes & details here" required minLength="10"></textarea><br /><br />
        
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Appointment'}</button>
      </form>
    </article>
  )
}
