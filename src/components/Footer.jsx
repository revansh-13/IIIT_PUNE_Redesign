import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import './Footer.css';

const Facebook = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const Twitter = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const Linkedin = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
const Instagram = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const Footer = () => {
  return (
    <footer className="footer-section glass">
      <div className="section-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo">
              <img src="/iiitp_logo.png" alt="IIITP Logo" className="footer-logo-img" />
              <div className="logo-text">
                <h2>IIIT PUNE</h2>
                <p>FUTURE OF INTELLIGENCE</p>
              </div>
            </div>
            <p className="brand-desc">
              Indian Institute of Information Technology Pune is an institute of national importance established by the Ministry of Education, Govt. of India.
            </p>
            <div className="social-links">
              <a href="#" className="social-btn glass"><Facebook size={18} /></a>
              <a href="#" className="social-btn glass"><Twitter size={18} /></a>
              <a href="#" className="social-btn glass"><Linkedin size={18} /></a>
              <a href="#" className="social-btn glass"><Instagram size={18} /></a>
            </div>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#">Academic Calendar</a></li>
                <li><a href="#">Placement Reports</a></li>
                <li><a href="#">RTI Cell</a></li>
                <li><a href="#">Grievance Portal</a></li>
                <li><a href="#">Tenders</a></li>
              </ul>
            </div>
            <div className="link-group">
              <h4>Portals</h4>
              <ul>
                <li><a href="#">Student MIS</a></li>
                <li><a href="#">E-Learning (LMS)</a></li>
                <li><a href="#">Faculty Portal</a></li>
                <li><a href="#">Alumni Connect</a></li>
                <li><a href="#">Staff Webmail</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <MapPin size={24} className="icon" />
              <p>Survey No. 9/1, Ambegaon Budruk, Sinhgad Road, Pune, Maharashtra 411041</p>
            </div>
            <div className="contact-item">
              <Mail size={20} className="icon" />
              <p>director@iiitp.ac.in</p>
            </div>
            <div className="contact-item">
              <Phone size={20} className="icon" />
              <p>+91 (020) 2555 1212</p>
            </div>
          </div>
        </div>

        <div className="footer-newsletter">
          <div className="newsletter-text">
            <h4>Stay Connected</h4>
            <p>Subscribe to our monthly newsletter for research updates and campus news.</p>
          </div>
          <div className="newsletter-form glass">
            <input type="email" placeholder="Your Email Address" />
            <button className="glow-btn">Subscribe <ArrowRight size={18} /></button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Indian Institute of Information Technology Pune. All Rights Reserved.</p>
          <div className="bottom-links">
            <a href="#">Privacy Policy</a>
            <span className="divider">|</span>
            <a href="#">Terms of Use</a>
            <span className="divider">|</span>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
