import React, { useEffect } from 'react'

export default function Toast({ message, onClose, type = 'success', duration = 3000 }){
  useEffect(()=>{
    if(!message) return
    const id = setTimeout(()=>{
      onClose && onClose()
    }, duration)
    return ()=> clearTimeout(id)
  },[message, duration, onClose])

  if(!message) return null

  const bg = type === 'success' ? '#16a34a' : '#991b1b'

  return (
    <div style={{position:'fixed', right:20, bottom:20, zIndex:9999}}>
      <div style={{background:bg, color:'white', padding:'10px 16px', borderRadius:6, boxShadow:'0 4px 14px rgba(0,0,0,0.12)'}}>
        {message}
      </div>
    </div>
  )
}
