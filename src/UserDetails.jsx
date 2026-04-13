import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function UserDetails() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch")
        }
        return res.json()
      })
      .then(data => {
        setUser(data)
      })
      .catch(() => {
        setError(true)
      })
  }, [id])

  if (error) return <p className='para'>Error loading user</p>
  if (!user) return <p className='para'>Loading...</p>

  return (
    <div className='container'>
      <div className='ud-head'>
        <h2 className='head4'>{user.name}</h2>
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <p>Website: {user.website}</p>
        <p>City: {user.address?.city}</p>
        <p>Street: {user.address?.street}</p>
        <p>Company Name: {user.company?.name}</p>
      </div>
    </div>
  )
}