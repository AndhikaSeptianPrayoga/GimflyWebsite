import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CLIENT_LOGOS, NEWS_ITEMS, PORTFOLIO_ITEMS } from '../data'
import { PortfolioGrid } from '../components/PortfolioGrid'

type TeamMember = {
  name: string
  role: string
  description: string
  image?: string
  initials?: string
}

type TeamDivision = {
  title: string
  shortTitle: string
  subtitle: string
  members: TeamMember[]
}

const TEAM_DIVISIONS: TeamDivision[] = [
  {
    title: 'Management Division',
    shortTitle: 'Management',
    subtitle: 'Leadership, production, and operations.',
    members: [
      {
        name: 'Hansdynand Poudyra Agatha',
        role: 'Founder & Game Producer',
        description:
          "Oversees production direction, keeps the team aligned, and drives projects from concept to release.",
        image: '/images/team/Hans.png',
      },
      {
        name: 'Amanda Jayanti Mulyana',
        role: 'Chief of Administration',
        description: 'Manages administration and internal coordination to keep the studio running smoothly.',
        image: '/images/team/Amanda.png',
      },
    ],
  },
  {
    title: 'Game Director Division',
    shortTitle: 'Director',
    subtitle: 'Design direction, engineering, and narrative.',
    members: [
      {
        name: 'Andhika Septian Prayoga',
        role: 'Game Engineer',
        description: 'Builds core gameplay systems and ensures technical stability across prototypes and production.',
        image: '/images/team/Andhika.png',
      },
      {
        name: 'Raditya Ananta Wisuda Putra',
        role: 'Game Engineer ',
        description:
          'Shapes gameplay feel and pacing, while supporting engineering implementation for key features.',
        image: '/images/team/Radit.png',
      },
      {
        name: 'Zahrah Nisrina Mumtaz',
        role: 'Writer',
        description: "Develops narrative beats and supporting writing for the studio's projects and materials.",
        image: '/images/team/Zahra.png',
      },
    ],
  },
  {
    title: 'Mobile Division',
    shortTitle: 'Mobile',
    subtitle: 'Mobile build, performance, and delivery.',
    members: [
      {
        name: 'Farhan Hanif',
        role: 'Mobile Division',
        description: 'Builds and optimizes mobile experiences, bridging gameplay and device performance.',
        image: '/images/team/Hanif.png',
      },
    ],
  },
  {
    title: 'Art Division',
    shortTitle: 'Art',
    subtitle: 'Illustration and 3D environment production.',
    members: [
      {
        name: 'Marciana Aurora Paskaline',
        role: 'Illustrator',
        description: "Creates illustration assets to strengthen the studio's visual identity and storytelling.",
        image: '/images/team/Aurora.png',
      },
      {
        name: 'Raden Kencana Tunggal Perkasa',
        role: '3D Environment',
        description: 'Builds 3D environments and scene dressing to support game worlds and prototype showcases.',
        image: '/images/team/Kensa.png',
      },
    ],
  },
]

export function Home() {
  const [clientOffset, setClientOffset] = useState(0)
  const [activeTeamDivision, setActiveTeamDivision] = useState(0)

  useEffect(() => {
    if (CLIENT_LOGOS.length <= 3) {
      return
    }

    const id = window.setInterval(() => {
      setClientOffset((previous) => (previous + 1) % CLIENT_LOGOS.length)
    }, 3500)

    return () => {
      window.clearInterval(id)
    }
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveTeamDivision((previous) => (previous + 1) % TEAM_DIVISIONS.length)
    }, 5500)

    return () => {
      window.clearInterval(id)
    }
  }, [])

  const visibleClients =
    CLIENT_LOGOS.length <= 3
      ? CLIENT_LOGOS
      : [0, 1, 2].map((index) => CLIENT_LOGOS[(clientOffset + index) % CLIENT_LOGOS.length])

  return (
    <main>
      <section className="hero" id="top">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">Single-player experiences</p>
            <h1>GIMFLY STUDIO</h1>
            <p className="hero-lead">
              GIMFLY STUDIO is a newly formed indie game studio established in
              2026 out of a course, with the ambition to energize the
              Indonesian game market through strong, meaningful single-player
              experiences.
            </p>
            <div className="hero-actions">
              <button className="primary-action">Discover our vision</button>
              <Link to="/portfolio/the-tainted-shadow" className="ghost-action">Our first project</Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-art-placeholder">
              <img
                src="/images/Hero.png"
                alt="The Tainted Shadow key art"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="who-we-are">
        <div className="container section-split">
          <div className="section-block">
            <h2>Who we are</h2>
            <p>
              We are a group of young developers who met through a course and
              decided to found GIMFLY STUDIO in 2026. We believe the Indonesian
              game market has a huge potential that has yet to be fully tapped.
            </p>
            <p>
              Our focus is to build games with high production quality, strong
              attention to detail, and deep respect for history. We want to
              deliver experiences that are exciting to play while staying
              historically grounded, so players can enjoy the story and learn
              something meaningful at the same time.
            </p>
          </div>
          <div className="section-block">
            <div className="section-card">
              <h3>Our philosophy</h3>
              <p>
                Every project we work on starts from research, empathy for
                players, and responsibility toward the historical material we
                bring into our games. We balance creative freedom with factual
                accuracy so the worlds and characters we build feel authentic
                yet remain enjoyable to explore.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="game">
        <div className="container section-split">
          <div className="section-block">
            <p className="section-kicker">Flagship project</p>
            <h2>The Tainted Shadow</h2>
            <p>
              The Tainted Shadow is our debut flagship title: a narrative
              single-player game inspired by Indonesian history, built with an
              ambition for AAA-quality execution from an independent studio.
            </p>
            <ul className="feature-list">
              <li>
                Grounded in historical research so settings, characters, and
                events feel convincing and respectful.
              </li>
              <li>
                Focused on a strong, emotional single-player experience that
                remains accessible to a wide range of players.
              </li>
              <li>
                Created by a small independent team aiming to bring stories
                from Indonesia onto the global stage.
              </li>
            </ul>
          </div>
          <div className="section-block">
            <div className="media-placeholder media-embed">
              <div className="media-embed-inner">
                <iframe
                  src="https://www.youtube.com/embed/Hs8cjZYtQYc"
                  title="The Tainted Shadow – Combat Prototype by GIMFLY"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="portfolio">
        <div className="container">
          <div className="section-header">
             <p className="section-kicker">Our Work</p>
             <h2>Portfolio Highlight</h2>
             <p className="section-intro">
               A glimpse into our creative output.
             </p>
          </div>
          <PortfolioGrid items={PORTFOLIO_ITEMS.slice(0, 3)} />
          <div className="center-action">
            <Link to="/portfolio" className="primary-action">View All Portfolio</Link>
          </div>
        </div>
      </section>

      <section className="section" id="project-eunoia">
        <div className="container">
          <div className="coming-soon-card">
            <p className="coming-soon-title">Coming soon</p>
            <h2>Project Eunoia</h2>
            <p className="coming-soon-subtitle">
              An unannounced action RPG rooted in the era of Majapahit.
            </p>
            <p className="coming-soon-text">
              Details remain under wraps for now, but expect a combat-focused
              experience shaped by careful historical research and a deep
              respect for Nusantara&apos;s legacy.
            </p>
            <span className="coming-soon-pill">Stay tuned</span>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="latest-news">
        <div className="container">
          <div className="latest-news-header">
            <div>
              <p className="section-kicker">Latest news</p>
              <h2>Studio updates</h2>
            </div>
            <Link to="/news" className="latest-news-link">
              All news <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="latest-news-grid">
            {NEWS_ITEMS.slice(0, 2).map((item) => (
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

      <section className="section section-alt" id="clients">
        <div className="container">
          <p className="section-kicker">Our clients</p>
          <h2>Studios and partners</h2>
          <p className="section-intro">
            A selection of teams and partners that trust GIMFLY STUDIO for
            game development, prototyping, and creative collaboration.
          </p>
          <div className="client-grid">
            {visibleClients.map((client, index) => (
              <div className="client-logo" key={`${client.alt}-${index}`}>
                <img src={client.src} alt={client.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section newsletter">
        <div className="container newsletter-inner">
          <div>
            <p className="section-kicker">Stay in touch</p>
            <h2>Newsletter</h2>
            <p>
              Follow our journey as a new game studio from Central Jakarta.
              Get updates on development, demo releases, and behind-the-scenes
              stories.
            </p>
          </div>
          <form
            className="newsletter-form"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              type="email"
              placeholder="you@example.com"
              className="newsletter-input"
            />
            <button type="submit" className="primary-action">
              Join the newsletter
            </button>
          </form>
        </div>
      </section>

      <section className="section" id="team">
        <div className="container">
          <p className="section-kicker">The team</p>
          <h2>Meet the studio</h2>
          <p className="section-intro">
            GIMFLY STUDIO is built by a small team coming from the same
            course background. We combine creative vision, technical skills,
            and a love for history to craft distinctive gameplay experiences.
          </p>
          <div className="team-slider">
            <div className="team-slider-header">
              <div className="team-slider-controls" aria-label="Team divisions">
                {TEAM_DIVISIONS.map((division, index) => (
                  <button
                    key={division.title}
                    type="button"
                    className={index === activeTeamDivision ? 'team-slider-dot is-active' : 'team-slider-dot'}
                    onClick={() => setActiveTeamDivision(index)}
                    aria-label={`Show ${division.title}`}
                  >
                    {division.shortTitle}
                  </button>
                ))}
              </div>
              <div className="team-slider-progress" aria-hidden="true">
                {TEAM_DIVISIONS.map((division, index) => (
                  <span
                    key={division.title}
                    className={index === activeTeamDivision ? 'team-slider-bar is-active' : 'team-slider-bar'}
                  />
                ))}
              </div>
            </div>

            <div className="team-slider-window">
              <div
                className="team-slider-track"
                style={{ transform: `translateX(-${activeTeamDivision * 100}%)` }}
              >
                {TEAM_DIVISIONS.map((division) => (
                  <div className="team-slide" key={division.title}>
                    <div className="team-slide-header">
                      <p className="team-slide-kicker">{division.shortTitle}</p>
                      <p className="team-slide-note">{division.subtitle}</p>
                    </div>
                    <div className="team-grid team-grid-slider">
                      {division.members.map((member) => (
                        <article className="team-card team-card-fixed" key={`${division.title}-${member.name}`}>
                          <div className="team-avatar team-avatar-portrait">
                            {member.image ? (
                              <img src={member.image} alt={member.name} />
                            ) : (
                              <span>{member.initials}</span>
                            )}
                          </div>
                          <h3>{member.name}</h3>
                          <p className="team-role">{member.role}</p>
                          <p className="team-bio">{member.description}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="contact">
        <div className="container contact-inner">
          <div>
            <p className="section-kicker">Contact</p>
            <h2>Get in touch</h2>
            <p>
              We welcome collaboration, feedback, and any opportunities that
              can help us grow as a studio. Feel free to reach out if you are
              interested in working together or simply want to say hello.
            </p>
          </div>
          <div className="contact-details">
            <div className="contact-block">
              <h3>Email</h3>
              <p>gimflystudio@gmail.com</p>
            </div>
            <div className="contact-block">
              <h3>Address</h3>
              <p>
                GIMFLY STUDIO
                <br />
                Jakarta Selatan 
                <br />
                bandung
                <br />
                Indonesia
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
