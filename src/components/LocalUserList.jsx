import React, { useEffect, useState } from 'react'

export default function LocalUserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch('/users.json')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
      })
      .then((data) => {
        setUsers(data)
        setError(null)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section>
      <h2>Local Users (public/users.json)</h2>
      {loading && <p>Loading local users...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && (
        <ul className="user-list">
          {users.map((u) => (
            <li key={u.id} className="user-card">
              <strong>{u.name}</strong>
              <div>{u.email}</div>
              <div>{u.phone}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
