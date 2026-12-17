import React, {useEffect, useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Appts(){
  const [appts, setAppts] = useState([])
  const [loading, setLoading] = useState(true)
  const [forbidden, setForbidden] = useState(false)
  const navigate = useNavigate()

  useEffect(()=>{
    fetch('/api/appts').then(r=>{
      if(!r.ok){
        if(r.status === 403){
          setForbidden(true)
          setLoading(false)
          return null
        }
        throw new Error('Failed to fetch')
      }
      return r.json()
    }).then(data => { if(data){ setAppts(data) } setLoading(false) }).catch(()=>{setAppts([]); setLoading(false)})
  },[])

  if(loading) return <div>Loading...</div>
  if(forbidden) return <div>You are not authorized to view this page.</div>

  const inProgress = appts.filter(a => a.status === 'In Progress')
  const upcoming = appts.filter(a => a.status === 'Upcoming')
  const past = appts.filter(a => a.status === 'Completed')

  return (
    <article>
      <h1>All Appointments</h1>
      
      <section>
        <h2>Appointments In Progress</h2>
        {inProgress.length > 0 ? (
          <table style={{width:'100%', borderCollapse:'collapse'}}>
            <thead>
              <tr style={{borderBottom:'1px solid #ddd'}}>
                <th style={{textAlign:'left', padding:8}}>Name</th>
                <th style={{textAlign:'left', padding:8}}>Date & Time</th>
                <th style={{textAlign:'left', padding:8}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inProgress.map(trade => (
                <tr key={trade._id} style={{borderBottom:'1px solid #eee'}}>
                  <td style={{padding:8}}><Link to={`/appts/${trade._id}`}>{trade.name}</Link></td>
                  <td style={{padding:8}}>{trade.size}</td>
                  <td style={{padding:8}}><Link to={`/appts/${trade._id}/edit`}><button>Edit</button></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No appointments in progress currently</p>
        )}
      </section>

      <section>
        <h2>Upcoming Appointments</h2>
        {upcoming.length > 0 ? (
          <table style={{width:'100%', borderCollapse:'collapse'}}>
            <thead>
              <tr style={{borderBottom:'1px solid #ddd'}}>
                <th style={{textAlign:'left', padding:8}}>Name</th>
                <th style={{textAlign:'left', padding:8}}>Date & Time</th>
                <th style={{textAlign:'left', padding:8}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.map(trade => (
                <tr key={trade._id} style={{borderBottom:'1px solid #eee'}}>
                  <td style={{padding:8}}><Link to={`/appts/${trade._id}`}>{trade.name}</Link></td>
                  <td style={{padding:8}}>{trade.size}</td>
                  <td style={{padding:8}}>
                    <Link to={`/appts/${trade._id}/edit`}><button>Edit</button></Link>
                    <button style={{marginLeft:5}}>Start</button>
                    <button style={{marginLeft:5}}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No upcoming appointments</p>
        )}
      </section>

      <section>
        <h2>Past Appointments</h2>
        {past.length > 0 ? (
          <table style={{width:'100%', borderCollapse:'collapse'}}>
            <thead>
              <tr style={{borderBottom:'1px solid #ddd'}}>
                <th style={{textAlign:'left', padding:8}}>Name</th>
                <th style={{textAlign:'left', padding:8}}>Date & Time</th>
                <th style={{textAlign:'left', padding:8}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {past.map(trade => (
                <tr key={trade._id} style={{borderBottom:'1px solid #eee'}}>
                  <td style={{padding:8}}><Link to={`/appts/${trade._id}`}>{trade.name}</Link></td>
                  <td style={{padding:8}}>{trade.size}</td>
                  <td style={{padding:8}}><Link to={`/appts/${trade._id}/edit`}><button>Edit</button></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No past appointments</p>
        )}
      </section>
    </article>
  )
}
