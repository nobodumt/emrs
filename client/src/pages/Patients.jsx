import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'

export default function Patients(){
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    fetch('/api/patients').then(r=>r.json()).then(data => {setPatients(data); setLoading(false)}).catch(()=>{setPatients([]); setLoading(false)})
  },[])

  if(loading) return <div>Loading...</div>

  return (
    <article>
      <h2>All Patients</h2>
      {patients.length > 0 ? (
        <ul>
          {patients.map(patient=> (
            <li key={patient._id}>
              <Link to={`/patients/${patient._id}`}>
                {patient.first_name} {patient.last_name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>No patients</p>
      )}
    </article>
  )
}
