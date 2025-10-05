import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Users, Target, Phone, Mail, MapPin } from 'lucide-react';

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
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'bg-gray-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-white tracking-wider">
            Code<span className="text-blue-400">UnCode</span> <span className="text-gray-400 text-xl">2026</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-blue-400 transition-colors duration-300">{link}</a>
            ))}
          </nav>
          <button onClick={toggleMenu} className="md:hidden text-white z-50">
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
            className="md:hidden fixed inset-0 bg-gray-900 bg-opacity-95 flex flex-col items-center justify-center space-y-8 z-40"
        >
            {navLinks.map((link) => (
            <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={toggleMenu} 
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300 text-3xl font-bold"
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
  <section className="min-h-screen bg-gray-900 text-white flex items-center justify-center relative overflow-hidden">
    <div className="absolute inset-0 bg-grid-blue-400/[0.05]"></div>
    <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/80 to-gray-900"></div>
    <div className="container mx-auto px-6 text-center z-10">
      <AnimatedInView>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300">
            CodeUnCode 2026
          </span>
        </h1>
      </AnimatedInView>
      <AnimatedInView delay={0.2}>
        <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
          Where the world's brightest minds converge to decode the future of technology.
        </p>
      </AnimatedInView>
      <AnimatedInView delay={0.4}>
        <a href="#details" className="mt-8 inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-blue-500/20">
          Explore The Event
        </a>
      </AnimatedInView>
    </div>
  </section>
);

const EventDetailsSection = () => {
    const highlights = [
        { icon: <Target className="w-8 h-8 text-blue-400" />, title: "Competitive Tracks", description: "From AI and Machine Learning to Blockchain and Quantum Computing, compete in diverse and challenging domains." },
        { icon: <Users className="w-8 h-8 text-blue-400" />, title: "Expert Workshops", description: "Learn from industry pioneers and academic leaders in hands-on sessions designed to sharpen your skills." },
        { icon: <Calendar className="w-8 h-8 text-blue-400" />, title: "Networking Hub", description: "Connect with fellow innovators, tech recruiters, and venture capitalists from around the globe." }
    ];

    return (
        <section id="details" className="py-20 bg-gray-900 text-white">
            <div className="container mx-auto px-6">
                <AnimatedInView>
                    <h2 className="text-4xl font-bold text-center mb-4">The Epicenter of Innovation</h2>
                    <p className="text-gray-400 text-center max-w-3xl mx-auto mb-12">
                        CodeUnCode is more than a hackathon; it's a 72-hour marathon of creation, collaboration, and breakthrough technology. We bring together developers, designers, and visionaries to tackle real-world problems and build the software of tomorrow.
                    </p>
                </AnimatedInView>
                <div className="grid md:grid-cols-3 gap-8">
                    {highlights.map((item, index) => (
                        <AnimatedInView key={item.title} delay={0.2 * (index + 1)}>
                            <div className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-blue-500 hover:bg-gray-800 transition-all duration-300 h-full">
                                <div className="mb-4">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-400">{item.description}</p>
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
        { date: "Oct 15, 2025", title: "Registration Opens", description: "Form your teams and sign up to secure your spot." },
        { date: "Dec 01, 2025", title: "Registration Closes", description: "Final call for all participants and teams." },
        { date: "Jan 10, 2026", title: "Online Preliminaries", description: "A 24-hour online coding challenge to shortlist the finalists." },
        { date: "Feb 20, 2026", title: "Event Kick-off", description: "The main event begins. Welcome ceremony and theme announcement." },
        { date: "Feb 23, 2026", title: "Final Presentations & Awards", description: "Teams present their projects to the judges, followed by the award ceremony." }
    ];

    return (
        <section id="timeline" className="py-20 bg-gray-900 text-white">
            <div className="container mx-auto px-6">
                <AnimatedInView>
                    <h2 className="text-4xl font-bold text-center mb-12">Journey to 2026</h2>
                </AnimatedInView>
                <div className="relative max-w-2xl mx-auto">
                    
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-700 transform md:-translate-x-1/2"></div>
                    {timelineEvents.map((event, index) => (
                        <AnimatedInView key={event.title}>
                            <div className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                
                                <div className="hidden md:block w-5/12"></div>

                                <div className="z-20 flex items-center bg-blue-500 shadow-xl w-8 h-8 rounded-full absolute left-4 -translate-x-1/2 md:static md:translate-x-0">
                                    <h1 className="mx-auto font-semibold text-lg text-white">{index + 1}</h1>
                                </div>

                                <div className={`ml-10 md:ml-0 bg-gray-800/50 border border-gray-700 rounded-xl shadow-xl w-full md:w-5/12 px-6 py-4 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                    <p className="text-sm text-blue-400">{event.date}</p>
                                    <h3 className="mb-2 font-bold text-lg">{event.title}</h3>
                                    <p className="text-sm leading-snug tracking-wide text-gray-400">{event.description}</p>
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
        <section id="sponsors" className="py-20 bg-gray-900 text-white">
            <div className="container mx-auto px-6">
                <AnimatedInView>
                    <h2 className="text-4xl font-bold text-center mb-4">Powered By Giants</h2>
                    <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">We are proud to partner with industry leaders who share our passion for innovation.</p>
                </AnimatedInView>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {sponsors.map((sponsor, index) => (
                        <AnimatedInView key={sponsor.name} delay={0.1 * index}>
                            <div className="flex justify-center items-center p-4 bg-gray-800/50 rounded-lg grayscale hover:grayscale-0 transition-all duration-300">
                                <img src={sponsor.logo} alt={sponsor.name} className="max-h-12" />
                            </div>
                        </AnimatedInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ContactSection = () => (
    <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
            <AnimatedInView>
                <h2 className="text-4xl font-bold text-center mb-4">Get In Touch</h2>
                <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">Have questions or want to get involved? Reach out to our organizing team.</p>
            </AnimatedInView>
            <div className="max-w-4xl mx-auto bg-gray-800/50 border border-gray-700 rounded-xl p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-12">
                    <AnimatedInView>
                        <div>
                            <h3 className="text-2xl font-bold mb-6">Contact Details</h3>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <Mail className="w-5 h-5 text-blue-400" />
                                    <span className="text-gray-300">contact@codeuncode.com</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Phone className="w-5 h-5 text-blue-400" />
                                    <span className="text-gray-300">+91 xxxxx xxxxx</span>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <MapPin className="w-5 h-5 text-blue-400 mt-1" />
                                    <span className="text-gray-300">SVKM's D. J. Sanghvi College of Engineering, <br/> Vile Parle(W)</span>
                                </div>
                            </div>
                        </div>
                    </AnimatedInView>
                    <AnimatedInView delay={0.2}>
                         <div>
                            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                            <form className="space-y-4">
                                <input type="text" placeholder="Your Name" className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                <input type="email" placeholder="Your Email" className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                <textarea placeholder="Your Message" rows="4" className="w-full p-3 bg-gray-700 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                                <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-md transition-colors duration-300">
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
    <footer className="bg-gray-900 border-t border-gray-800 py-8 text-center text-gray-500">
        <div className="container mx-auto px-6">
            <p>&copy; 2026 CodeUnCode. All rights reserved. Let's build the future, one line at a time.</p>
        </div>
    </footer>
);

export default function App() {
  return (
    <div className="bg-gray-900">
      <Header />
      <main>
        <HeroSection />
        <EventDetailsSection />
        <TimelineSection />
        <SponsorsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

