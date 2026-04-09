import { PORTFOLIO_ITEMS } from '../data'
import { PortfolioGrid } from '../components/PortfolioGrid'

export function Portfolio() {
  return (
    <main>
       <section className="section section-alt" style={{paddingTop: '8rem'}}>
          <div className="container">
            <p className="section-kicker">Showcase</p>
            <h1>Our Portfolio</h1>
            <p className="hero-lead" style={{maxWidth: '600px'}}>
              Explore our complete collection of works, ranging from environment design to full game prototypes.
            </p>
          </div>
       </section>
       
       <section className="section">
          <div className="container">
             <PortfolioGrid items={PORTFOLIO_ITEMS} />
          </div>
       </section>
    </main>
  )
}
