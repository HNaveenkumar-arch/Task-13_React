import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch")
        }
        return res.json()
      })
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  if (loading) return <p className="para">Loading...</p>
  if (error) return <p className="para">Error loading users</p>

  return (
    <div className='head1'>
      <h2 className='ul-head'>User List...</h2>
      <ul className='card1'>
        {users.map((user) => (
          <li className='card' key={user.id}>
            <Link to={`/user/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}