import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ApptNew() {
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [status, setStatus] = useState('Upcoming')
  const [details, setDetails] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetch('/api/users/me').then(r => r.ok ? r.json() : null).then(u => {
      setUser(u)
      if(u) setCategory(`${u.firstName} ${u.lastName}`)
    }).catch(() => setUser(null))
  }, [])

  const submit = async e => {
    e.preventDefault()
    try {
      const res = await fetch('/api/appts', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, category, size, color, status, details})
      })
      const data = await res.json().catch(()=>null)
      if(res.ok && data && (data._id || data.id)) {
        const id = data._id || data.id
        navigate(`/appts/${id}`)
      } else {
        console.error('Create appointment failed', res.status, data)
        alert((data && data.error) || 'Failed to create appointment')
      }
    } catch(err) {
      console.error('Network error creating appointment', err)
      alert('Network error creating appointment')
    }
  }

  return (
    <article>
      <h2>Create a new Appointment</h2>
      <form onSubmit={submit}>
        <label htmlFor="category">Physician/PA</label><br />
        <select id="category" value={category} onChange={e=>setCategory(e.target.value)} required>
          <option>{user?.firstName} {user?.lastName}</option>
        </select><br /><br />
        
        <label htmlFor="name">Patient name</label><br />
        <input type="text" id="name" value={name} onChange={e=>setName(e.target.value)} required /><br /><br />
        
        <label htmlFor="size">Date & Time</label><br />
        <input type="text" id="size" value={size} onChange={e=>setSize(e.target.value)} required /><br /><br />
        
        <label htmlFor="color">Phone number</label><br />
        <input type="text" id="color" value={color} onChange={e=>setColor(e.target.value)} required /><br /><br />
        
        <label htmlFor="status">Appointment Status</label><br />
        <select id="status" value={status} onChange={e=>setStatus(e.target.value)} required>
          <option value="Upcoming">Upcoming</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select><br /><br />
        
        <label htmlFor="description">Description/Notes:</label><br />
        <textarea id="description" value={details} onChange={e=>setDetails(e.target.value)} rows="15" placeholder="Enter in any patient and appointment notes & details here" required minLength="10"></textarea><br /><br />
        
        <button type="submit">Create Appointment</button>
      </form>
    </article>
  )
}
