import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, BookOpen, GraduationCap, Users, Trophy, Newspaper } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'About', icon: <BookOpen size={18} />, items: ['Overview', 'Director Message', 'Administration', 'Campus'] },
    { title: 'Academics', icon: <BookOpen size={18} />, items: ['Undergraduate', 'Postgraduate', 'Curriculum', 'Faculties'] },
    { title: 'Admissions', icon: <GraduationCap size={18} />, items: ['UG 2026', 'PG 2026', 'PhD 2026', 'Scholarships'] },
    { title: 'Placements', icon: <Trophy size={18} />, items: ['Statistics', 'Internships', 'Recruiters', 'Alumni'] },
    { title: 'Research', icon: <Users size={18} />, items: ['Labs', 'Publications', 'Innovation Center', 'Funded Projects'] },
    { title: 'Notices', icon: <Newspaper size={18} />, items: ['Events', 'Announcements', 'Exams', 'Tenders'] },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo">
          <img src="/iiitp_logo.png" alt="IIITP Logo" className="brand-logo-img" />
          <div className="logo-text">
            <h2>IIIT PUNE</h2>
            <p>Institute of National Importance</p>
          </div>
        </div>

        <div className="nav-menu desktop">
          {navLinks.map((link, idx) => (
            <div key={idx} className="nav-item">
              <a href={`#${link.title.toLowerCase()}`} className="nav-link">
                {link.title} <ChevronDown size={14} className="chevron" />
              </a>
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-title">
                    {link.icon}
                    <span>{link.title} Section</span>
                  </div>
                  <div className="mega-links">
                    {link.items.map((item, i) => (
                      <a key={i} href="#" className="mega-link">{item}</a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="nav-cta">
          <button className="primary-btn">Student Portal</button>
          <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-links">
          {navLinks.map((link, idx) => (
            <div key={idx} className="mobile-item">
              <div className="mobile-link-header">
                {link.icon}
                <span>{link.title}</span>
              </div>
              <div className="mobile-sublinks">
                {link.items.map((item, i) => (
                  <a key={i} href="#" onClick={() => setMobileMenuOpen(false)}>{item}</a>
                ))}
              </div>
            </div>
          ))}
          <button className="primary-btn" style={{ width: '100%', marginTop: '1rem' }}>Student Portal</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
