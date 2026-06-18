import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceCard } from './components/ServiceCard';
import { Button } from './components/Button';
import './App.css';

const services = [
  {
    icon: '💆',
    name: 'Swedish Massage',
    description: 'Relaxing full-body massage to release tension and stress',
    duration: '60 min',
    price: '80',
  },
  {
    icon: '🧘',
    name: 'Meditation Session',
    description: 'Guided meditation for mental clarity and inner peace',
    duration: '45 min',
    price: '50',
  },
  {
    icon: '🌿',
    name: 'Herbal Therapy',
    description: 'Natural herbal treatments for holistic wellness',
    duration: '60 min',
    price: '75',
  },
  {
    icon: '✨',
    name: 'Energy Healing',
    description: 'Balancing your energy through ancient healing techniques',
    duration: '50 min',
    price: '70',
  },
];

const testimonials = [
  {
    name: 'Ana M.',
    quote: 'Life-changing experience! I feel completely relaxed and renewed.',
    rating: 5,
  },
  {
    name: 'Jorge L.',
    quote: 'The therapists are incredibly knowledgeable and caring.',
    rating: 5,
  },
  {
    name: 'María G.',
    quote: 'Best wellness center I\'ve ever visited. Highly recommended!',
    rating: 5,
  },
];

export default function App() {
  const handleBookClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    alert('Booking system coming soon!');
  };

  return (
    <div className="app">
      <Header onBookClick={handleBookClick} />

      <Hero
        headline="Heal Naturally"
        subheadline="Find Your Perfect Therapy"
        onPrimaryClick={handleBookClick}
        onSecondaryClick={() => {
          const servicesSection = document.getElementById('services');
          servicesSection?.scrollIntoView({ behavior: 'smooth' });
        }}
        primaryCTA="Book Now"
        secondaryCTA="Explore Services"
      />

      {/* Trust Section */}
      <section className="trust-section" aria-label="Client testimonials and ratings">
        <div className="trust-content">
          <div className="trust-stat">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="trust-divider" aria-hidden="true"></div>
          <div className="trust-stat">
            <div className="stat-rating" aria-label="4.8 star rating">⭐⭐⭐⭐⭐</div>
            <div className="stat-label">4.8 Rating (387 reviews)</div>
          </div>
          <div className="trust-divider" aria-hidden="true"></div>
          <div className="trust-quote">
            <p>"Absolutely life-changing service! Highly recommend."</p>
            <p className="quote-author">- Sarah K.</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="section-container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Choose the service that resonates with your wellness journey
          </p>

          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.name}
                {...service}
                onLearnMore={() => handleBookClick()}
              />
            ))}
          </div>

          <div className="services-cta">
            <Button variant="secondary" onClick={handleBookClick}>
              See All Services →
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container">
          <h2 className="section-title">About Shimai</h2>

          <div className="about-content">
            <div className="about-text">
              <p>
                At Shimai, we believe in the power of natural healing and
                holistic wellness. Our team of certified therapists is dedicated
                to helping you find balance, peace, and vitality in your life.
              </p>
              <p>
                With over 10 years of experience, we've helped thousands of
                clients discover their path to wellness through personalized,
                compassionate care.
              </p>
              <Button variant="tertiary" onClick={handleBookClick}>
                Learn More About Us →
              </Button>
            </div>

            <div className="about-team">
              <div className="team-member">
                <div className="team-avatar">👩‍⚕️</div>
                <h4>Sarah Chen</h4>
                <p>Founder & Therapist</p>
              </div>
              <div className="team-member">
                <div className="team-avatar">👨‍⚕️</div>
                <h4>Marcus Williams</h4>
                <p>Wellness Coach</p>
              </div>
              <div className="team-member">
                <div className="team-avatar">👩‍⚕️</div>
                <h4>Elena Rossi</h4>
                <p>Massage Specialist</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials-section">
        <div className="section-container">
          <h2 className="section-title">What Our Clients Say</h2>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-stars" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {'⭐'.repeat(testimonial.rating)}
                  </div>
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <p className="testimonial-author">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Your Wellness Journey?</h2>
          <p>Book your first session today and experience the transformative power of natural healing.</p>
          <div className="cta-actions">
            <Button variant="primary" size="large" onClick={handleBookClick}>
              Book Your Session Now
            </Button>
            <Button variant="secondary" size="large" onClick={() => {
              const contactSection = document.getElementById('contact');
              contactSection?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Or Chat With Us
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <h2 className="section-title">Get In Touch</h2>

          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <h4>Location</h4>
                  <p>123 Wellness Street<br />Barcelona, Spain 08000</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <h4>Phone</h4>
                  <p><a href="tel:+34-93-123-4567">+34 93 123 4567</a></p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <div>
                  <h4>Email</h4>
                  <p><a href="mailto:info@shimai.es">info@shimai.es</a></p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">🕐</span>
                <div>
                  <h4>Hours</h4>
                  <p>Mon - Fri: 9:00 AM - 7:00 PM<br />Sat: 10:00 AM - 5:00 PM<br />Sun: Closed</p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for your message! We\'ll get back to you soon.');
            }}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  required
                  aria-required="true"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  aria-required="true"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  placeholder="Tell us how we can help..."
                  rows={5}
                  required
                  aria-required="true"
                ></textarea>
              </div>

              <Button type="submit" variant="primary" isFullWidth>
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="section-container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Shimai</h4>
              <p>Transforming wellness through natural healing and holistic care.</p>
              <div className="social-links">
                <a href="#" aria-label="Instagram">📱</a>
                <a href="#" aria-label="Facebook">f</a>
                <a href="#" aria-label="LinkedIn">in</a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#services">Services</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Booking Policy</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Newsletter</h4>
              <p>Subscribe to get wellness tips and special offers.</p>
              <form className="newsletter-form" onSubmit={(e) => {
                e.preventDefault();
                alert('Thanks for subscribing!');
              }}>
                <input
                  type="email"
                  placeholder="Your email"
                  required
                  aria-label="Email for newsletter"
                />
                <button type="submit" aria-label="Subscribe">→</button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 Shimai Wellness. All rights reserved.</p>
            <p>Made with 💜 for your wellness</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
