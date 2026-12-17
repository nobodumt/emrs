import React, {useEffect, useState} from 'react'
import { Link, useLocation } from 'react-router-dom'
import Toast from '../components/Toast'

export default function Profile(){
  const [user, setUser] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const location = useLocation()

  useEffect(()=>{
    let active = true

    const loadProfile = async () => {
      try {
        const userResponse = await fetch('/api/users/me', { credentials: 'same-origin' })
        if(!userResponse.ok) {
          if(active) setUser(null)
          return
        }

        const currentUser = await userResponse.json()
        if(active) setUser(currentUser)

        const appointmentsResponse = await fetch('/api/my/appts', { credentials: 'same-origin' })
        if(!appointmentsResponse.ok) {
          if(active) setAppointments([])
          return
        }

        const userAppointments = await appointmentsResponse.json()
        if(active) setAppointments(Array.isArray(userAppointments) ? userAppointments : [])
      } catch(err) {
        if(active) setAppointments([])
      } finally {
        if(active) setLoading(false)
      }
    }

    loadProfile()
    return () => { active = false }
  },[])

  useEffect(()=>{
    if(location?.state?.toast){
      setToast(location.state.toast)
      // clear location state is not straightforward; leaving it is harmless
    }
  },[location])

  const handleDelete = async (id) => {
    if(!window.confirm('Are you sure you want to delete this appointment?')) return
    try {
      const res = await fetch(`/api/appts/${id}`, { method: 'DELETE' })
      if(res.ok) {
        setAppointments(prev => prev.filter(t => t._id !== id))
        setToast('Appointment deleted')
      } else {
        const data = await res.json().catch(()=>({error:'Delete failed'}))
        alert(data.error || 'Failed to delete appointment')
      }
    } catch(err) {
      alert('Network error')
    }
  }

  if(loading) return <div>Loading...</div>
  if(!user) return <div>Please log in to view your dashboard.</div>

  const upcoming = appointments.filter(t => t.status === 'Upcoming')
  const inProgress = appointments.filter(t => t.status === 'In Progress')
  const completed = appointments.filter(t => t.status === 'Completed')

  return (
    <>
    <article>
      <h1>{user.firstName}'s Dashboard</h1>
      
      <section>
        <h2>My Appointments In Progress</h2>
        {inProgress.length > 0 ? (
          <table style={{width:'100%', borderCollapse:'collapse'}}>
            <thead>
              <tr style={{borderBottom:'1px solid #ddd'}}>
                <th style={{textAlign:'left', padding:8}}>Name</th>
                <th style={{textAlign:'left', padding:8}}>Date & Time</th>
                <th style={{textAlign:'left', padding:8}}>Status</th>
                <th style={{textAlign:'left', padding:8}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inProgress.map(trade => (
                <tr key={trade._id} style={{borderBottom:'1px solid #eee'}}>
                  <td style={{padding:8}}><Link to={`/appts/${trade._id}`}>{trade.name}</Link></td>
                  <td style={{padding:8}}>{trade.size}</td>
                  <td style={{padding:8}}>{trade.status}</td>
                  <td style={{padding:8}}>
                    <Link to={`/appts/${trade._id}/edit`}><button>Edit</button></Link>
                    {trade.status === 'Upcoming' && (
                      <>
                        <button style={{marginLeft:5}}>Start</button>
                        <button style={{marginLeft:5}} onClick={() => handleDelete(trade._id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>You have no in-progress appointments.</p>
        )}
      </section>

      <section>
        <h2>My Upcoming Appointments</h2>
        {upcoming.length > 0 ? (
          <table style={{width:'100%', borderCollapse:'collapse'}}>
            <thead>
              <tr style={{borderBottom:'1px solid #ddd'}}>
                <th style={{textAlign:'left', padding:8}}>Name</th>
                <th style={{textAlign:'left', padding:8}}>Date & Time</th>
                <th style={{textAlign:'left', padding:8}}>Status</th>
                <th style={{textAlign:'left', padding:8}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.map(trade => (
                <tr key={trade._id} style={{borderBottom:'1px solid #eee'}}>
                  <td style={{padding:8}}><Link to={`/appts/${trade._id}`}>{trade.name}</Link></td>
                  <td style={{padding:8}}>{trade.size}</td>
                  <td style={{padding:8}}>{trade.status}</td>
                  <td style={{padding:8}}>
                    <Link to={`/appts/${trade._id}/edit`}><button>Edit</button></Link>
                    {trade.status === 'Upcoming' && (
                      <>
                        <button style={{marginLeft:5}}>Start</button>
                        <button style={{marginLeft:5}} onClick={() => handleDelete(trade._id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>You have no upcoming appointments. <Link to="/appts/new">Create an Appointment</Link></p>
        )}
      </section>

      <section>
        <h2>My Completed Appointments</h2>
        {completed.length > 0 ? (
          <table style={{width:'100%', borderCollapse:'collapse'}}>
            <thead>
              <tr style={{borderBottom:'1px solid #ddd'}}>
                <th style={{textAlign:'left', padding:8}}>Name</th>
                <th style={{textAlign:'left', padding:8}}>Date & Time</th>
                <th style={{textAlign:'left', padding:8}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {completed.map(trade => (
                <tr key={trade._id} style={{borderBottom:'1px solid #eee'}}>
                  <td style={{padding:8}}><Link to={`/appts/${trade._id}`}>{trade.name}</Link></td>
                  <td style={{padding:8}}>{trade.size}</td>
                  <td style={{padding:8}}>
                    <Link to={`/appts/${trade._id}/edit`}><button>Edit</button></Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>You haven't completed any appointments yet.</p>
        )}
      </section>
    </article>
    {toast && <Toast message={toast} onClose={()=>setToast(null)} />}
    </>
  )
}
