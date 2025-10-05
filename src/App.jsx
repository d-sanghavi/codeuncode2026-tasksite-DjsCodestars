import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Users, Target, Phone, Mail, MapPin } from 'lucide-react';
import './index.css';

// --- Helper Components ---

const AnimatedInView = ({ children, delay = 0, once = true }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: once });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
  };

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

// --- Section Components ---

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
        window.removeEventListener('scroll', handleScroll);
        document.body.style.overflow = 'auto';
    };
  }, [scrolled, isMenuOpen]);

  const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = ['Details', 'Timeline', 'Sponsors', 'Contact'];

  return (
    <>
      <header className={`header ${scrolled || isMenuOpen ? 'scrolled' : ''}`}>
        <div className="container header-content">
          <div className="logo">
            <span className="logo-primary">CodeUnCode</span> <span className="logo-secondary">2026</span>
          </div>
          <nav className="nav-desktop">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>
            ))}
          </nav>
          <button onClick={toggleMenu} className="menu-button">
             {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
             ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
             )}
          </button>
        </div>
      </header>
       {isMenuOpen && (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="nav-mobile"
        >
            {navLinks.map((link) => (
            <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={toggleMenu}
            >
                {link}
            </a>
            ))}
        </motion.div>
      )}
    </>
  );
}

const HeroSection = () => (
  <section className="hero">
    <div className="hero-bg-gradient"></div>
    <div className="container hero-content">
      <AnimatedInView>
        <h1 className="hero-title">
          <span className="hero-title-gradient">
            CodeUnCode 2026
          </span>
        </h1>
      </AnimatedInView>
      <AnimatedInView delay={0.2}>
        <p className="hero-subtitle">
          Where the world's brightest minds converge to decode the future of technology.
        </p>
      </AnimatedInView>
      <AnimatedInView delay={0.4}>
        <a href="#details" className="hero-cta">
          Explore The Event
        </a>
      </AnimatedInView>
    </div>
  </section>
);

const EventDetailsSection = () => {
    const highlights = [
        { icon: <Target size={32} />, title: "Competitive Tracks", description: "From AI and Machine Learning to Blockchain and Quantum Computing, compete in diverse and challenging domains." },
        { icon: <Users size={32} />, title: "Expert Workshops", description: "Learn from industry pioneers and academic leaders in hands-on sessions designed to sharpen your skills." },
        { icon: <Calendar size={32} />, title: "Networking Hub", description: "Connect with fellow innovators, tech recruiters, and venture capitalists from around the globe." }
    ];

    return (
        <section id="details" className="section">
            <div className="container">
                <AnimatedInView>
                    <h2 className="section-title">The Epicenter of Innovation</h2>
                    <p className="section-subtitle">
                        CodeUnCode is more than a hackathon; it's a 72-hour marathon of creation, collaboration, and breakthrough technology. We bring together developers, designers, and visionaries to tackle real-world problems and build the software of tomorrow.
                    </p>
                </AnimatedInView>
                <div className="details-grid">
                    {highlights.map((item, index) => (
                        <AnimatedInView key={item.title} delay={0.2 * (index + 1)}>
                            <div className="detail-card">
                                <div className="detail-card-icon">{item.icon}</div>
                                <h3 className="detail-card-title">{item.title}</h3>
                                <p className="detail-card-description">{item.description}</p>
                            </div>
                        </AnimatedInView>
                    ))}
                </div>
            </div>
        </section>
    );
};


const TimelineSection = () => {
    const timelineEvents = [
        { date: "Oct 15, 2025", title: "Registration Opens", description: "Starts" },
        { date: "Dec 01, 2025", title: "Registration Closes", description: "Close" },
        { date: "Feb 16, 2026", title: "Prelims", description: "Prelims" },
        { date: "Feb 19-21, 2026", title: "Regionals", description: "Regionals" },
        { date: "Feb 23, 2026", title: "Finals", description: "Finals" }
    ];

    return (
        <section id="timeline" className="section">
            <div className="container">
                <AnimatedInView>
                    <h2 className="section-title">Journey to 2026</h2>
                </AnimatedInView>
                <div className="timeline-wrapper">
                    <div className="timeline-line"></div>
                    {timelineEvents.map((event, index) => (
                        <AnimatedInView key={event.title}>
                            <div className={`timeline-item ${index % 2 !== 0 ? 'right' : ''}`}>
                                <div className="timeline-spacer"></div>
                                <div className="timeline-dot">
                                    <h1>{index + 1}</h1>
                                </div>
                                <div className="timeline-content">
                                    <p className="timeline-date">{event.date}</p>
                                    <h3 className="timeline-title">{event.title}</h3>
                                    <p className="timeline-description">{event.description}</p>
                                </div>
                            </div>
                        </AnimatedInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

const SponsorsSection = () => {
    const sponsors = [
        { name: "QuantumLeap", logo: "https://placehold.co/200x100/1E293B/FFFFFF?text=QuantumLeap" },
        { name: "NexusAI", logo: "https://placehold.co/200x100/1E293B/FFFFFF?text=NexusAI" },
        { name: "CyberSecure", logo: "https://placehold.co/200x100/1E293B/FFFFFF?text=CyberSecure" },
        { name: "DevFlow", logo: "https://placehold.co/200x100/1E293B/FFFFFF?text=DevFlow" },
        { name: "InnovateIO", logo: "https://placehold.co/200x100/1E293B/FFFFFF?text=InnovateIO" },
        { name: "CloudSphere", logo: "https://placehold.co/200x100/1E293B/FFFFFF?text=CloudSphere" }
    ];

    return (
        <section id="sponsors" className="section">
            <div className="container">
                <AnimatedInView>
                    <h2 className="section-title">Powered By Giants</h2>
                    <p className="section-subtitle">We are proud to partner with industry leaders who share our passion for innovation.</p>
                </AnimatedInView>
                <div className="sponsors-grid">
                    {sponsors.map((sponsor, index) => (
                        <AnimatedInView key={sponsor.name} delay={0.1 * index}>
                            <div className="sponsor-item">
                                <img src={sponsor.logo} alt={sponsor.name} />
                            </div>
                        </AnimatedInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ContactSection = () => (
    <section id="contact" className="section">
        <div className="container">
            <AnimatedInView>
                <h2 className="section-title">Get In Touch</h2>
                <p className="section-subtitle">Have questions or want to get involved? Reach out to our organizing team.</p>
            </AnimatedInView>
            <div className="contact-wrapper">
                <div className="contact-grid">
                    <AnimatedInView>
                        <div>
                            <h3 className="contact-details-title">Contact Details</h3>
                            <div className="contact-info">
                                <div className="contact-info-item">
                                    <Mail width={20} height={20} />
                                    <span>contact@codeuncode.com</span>
                                </div>
                                <div className="contact-info-item">
                                    <Phone width={20} height={20} />
                                    <span>+91 xxxxx xxxxx</span>
                                </div>
                                <div className="contact-info-item">
                                    <MapPin width={20} height={20} />
                                    <span>SVKM's D. J. Sanghvi College of Engineering, <br/> Vile Parle(W)</span>
                                </div>
                            </div>
                        </div>
                    </AnimatedInView>
                    <AnimatedInView delay={0.2}>
                         <div>
                            <h3 className="contact-form-title">Send a Message</h3>
                            <form className="contact-form">
                                <input type="text" placeholder="Your Name" />
                                <input type="email" placeholder="Your Email" />
                                <textarea placeholder="Your Message" rows="4"></textarea>
                                <button type="submit">
                                    Submit
                                </button>
                            </form>
                        </div>
                    </AnimatedInView>
                </div>
            </div>
        </div>
    </section>
);


const Footer = () => (
    <footer className="footer">
        <div className="container">
            <p>&copy; 2026 CodeUnCode. All rights reserved. Let's build the future, one line at a time.</p>
        </div>
    </footer>
);

// --- Main App Component ---
export default function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <EventDetailsSection />
        <TimelineSection />
        <SponsorsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

