import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function FakePostList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')
  const [userIds, setUserIds] = useState([])

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await axios.get('https://dummyjson.com/posts')
      const items = res.data?.posts || []
      setPosts(items)
      const ids = Array.from(new Set(items.map((p) => p.userId))).sort((a, b) => a - b)
      setUserIds(ids)
      setError(null)
    } catch (err) {
      setError(err.message || 'Failed to fetch')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filtered = filter === 'all' ? posts : posts.filter((p) => String(p.userId) === String(filter))

  return (
    <section>
      <h2>Fake Posts (dummyjson.com)</h2>
      <div className="controls">
        <label>
          Filter by userId:{' '}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            {userIds.map((id) => (
              <option key={id} value={id}>{id}</option>
            ))}
          </select>
        </label>
        <button onClick={fetchData}>Refresh</button>
      </div>

      {loading && <p>Loading posts...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <ul className="post-list">
          {filtered.map((p) => (
            <li key={p.id} className="post-card">
              <h3>{p.title}</h3>
              <p className="meta">userId: {p.userId} • reactions: {p.reactions}</p>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
