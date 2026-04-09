import type { PortfolioItem } from '../data'
import { Link } from 'react-router-dom'

type PortfolioGridProps = {
  items: PortfolioItem[]
}

export function PortfolioGrid({ items }: PortfolioGridProps) {
  return (
    <div className="portfolio-grid">
      {items.map((item, index) => (
        <Link to={`/portfolio/${item.id}`} className="portfolio-card" key={index}>
          <div className="portfolio-image">
            {/* Placeholder for portfolio image */}
            <div className="portfolio-placeholder-art">
              {/* If we had real images, we would put img tag here. 
                  For now we rely on the CSS background/placeholder logic 
                  or we can try to use the image prop if it exists */}
              {item.image && (
                 <img 
                   src={item.image} 
                   alt={item.title}
                   style={{width: '100%', height: '100%', objectFit: 'cover', display: 'none'}} // Hidden for now as per original design relying on CSS placeholder, or enable if images exist
                   onError={(e) => e.currentTarget.style.display = 'none'}
                   onLoad={(e) => e.currentTarget.style.display = 'block'}
                 />
              )}
            </div>
          </div>
          <div className="portfolio-content">
            <span className="portfolio-category">{item.category}</span>
            <h3>{item.title}</h3>
          </div>
        </Link>
      ))}
    </div>
  )
}
