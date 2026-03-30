import { Link, useLocation, useNavigate } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const userId = localStorage.getItem('user_id')

  function handleLogout() {
    localStorage.removeItem('user_id')
    navigate('/login')
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoAccent}>RAI</span> News
        </Link>

        <div className={styles.tabs}>
          <Link
            to="/"
            className={`${styles.tab} ${location.pathname === '/' ? styles.active : ''}`}
          >
            Home
          </Link>
          <Link
            to="/for-you"
            className={`${styles.tab} ${location.pathname === '/for-you' ? styles.active : ''}`}
          >
            For You
          </Link>
        </div>

        <div className={styles.right}>
          <span className={styles.userId}>@{userId}</span>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}
