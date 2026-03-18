import React, { useEffect, useState } from 'react'

export default function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch('https://jsonplaceholder.typicode.com/users')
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
      <h2>Users from JSONPlaceholder</h2>
      {loading && <p>Loading users from API...</p>}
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
