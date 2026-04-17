import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Trophy, Music, Coffee } from 'lucide-react';
import './CampusLifeSection.css';
import labImg from '../assets/lab.png';
import campusImg from '../assets/campus.png';
import heroImg from '../assets/hero.png';

gsap.registerPlugin(ScrollTrigger);

const CampusLifeSection = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal scroll effect or staggered reveal
      gsap.fromTo(".gallery-item", 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          stagger: 0.15, 
          duration: 0.8,
          scrollTrigger: {
            trigger: ".campus-gallery",
            start: "top 75%",
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const activities = [
    { icon: <Users size={20} />, label: "30+ Student Clubs" },
    { icon: <Trophy size={20} />, label: "NCAA Div I Athletics" },
    { icon: <Music size={20} />, label: "Cultural Arts" },
    { icon: <Coffee size={20} />, label: "Dining Quarters" },
  ];

  return (
    <section className="campus-life" id="campus-life">
      <div className="section-container">
        <div className="campus-header fade-in">
          <h2 className="section-title">The Student Experience</h2>
          <p className="campus-subtitle">More than just academics. Discover a vibrant, supportive ecosystem designed for holistic growth.</p>
          
          <div className="activity-badges">
            {activities.map((act, i) => (
              <div key={i} className="activity-badge">
                {act.icon}
                <span>{act.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="campus-gallery" ref={scrollRef}>
          <div className="gallery-item large">
            <img src={campusImg} alt="Students on Campus" />
            <div className="gallery-overlay">
              <h3>Vibrant Culture</h3>
              <p>Historic quads, student organizations, and a close-knit community.</p>
            </div>
          </div>
          
          <div className="gallery-item medium">
            <img src={labImg} alt="Students in Lab" />
            <div className="gallery-overlay">
              <h3>Modern Infrastructure</h3>
              <p>State-of-the-art research facilities.</p>
            </div>
          </div>

          <div className="gallery-item medium">
            <img src={heroImg} alt="Classic Architecture" />
            <div className="gallery-overlay">
              <h3>Living & Learning</h3>
              <p>Residential halls that foster collaboration.</p>
            </div>
          </div>
        </div>

        <div className="campus-actions">
           <button className="primary-btn">Schedule a Visit</button>
           <button className="secondary-btn">Take Virtual Tour</button>
        </div>
      </div>
    </section>
  );
};

export default CampusLifeSection;
