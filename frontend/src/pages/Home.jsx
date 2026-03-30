import { useState, useEffect, useCallback } from 'react'
import Navbar from '../components/Navbar'
import NewsCard from '../components/NewsCard'
import styles from './Feed.module.css'

export default function Home() {
  const [articles, setArticles] = useState([])
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [offset, setOffset] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const LIMIT = 20

  useEffect(() => {
    fetch('/api/articles/categories')
      .then((r) => r.json())
      .then(setCategories)
  }, [])

  const fetchArticles = useCallback(async (cat, off, replace) => {
    if (replace) setLoading(true)
    else setLoadingMore(true)

    const params = new URLSearchParams({ limit: LIMIT, offset: off })
    if (cat) params.set('category', cat)

    const res = await fetch(`/api/articles?${params}`)
    const data = await res.json()

    if (replace) {
      setArticles(data)
    } else {
      setArticles((prev) => [...prev, ...data])
    }
    setHasMore(data.length === LIMIT)
    setLoading(false)
    setLoadingMore(false)
  }, [])

  useEffect(() => {
    setOffset(0)
    fetchArticles(activeCategory, 0, true)
  }, [activeCategory, fetchArticles])

  function loadMore() {
    const newOffset = offset + LIMIT
    setOffset(newOffset)
    fetchArticles(activeCategory, newOffset, false)
  }

  return (
    <div className={styles.page}>
      <Navbar />

      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Top Stories</h1>
          <p className={styles.pageDesc}>Latest news from around the world</p>
        </div>

        <div className={styles.filters}>
          <button
            className={`${styles.filterBtn} ${activeCategory === '' ? styles.filterActive : ''}`}
            onClick={() => setActiveCategory('')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className={styles.spinner}>Loading stories…</div>
        ) : articles.length === 0 ? (
          <div className={styles.empty}>No articles found.</div>
        ) : (
          <>
            <div className={styles.grid}>
              {articles.map((a) => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
            {hasMore && (
              <div className={styles.loadMoreWrap}>
                <button
                  className={styles.loadMoreBtn}
                  onClick={loadMore}
                  disabled={loadingMore}
                >
                  {loadingMore ? 'Loading…' : 'Load more'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
