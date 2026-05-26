import { Link, useParams } from 'react-router-dom'
import { NEWS_ITEMS } from '../data'

export function NewsDetail() {
  const { id } = useParams()
  const item = NEWS_ITEMS.find((news) => news.id === id)
  const publishedDate = item?.date ? new Date(item.date) : null
  const publishedLabel =
    publishedDate && !Number.isNaN(publishedDate.getTime())
      ? publishedDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      : item?.date ?? ''

  if (!item) {
    return (
      <main className="section">
        <div className="container" style={{ textAlign: 'center', paddingBlock: '4rem' }}>
          <h2>News Not Found</h2>
          <p>The update you are looking for does not exist.</p>
          <Link to="/news" className="primary-action" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
            Back to News
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="news-detail">
      <header className="news-hero" style={{ ['--news-hero-bg' as never]: `url(${item.image})` }}>
        <div className="container news-hero-inner">
          <Link to="/news" className="back-link">
            &larr; Back to News
          </Link>

          <div className="news-meta">
            <span className="latest-news-label">{item.label}</span>
            {publishedLabel ? <span className="news-date">{publishedLabel}</span> : null}
          </div>

          <h1 className="news-title">{item.title}</h1>
          <p className="news-lead">{item.excerpt}</p>
        </div>

        <div className="container">
          <div className="news-hero-image">
            <img src={item.image} alt={item.title} loading="lazy" />
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container news-layout">
          <article className="news-article">
            {item.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {item.gallery?.length ? (
              <>
                <h3 className="news-gallery-title">Activity gallery</h3>
                <div className="news-gallery">
                  {item.gallery.map((src) => (
                    <a key={src} href={src} target="_blank" rel="noreferrer" className="news-gallery-item">
                      <img src={src} alt={item.title} loading="lazy" />
                    </a>
                  ))}
                </div>
              </>
            ) : null}
          </article>

          <aside className="news-aside">
            <div className="news-aside-card">
              <h3>Highlights</h3>
              <ul className="feature-list">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="news-aside-card">
              <h3>More news</h3>
              <div className="news-more-list">
                {NEWS_ITEMS.filter((news) => news.id !== item.id)
                  .slice(0, 3)
                  .map((news) => (
                    <Link key={news.id} to={`/news/${news.id}`} className="news-more-item">
                      <span className="news-more-title">{news.title}</span>
                      <span className="news-more-cta">
                        Read <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
