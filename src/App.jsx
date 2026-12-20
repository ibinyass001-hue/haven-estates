import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Bath,
  BedDouble,
  MapPin,
  Menu,
  Search,
  Square,
  X,
} from 'lucide-react'
import gsap from 'gsap'
import './App.css'

const properties = [
  {
    id: 1,
    title: 'The Emerald Residence',
    location: 'Miller Road, Kano',
    price: '₦85,000,000',
    type: 'For Sale',
    beds: 5,
    baths: 4,
    area: '420 m²',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 2,
    title: 'The Ivory Apartments',
    location: 'Nassarawa GRA, Kano',
    price: '₦4,500,000 / year',
    type: 'For Rent',
    beds: 3,
    baths: 3,
    area: '240 m²',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 3,
    title: 'Royal Garden Villa',
    location: 'Bompai, Kano',
    price: '₦120,000,000',
    type: 'For Sale',
    beds: 6,
    baths: 5,
    area: '580 m²',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
  },
]

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Haven Estates home">
      <span className="brand-mark">H</span>
      <span className="brand-name">
        HAVEN
        <small>ESTATES</small>
      </span>
    </a>
  )
}

function PropertyFeatures({ property }) {
  return (
    <div className="property-features">
      <span><BedDouble size={16} /> {property.beds} Beds</span>
      <span><Bath size={16} /> {property.baths} Baths</span>
      <span><Square size={15} /> {property.area}</span>
    </div>
  )
}

function App() {
  const heroRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [location, setLocation] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const context = gsap.context(() => {
      gsap.from('.hero-content > *', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, heroRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    if (!selected) {
      return
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setSelected(null)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [selected])

  const filteredProperties = properties.filter((property) => {
    const matchesType = filter === 'All' || property.type === filter
    const matchesLocation = property.location
      .toLowerCase()
      .includes(location.toLowerCase().trim())

    return matchesType && matchesLocation
  })

  function searchProperties(event) {
    event.preventDefault()
    document.getElementById('properties')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <>
      <section className="hero" id="home" ref={heroRef}>
        <header className="header">
          <div className="container nav">
            <Brand />

            <button
              className="menu-toggle"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

            <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
              <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
              <a href="#properties" onClick={() => setMenuOpen(false)}>Properties</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
              <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
                Contact us <ArrowRight size={16} />
              </a>
            </nav>
          </div>
        </header>

        <div className="container hero-content">
          <span className="eyebrow light">PREMIUM REAL ESTATE</span>
          <h1>Find a place<br />to call <em>home.</em></h1>
          <p>
            Exceptional homes, carefully selected for the way you want to live.
          </p>
          <a className="primary-button" href="#properties">
            Explore properties <ArrowRight size={19} />
          </a>
        </div>

        <a className="hero-scroll" href="#properties" aria-label="Scroll to properties">
          <ArrowDown size={20} />
        </a>
      </section>

      <main>
        <section className="container search-section">
          <form className="search-bar" onSubmit={searchProperties}>
            <label>
              <span>Property type</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option value="All">All properties</option>
                <option value="For Sale">For sale</option>
                <option value="For Rent">For rent</option>
              </select>
            </label>

            <label>
              <span>Location</span>
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Search location"
              />
            </label>

            <button className="search-button" type="submit">
              <Search size={19} /> Search
            </button>
          </form>
        </section>

        <section className="container section" id="properties">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CURATED COLLECTION</span>
              <h2>Featured properties</h2>
            </div>

            <div className="filter-tabs">
              {['All', 'For Sale', 'For Rent'].map((type) => (
                <button
                  key={type}
                  className={filter === type ? 'active' : ''}
                  onClick={() => setFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="property-grid">
            {filteredProperties.map((property) => (
              <article className="property-card" key={property.id}>
                <div className="property-image">
                  <img src={property.image} alt={property.title} loading="lazy" />
                  <span className="property-badge">{property.type}</span>
                </div>

                <div className="property-body">
                  <p className="property-location">
                    <MapPin size={15} /> {property.location}
                  </p>
                  <h3>{property.title}</h3>
                  <p className="property-price">{property.price}</p>
                  <PropertyFeatures property={property} />
                  <button className="details-button" onClick={() => setSelected(property)}>
                    View property <ArrowRight size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <p className="empty-state">No properties found. Try another location or filter.</p>
          )}
        </section>

        <section className="about-section" id="about">
          <div className="container">
            <span className="eyebrow">ABOUT HAVEN</span>
            <h2>Real estate, thoughtfully curated.</h2>
            <p>
              From family homes to exceptional investment properties,
              we connect you with spaces that match your lifestyle.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="container footer-content">
          <Brand />
          <p>Haven Estates — Premium Real Estate & Property Advisory.</p>
          <a href="#properties">Explore properties <ArrowRight size={16} /></a>
        </div>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="property-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close property"
            >
              <X size={20} />
            </button>
            <img src={selected.image} alt={selected.title} />
            <div className="modal-body">
              <span className="eyebrow">{selected.type}</span>
              <h2>{selected.title}</h2>
              <p className="property-location">
                <MapPin size={16} /> {selected.location}
              </p>
              <p className="property-price">{selected.price}</p>
              <PropertyFeatures property={selected} />
              <p className="demo-note">Sample listing for demonstration purposes.</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
