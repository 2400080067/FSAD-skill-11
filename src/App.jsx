import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import LocalUserList from './components/LocalUserList'
import UserList from './components/UserList'
import FakePostList from './components/FakePostList'

export default function App() {
  return (
    <div className="app-container">
      <header>
        <h1>News Portal - API Integration (Skill 11)</h1>
        <nav className="top-nav">
          <Link to="/">Home</Link>
          <Link to="/local-users">Local Users</Link>
          <Link to="/users-api">Users API</Link>
          <Link to="/fake-posts">Fake API Posts</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/local-users" element={<LocalUserList />} />
          <Route path="/users-api" element={<UserList />} />
          <Route path="/fake-posts" element={<FakePostList />} />
        </Routes>
      </main>

      <footer>
        <small>Skill 11 - React API Integration</small>
      </footer>
    </div>
  )
}
