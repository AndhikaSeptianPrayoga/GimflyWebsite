import { Link } from 'react-router-dom'
import { NEWS_ITEMS } from '../data'

export function News() {
  return (
    <main>
      <section className="section section-alt" style={{ paddingTop: '8rem' }}>
        <div className="container">
          <p className="section-kicker">Updates</p>
          <h1>All News</h1>
          <p className="hero-lead" style={{ maxWidth: '760px' }}>
            The latest announcements, activities, and collaboration updates from
            GIMFLY STUDIO.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="news-grid">
            {NEWS_ITEMS.map((item) => (
              <Link key={item.id} to={`/news/${item.id}`} className="news-card">
                <span className="latest-news-label">{item.label}</span>
                <span className="latest-news-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </span>
                <span className="latest-news-title">{item.title}</span>
                <span className="latest-news-summary">{item.excerpt}</span>
                <span className="news-card-cta">
                  Read more <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

