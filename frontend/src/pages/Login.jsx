import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Login.module.css'

export default function Login() {
  const [userId, setUserId] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = userId.trim()
    if (!trimmed) {
      setError('Please enter a username or user ID.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: trimmed }),
      })
      if (!res.ok) throw new Error('Login failed')
      const data = await res.json()
      localStorage.setItem('user_id', data.user_id)
      navigate('/')
    } catch {
      setError('Something went wrong. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <span className={styles.brandAccent}>RAI</span> News
        </div>
        <h1 className={styles.heading}>Welcome back</h1>
        <p className={styles.sub}>Enter any username to get started</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="userId">Username / User ID</label>
            <input
              id="userId"
              type="text"
              placeholder="e.g. alice, user42, john_doe"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              autoFocus
              autoComplete="off"
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className={styles.hint}>
          No account needed — any ID works. Your reading history will personalise
          the <strong>For You</strong> tab.
        </p>
      </div>
    </div>
  )
}
