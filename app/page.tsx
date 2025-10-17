'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  const services = [
    {
      title: 'Haircuts & Styling',
      description: 'Expert cuts and styles tailored to your unique look',
      price: 'From $45',
      icon: '✂️'
    },
    {
      title: 'Hair Coloring',
      description: 'Premium color treatments and highlights',
      price: 'From $85',
      icon: '🎨'
    },
    {
      title: 'Hair Treatments',
      description: 'Deep conditioning and keratin treatments',
      price: 'From $60',
      icon: '💆'
    },
    {
      title: 'Makeup Services',
      description: 'Professional makeup for all occasions',
      price: 'From $50',
      icon: '💄'
    },
    {
      title: 'Nail Care',
      description: 'Manicures, pedicures, and nail art',
      price: 'From $35',
      icon: '💅'
    },
    {
      title: 'Bridal Packages',
      description: 'Complete bridal beauty services',
      price: 'Custom',
      icon: '👰'
    }
  ]

  const galleryImages = [
    { alt: 'Stylish haircut', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { alt: 'Hair coloring', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { alt: 'Makeup application', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { alt: 'Nail art', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
    { alt: 'Bridal styling', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
    { alt: 'Hair treatment', gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' }
  ]

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <div className={styles.logo}>✨ Blinks</div>
          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
          <ul className={`${styles.navLinks} ${menuOpen ? styles.navOpen : ''}`}>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Welcome to Blinks Salon</h1>
            <p className={styles.heroSubtitle}>
              Where Beauty Meets Excellence
            </p>
            <p className={styles.heroDescription}>
              Experience premium hair and beauty services in a luxurious, relaxing environment.
              Our expert stylists are dedicated to bringing out your natural beauty.
            </p>
            <div className={styles.heroCta}>
              <a href="#contact" className={styles.btnPrimary}>Book Appointment</a>
              <a href="#services" className={styles.btnSecondary}>View Services</a>
            </div>
          </div>
        </section>

        <section id="services" className={styles.services}>
          <div className={styles.sectionHeader}>
            <h2>Our Services</h2>
            <p>Tailored beauty solutions for every need</p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className={styles.servicePrice}>{service.price}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="gallery" className={styles.gallery}>
          <div className={styles.sectionHeader}>
            <h2>Our Work</h2>
            <p>Transformations we're proud of</p>
          </div>
          <div className={styles.galleryGrid}>
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={styles.galleryItem}
                style={{ background: image.gradient }}
              >
                <div className={styles.galleryOverlay}>
                  <span>{image.alt}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className={styles.contact}>
          <div className={styles.sectionHeader}>
            <h2>Book Your Appointment</h2>
            <p>We can't wait to see you</p>
          </div>
          <div className={styles.contactContent}>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <h3>📍 Location</h3>
                <p>123 Beauty Lane<br />Downtown District<br />City, State 12345</p>
              </div>
              <div className={styles.contactItem}>
                <h3>📞 Phone</h3>
                <p>(555) 123-4567</p>
              </div>
              <div className={styles.contactItem}>
                <h3>⏰ Hours</h3>
                <p>
                  Mon-Fri: 9:00 AM - 8:00 PM<br />
                  Saturday: 9:00 AM - 6:00 PM<br />
                  Sunday: 10:00 AM - 5:00 PM
                </p>
              </div>
              <div className={styles.contactItem}>
                <h3>📧 Email</h3>
                <p>info@blinkssalon.com</p>
              </div>
            </div>
            <form className={styles.contactForm}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="tel" placeholder="Your Phone" required />
              <select required>
                <option value="">Select Service</option>
                <option value="haircut">Haircut & Styling</option>
                <option value="color">Hair Coloring</option>
                <option value="treatment">Hair Treatment</option>
                <option value="makeup">Makeup</option>
                <option value="nails">Nail Care</option>
                <option value="bridal">Bridal Package</option>
              </select>
              <textarea placeholder="Message or Special Requests" rows={4}></textarea>
              <button type="submit" className={styles.btnPrimary}>
                Request Appointment
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <h3>✨ Blinks Salon</h3>
            <p>Your beauty destination</p>
          </div>
          <div className={styles.footerSocial}>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2024 Blinks Salon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
