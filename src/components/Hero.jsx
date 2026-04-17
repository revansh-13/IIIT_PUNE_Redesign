import { useEffect } from 'react';
import heroImage from '../assets/hero.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          src="https://videos.pexels.com/video-files/2824683/2824683-uhd_2560_1440_24fps.mp4" 
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content section-container fade-in">
        <div className="hero-text-area">
          <div className="hero-badge">
            Est. 2016 | Institute of National Importance
          </div>
          <h1 className="hero-title">
            Engineering the <br />
            <span>Future of Intelligence</span>
          </h1>
          <p className="hero-subtitle">
            IIIT Pune is a premier technical institute committed to academic excellence, 
            innovation-driven research, and shaping the global tech leaders of tomorrow.
          </p>
          
          <div className="hero-actions">
            <button className="primary-btn">Explore Campus</button>
            <button className="primary-btn" style={{backgroundColor: 'white', color: 'var(--primary-navy)'}}>Admissions 2026</button>
          </div>
        </div>
      </div>

      <div className="hero-stats-band fade-in">
        <div className="section-container stats-grid">
          <div className="hero-stat">
            <h4>100%</h4>
            <p>Placements</p>
          </div>
          <div className="hero-stat desktop-only">
            <h4>53 LPA</h4>
            <p>Highest Package</p>
          </div>
          <div className="hero-stat">
            <h4>Top 100</h4>
            <p>NIRF Ranking</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
