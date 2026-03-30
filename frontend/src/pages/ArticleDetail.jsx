import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import styles from './ArticleDetail.module.css'

const CATEGORY_COLORS = {
  Economics: '#2196f3',
  Technology: '#9c27b0',
  Politics: '#f44336',
  'Health & Science': '#4caf50',
  Sports: '#ff9800',
  Entertainment: '#e91e63',
  Education: '#00bcd4',
  Business: '#607d8b',
  World: '#795548',
}

export default function ArticleDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [interactionSent, setInteractionSent] = useState(false)
  const userId = localStorage.getItem('user_id')

  useEffect(() => {
    setLoading(true)
    setNotFound(false)
    setInteractionSent(false)

    fetch(`/api/articles/${id}`)
      .then((r) => {
        if (!r.ok) { setNotFound(true); setLoading(false); return null }
        return r.json()
      })
      .then((data) => {
        if (!data) return
        setArticle(data)
        setLoading(false)

        // Log interaction
        fetch('/api/interactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            user_id: userId,
            article_id: id,
            interacted_at: new Date().toISOString(),
          }),
        }).then(() => setInteractionSent(true))
      })
  }, [id, userId])

  if (loading) {
    return (
      <div className={styles.page}>
        <Navbar />
        <div className={styles.spinner}>Loading article…</div>
      </div>
    )
  }

  if (notFound || !article) {
    return (
      <div className={styles.page}>
        <Navbar />
        <div className={styles.container}>
          <p className={styles.notFound}>Article not found.</p>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>← Go back</button>
        </div>
      </div>
    )
  }

  const color = CATEGORY_COLORS[article.category] || '#666'
  const date = new Date(article.published_at).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div className={styles.page}>
      <Navbar />

      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          ← Back
        </button>

        <article className={styles.article}>
          <div className={styles.meta}>
            <span className={styles.category} style={{ background: color }}>
              {article.category}
            </span>
            <span className={styles.date}>{date}</span>
          </div>

          <h1 className={styles.title}>{article.title}</h1>

          <div className={styles.tags}>
            {article.tags.map((tag) => (
              <span key={tag} className={styles.tag}>#{tag}</span>
            ))}
          </div>

          <div className={styles.imageWrap}>
            <img
              src={article.image_url}
              alt={article.title}
              onError={(e) => { e.target.src = `https://picsum.photos/seed/${article.id}/1200/500` }}
            />
          </div>

          <div className={styles.content}>
            {article.content.split('\n').map((para, i) =>
              para.trim() ? <p key={i}>{para}</p> : null
            )}
          </div>

          {interactionSent && (
            <div className={styles.interactionBadge}>
              ✓ Reading logged — your For You page is being updated
            </div>
          )}
        </article>
      </div>
    </div>
  )
}
