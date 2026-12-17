import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

export default function ApptDetail() {
  const { id } = useParams()
  const [trade, setTrade] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([
      fetch(`/api/appts/${id}`).then(r => r.json()),
      fetch('/api/users/me').then(r => r.ok ? r.json() : null)
    ]).then(([t, u]) => {
      setTrade(t)
      setUser(u)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  if(loading) return <div>Loading...</div>
  if(!trade) return <div>Appointment not found</div>

  const creatorId = trade?.creator?._id || trade?.creator
  const isCreator = user && creatorId && String(user._id) === String(creatorId)

  const handleDelete = async () => {
    if(!window.confirm('Are you sure you want to delete this appointment?')) return
    try {
      const res = await fetch(`/api/appts/${trade._id}`, { method: 'DELETE' })
      if(res.ok) {
        navigate('/profile', { state: { toast: 'Appointment deleted' } })
      } else {
        const data = await res.json().catch(()=>({error: 'Delete failed'}))
        alert(data.error || 'Failed to delete appointment')
      }
    } catch(err) {
      alert('Network error')
    }
  }

  return (
    <article>
      <h1>{trade.name}</h1>
      <p><small>{trade.status} Appointment with {trade.category} | {trade.size}</small></p>
      
          {isCreator && (
        <div>
          <Link to={`/appts/${trade._id}/edit`}><button>Edit Appointment</button></Link>
          {trade.status === 'Upcoming' && (
            <>
              <button style={{marginLeft:5}}>Start Appointment</button>
              <button style={{marginLeft:5}} onClick={handleDelete}>Delete Appointment</button>
            </>
          )}
          {trade.status === 'In Progress' && (
            <button style={{marginLeft:5}}>Complete Appointment</button>
          )}
        </div>
      )}
      
      <div style={{marginTop:20}}>
        <h2>Patient Info</h2>
        <ul>
          <li>Phone number: {trade.color}</li>
        </ul>
        
        <h2>Description/Notes</h2>
        <p>{trade.details}</p>
      </div>
    </article>
  )
}
