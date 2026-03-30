import { useNavigate } from 'react-router-dom'
import styles from './NewsCard.module.css'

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

export default function NewsCard({ article }) {
  const navigate = useNavigate()
  const color = CATEGORY_COLORS[article.category] || '#666'

  const excerpt = article.content.length > 120
    ? article.content.slice(0, 120) + '…'
    : article.content

  const date = new Date(article.published_at).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })

  return (
    <article
      className={styles.card}
      onClick={() => navigate(`/article/${article.id}`)}
    >
      <div className={styles.imageWrap}>
        <img
          src={article.image_url}
          alt={article.title}
          loading="lazy"
          onError={(e) => { e.target.src = `https://picsum.photos/seed/${article.id}/800/400` }}
        />
        <span className={styles.category} style={{ background: color }}>
          {article.category}
        </span>
      </div>

      <div className={styles.body}>
        <h2 className={styles.title}>{article.title}</h2>
        <p className={styles.excerpt}>{excerpt}</p>

        <div className={styles.footer}>
          <div className={styles.tags}>
            {article.tags.slice(0, 3).map((tag) => (
              <span key={tag} className={styles.tag}>#{tag}</span>
            ))}
          </div>
          <span className={styles.date}>{date}</span>
        </div>
      </div>
    </article>
  )
}
