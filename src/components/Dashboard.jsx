import React from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <section className="dashboard">
      <h2>Dashboard</h2>
      <p>Choose a data source to view:</p>
      <div className="links">
        <Link className="card" to="/local-users">Local Users</Link>
        <Link className="card" to="/users-api">Users API</Link>
        <Link className="card" to="/fake-posts">Fake API Posts</Link>
      </div>
    </section>
  )
}
