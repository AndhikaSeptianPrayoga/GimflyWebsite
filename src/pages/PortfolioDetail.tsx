import { useParams, Link } from 'react-router-dom'
import { PORTFOLIO_ITEMS } from '../data'

export function PortfolioDetail() {
  const { id } = useParams()
  const item = PORTFOLIO_ITEMS.find((p) => p.id === id)

  if (!item) {
    return (
      <main className="section">
        <div className="container" style={{ textAlign: 'center', paddingBlock: '4rem' }}>
          <h2>Project Not Found</h2>
          <p>The project you are looking for does not exist.</p>
          <Link to="/portfolio" className="primary-action" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
            Back to Portfolio
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main>
      <section className="section section-alt" style={{ paddingTop: '8rem' }}>
        <div className="container">
          <Link to="/portfolio" className="back-link">
            &larr; Back to Portfolio
          </Link>
          <p className="section-kicker">{item.category}</p>
          <h1>{item.title}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container section-split">
          <div className="detail-content">
              {item.video && (
                <div className="media-embed-inner" style={{ marginBottom: '2rem' }}>
                  <iframe
                    src={item.video}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
              
              <div className="detail-description">
                <h3>About the Project</h3>
                <p>
                  {item.description}
                </p>
              </div>

              {item.gallery && item.gallery.length > 0 && (
                <div className="gallery-grid">
                  <h3>Gallery</h3>
                  <div className="gallery-items">
                    {item.gallery.map((img, idx) => (
                      <div key={idx} className="gallery-item">
                        <img 
                          src={img} 
                          alt={`${item.title} gallery ${idx + 1}`}
                          onError={(e) => e.currentTarget.style.display = 'none'} 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="detail-sidebar">
              <div className="section-card">
                <h3>Project Details</h3>
                <ul className="feature-list">
                  <li><strong>Category:</strong> {item.category}</li>
                  <li><strong>Client:</strong> Internal / Personal</li>
                  <li><strong>Year:</strong> 2026</li>
                </ul>
              </div>
            </div>
          </div>
      </section>
    </main>
  )
}
