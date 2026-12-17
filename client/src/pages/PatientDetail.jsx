import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function PatientDetail() {
  const { id } = useParams()
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/patients/${id}`).then(r => r.ok ? r.json() : null).then(p => {
      setPatient(p)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  if(loading) return <div>Loading...</div>
  if(!patient) return <div>Patient not found</div>

  return (
    <article>
      <h1>{patient.first_name} {patient.last_name}</h1>
      <table>
        <tbody>
          <tr>
            <td><strong>ID:</strong></td>
            <td>{patient.num_id}</td>
          </tr>
          <tr>
            <td><strong>Sex:</strong></td>
            <td>{patient.sex}</td>
          </tr>
          <tr>
            <td><strong>Age:</strong></td>
            <td>{patient.age}</td>
          </tr>
          <tr>
            <td><strong>Address:</strong></td>
            <td>{patient.address}</td>
          </tr>
          <tr>
            <td><strong>Phone:</strong></td>
            <td>{patient.phone}</td>
          </tr>
          <tr>
            <td><strong>Email:</strong></td>
            <td>{patient.email}</td>
          </tr>
          {patient.insurance && (
            <>
              <tr>
                <td><strong>Insurance:</strong></td>
                <td>{patient.insurance}</td>
              </tr>
              <tr>
                <td><strong>Insurance ID:</strong></td>
                <td>{patient.insurance_id}</td>
              </tr>
            </>
          )}
        </tbody>
      </table>
    </article>
  )
}
