import React, { useState, useEffect } from 'react'; // Error yahan se solve hoga
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "LIMITS ARE MYTHS",
      sub: "India's Most Premium Fitness Destination.",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80"
    },
    {
      title: "BE THE BEAST",
      sub: "Professional training for professional results.",
      img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80"
    },
    {
      title: "NO EXCUSES",
      sub: "Open 24/7 for those who never stop.",
      img: "https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?auto=format&fit=crop&q=80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="header">
        <div className="logo">IRON<span>CORE</span></div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="nav-btn">Join Now</button>
      </header>

      {/* SLIDER SECTION */}
      <section id="home" className="slider-container">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url(${slide.img})` }}
          >
            <div className="hero-content">
              <h1>{slide.title.split(' ')[0]} <span>{slide.title.split(' ')[1]}</span></h1>
              <p>{slide.sub}</p>
              <button className="btn-primary">Join Today</button>
            </div>
          </div>
        ))}
        <div className="dots">
          {slides.map((_, i) => (
            <span key={i} className={i === currentSlide ? 'dot active-dot' : 'dot'} onClick={() => setCurrentSlide(i)}></span>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-text">
            <h2>About <span>IronCore</span></h2>
            <p>Hum sirf ek gym nahi, ek community hain. 10 saal se zyada ka experience aur certified trainers ke saath, humne 5000+ logon ki life badli hai.</p>
            <ul className="about-list">
              <li>✅ Modern Workout Equipments</li>
              <li>✅ Professional Diet Plans</li>
              <li>✅ 24/7 Personal Guidance</li>
            </ul>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80" alt="Gym" />
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="reviews-section">
        <h2 className="section-title">Client <span>Reviews</span></h2>
        <div className="reviews-grid">
          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Best gym in Jaipur! The atmosphere is very energetic and trainers are helpful."</p>
            <h4>- Rahul Sharma</h4>
          </div>
          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Equipment quality is top-notch. Highly recommended for heavy lifters."</p>
            <h4>- Amit Verma</h4>
          </div>
          <div className="review-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"The nutrition plan helped me lose 10kg in 3 months! Best decision."</p>
            <h4>- Priya Singh</h4>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact-section">
        <h2>Get In <span>Touch</span></h2>
        <div className="contact-grid">
          <div className="contact-card">
            <h3>📍 Location</h3>
            <p>123 Fitness Plaza, Jaipur, Rajasthan</p>
          </div>
          <div className="contact-card">
            <h3>📞 Call Us</h3>
            <p>+91 98765 43210</p>
          </div>
          <div className="contact-card">
            <h3>✉️ Email</h3>
            <p>info@ironcoregym.com</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">IRON<span>CORE</span></div>
          <p>Strive for greatness every single day.</p>
        </div>
        <div className="footer-bottom">
          &copy; 2026 IronCore Fitness. All Rights Reserved.
        </div>
      </footer>

      {/* WHATSAPP ICON */}
      <a href="https://wa.me/919876543210" className="whatsapp-float" target="_blank" rel="noreferrer">
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WA" />
      </a>
    </div>
  );
}

export default App;