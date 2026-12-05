import { useEffect, useState, type FormEvent, type ChangeEvent, type MouseEvent } from 'react'
import isharaLogo from './assets/ishara-logo.png'
import timelessBeginnings from './assets/timeless-beginnings.jpg'
import beautyInEveryDetail from './assets/beauty-in-every-detail.jpg'
import momentsOfJoy from './assets/moments-of-joy.jpg'
import exceptionalGatherings from './assets/exceptional-gatherings.jpg'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState(window.location.pathname)

  function navigate(event: MouseEvent<HTMLAnchorElement>, path: string) {
    event.preventDefault()
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
      setCurrentPage(path)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(window.location.pathname)
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guests: '',
    message: '',
  })

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    setSubmitted(false)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setSubmitting(true)
    setSubmitted(false)
    setSubmitError('')

    const enquiry = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      eventType: formData.eventType,
      eventDate: formData.eventDate || null,
      guestCount: formData.guests ? Number(formData.guests) : null,
      message: formData.message,
    }

    try {
      const response = await fetch('http://localhost:8080/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enquiry),
      })

      if (!response.ok) {
        throw new Error('Unable to submit your enquiry. Please try again.')
      }

      setSubmitted(true)
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }


  const page = currentPage.replace(/\/$/, '') || '/'

  return (
    <main>
      <nav className="navbar">
        <a href="/" className="brand" onClick={(event) => navigate(event, '/')}>
          <img src={isharaLogo} alt="ISHARA Events & Experiences" />
        </a>
        <div className="nav-links">
          <a className={page === '/' ? 'active' : ''} href="/" onClick={(event) => navigate(event, '/')}>Home</a>
          <a className={page === '/about' ? 'active' : ''} href="/about" onClick={(event) => navigate(event, '/about')}>Our Story</a>
          <a className={page === '/services' ? 'active' : ''} href="/services" onClick={(event) => navigate(event, '/services')}>Services</a>
          <a className={page === '/gallery' ? 'active' : ''} href="/gallery" onClick={(event) => navigate(event, '/gallery')}>Gallery</a>
          <a className={page === '/contact' ? 'active' : ''} href="/contact" onClick={(event) => navigate(event, '/contact')}>Contact</a>
        </div>
        <a href="/contact" className="nav-button" onClick={(event) => navigate(event, '/contact')}>PLAN YOUR EVENT</a>
      </nav>

      {page === '/' && (
        <>
      {/* Hero */}
      <section className="hero-section" >
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">
            ✧ &nbsp; CREATING EXTRAORDINARY MOMENTS &nbsp; ✧
          </p>

          <h1>
            Every Moment
            <br />
            Deserves to be
            <br />
            <span>Magnificent.</span>
          </h1>

          <p className="hero-description">
            We transform your dreams into unforgettable experiences,
            creating celebrations that live forever in your memories.
          </p>

          <a href="/services" onClick={(event) => navigate(event, '/services')} className="gold-button">
            DISCOVER OUR WORLD &nbsp; →
          </a>

          <div className="hero-caption">
            <span>01</span>
            <span className="caption-line" />
            <span>THE ART OF CELEBRATION</span>
          </div>
        </div>

        <div className="hero-side-text">
          ELEGANCE &nbsp; • &nbsp; EXCELLENCE &nbsp; • &nbsp; EXPERIENCE
        </div>
      </section>
        </>
      )}
      {page === '/about' && (
        <>
      {/* Our Story */}
      <section className="intro-section" >
        <div className="story-content">
          <p className="eyebrow">
            ✧ &nbsp; THE STORY BEHIND ISHARA &nbsp; ✧
          </p>

          <h2>
            Every Celebration
            <br />
            Has a Story.
            <br />
            <span>We Make It Extraordinary.</span>
          </h2>

          <p className="story-description">
            At ISHARA, we believe that life's most beautiful moments
            deserve to be celebrated exceptionally.
          </p>

          <p className="story-description">
            From intimate gatherings to magnificent occasions, we bring
            imagination, thoughtful planning and timeless elegance
            together to create experiences worth remembering.
          </p>

          <p className="story-description">
            Every detail matters. Every celebration is personal.
            And every experience we create carries the signature of ISHARA.
          </p>

          <div className="story-signature">
            <span className="signature-line" />
            <span>THE ISHARA PROMISE</span>
          </div>
        </div>

        <div className="story-image">
          <div className="story-image-caption">
            <span>01 / OUR PHILOSOPHY</span>
            <p>Elegance in every detail.</p>
          </div>
        </div>
      </section>
        </>
      )}
      {page === '/services' && (
        <>
      {/* Services */}
      <section className="services-section" >
        <div className="section-heading">
          <p className="eyebrow">✧ &nbsp; WHAT WE CREATE &nbsp; ✧</p>
          <h2>Our Experiences</h2>
          <p>
            Thoughtfully designed celebrations, where every detail
            becomes part of an unforgettable story.
          </p>
        </div>

        <div className="service-grid">
          <article className="service-card wedding-card">
            <div className="service-card-content">
              <span className="service-number">01 / CELEBRATIONS</span>
              <h3>Luxury Weddings</h3>
              <p>Exquisite celebrations crafted around your unique love story.</p>
              <a href="/contact" onClick={(event) => navigate(event, '/contact')}>EXPLORE EXPERIENCE &nbsp; →</a>
            </div>
          </article>

          <article className="service-card corporate-card">
            <div className="service-card-content">
              <span className="service-number">02 / BUSINESS</span>
              <h3>Corporate Events</h3>
              <p>Sophisticated experiences that make every impression count.</p>
              <a href="/contact" onClick={(event) => navigate(event, '/contact')}>EXPLORE EXPERIENCE &nbsp; →</a>
            </div>
          </article>

          <article className="service-card private-card">
            <div className="service-card-content">
              <span className="service-number">03 / PERSONAL</span>
              <h3>Private Celebrations</h3>
              <p>Beautifully curated birthdays, anniversaries and milestones.</p>
              <a href="/contact" onClick={(event) => navigate(event, '/contact')}>EXPLORE EXPERIENCE &nbsp; →</a>
            </div>
          </article>

          <article className="service-card experience-card">
            <div className="service-card-content">
              <span className="service-number">04 / EXCLUSIVE</span>
              <h3>Special Experiences</h3>
              <p>Distinctive occasions designed to surprise and inspire.</p>
              <a href="/contact" onClick={(event) => navigate(event, '/contact')}>EXPLORE EXPERIENCE &nbsp; →</a>
            </div>
          </article>
        </div>
      </section>
        </>
      )}
      {page === '/gallery' && (
        <>
      {/* Gallery */}
      <section className="gallery-section" >
        <div className="section-heading">
          <p className="eyebrow">✧ &nbsp; A GLIMPSE OF ELEGANCE &nbsp; ✧</p>
          <h2>Moments Worth Remembering</h2>
          <p>
            A collection of beautiful settings, thoughtful details
            and celebrations made unforgettable.
          </p>
        </div>

        <div className="gallery-grid">
          <div className="gallery-item gallery-featured">
            <div
              className="gallery-photo gallery-photo-one"
              style={{ backgroundImage: `url(${timelessBeginnings})` }}
            />
            <div className="gallery-caption">
              <span>01 / WEDDINGS</span>
              <h3>Timeless Beginnings</h3>
            </div>
          </div>

          <div className="gallery-item">
            <div
              className="gallery-photo gallery-photo-two"
              style={{ backgroundImage: `url(${beautyInEveryDetail})` }}
            />
            <div className="gallery-caption">
              <span>02 / DESIGN</span>
              <h3>Beauty in Every Detail</h3>
            </div>
          </div>

          <div className="gallery-item">
            <div
              className="gallery-photo gallery-photo-three"
              style={{ backgroundImage: `url(${momentsOfJoy})` }}
            />
            <div className="gallery-caption">
              <span>03 / CELEBRATIONS</span>
              <h3>Moments of Joy</h3>
            </div>
          </div>

          <div className="gallery-item">
            <div
              className="gallery-photo gallery-photo-four"
              style={{ backgroundImage: `url(${exceptionalGatherings})` }}
            />
            <div className="gallery-caption">
              <span>04 / GRAND OCCASIONS</span>
              <h3>Exceptional Gatherings</h3>
            </div>
          </div>
        </div>

        <p className="gallery-note">
          EVERY CELEBRATION TELLS A DIFFERENT STORY
        </p>
      </section>
        </>
      )}
      {page === '/contact' && (
        <>
      {/* Contact and Enquiry Form */}
      <section className="contact-section" >
        <div className="contact-heading">
          <p className="eyebrow">
            ✧ &nbsp; LET'S CREATE SOMETHING BEAUTIFUL &nbsp; ✧
          </p>

          <h2>
            Your Story.
            <br />
            <span>Our Creation.</span>
          </h2>

          <p>
            Tell us what you are dreaming of. Share a few details
            and let's begin planning something extraordinary.
          </p>
        </div>

        <form className="enquiry-form" onSubmit={handleSubmit}>
          <div className="form-title">
            <span>THE FIRST STEP</span>
            <h3>Plan Your Event</h3>
            <p>We would love to hear about your celebration.</p>
          </div>

          <div className="form-grid">
            <label>
              Your Name *
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email Address *
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                placeholder="Your contact number"
                value={formData.phone}
                onChange={handleChange}
              />
            </label>

            <label>
              Type of Event *
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                required
              >
                <option value="">Select your event</option>
                <option value="Luxury Wedding">Luxury Wedding</option>
                <option value="Corporate Event">Corporate Event</option>
                <option value="Private Celebration">Private Celebration</option>
                <option value="Special Experience">Special Experience</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label>
              Preferred Event Date
              <input
                type="date"
                name="eventDate"
                value={formData.eventDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </label>

            <label>
              Expected Guests
              <input
                type="number"
                name="guests"
                placeholder="Approximate guest count"
                min="1"
                value={formData.guests}
                onChange={handleChange}
              />
            </label>

            <label className="full-width">
              Tell Us About Your Vision
              <textarea
                name="message"
                placeholder="Describe your event, ideas, preferences or anything you'd like us to know..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
              />
            </label>
          </div>

          <button
            type="submit"
            className="gold-button form-submit"
            disabled={submitting}
          >
            {submitting ? 'SENDING...' : 'SEND YOUR ENQUIRY →'}
          </button>

          {submitted && (
            <div className="form-success" role="status">
              <span>✧</span>
              <h4>Thank you, {formData.name}!</h4>
              <p>
                Your enquiry has been received successfully.
                Thank you for choosing ISHARA. We look forward
                to creating something extraordinary.
              </p>
            </div>
          )}

          {submitError && (
            <div className="form-error" role="alert">
              {submitError}
            </div>
          )}
        </form>
      </section>
        </>
      )}
      {!['/', '/about', '/services', '/gallery', '/contact'].includes(page) && (
        <section className="not-found-section">
          <p className="eyebrow">ISHARA</p>
          <h1>Page not found</h1>
          <a className="gold-button" href="/" onClick={(event) => navigate(event, '/')}>RETURN HOME</a>
        </section>
      )}

      <footer className="footer">
        <a href="/" className="footer-brand" onClick={(event) => navigate(event, '/')}>
          <img src={isharaLogo} alt="ISHARA Events & Experiences" />
        </a>
        <p>© 2026 ISHARA. ALL RIGHTS RESERVED.</p>
        <a href="/" className="back-to-top" onClick={(event) => navigate(event, '/')}>BACK TO HOME ↑</a>
      </footer>
    </main>
  )
}

export default App
