import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Code2, Globe, Database, Microscope, Network, Lightbulb, Fingerprint, ChevronRight } from 'lucide-react';
import './FeatureCards.css';

gsap.registerPlugin(ScrollTrigger);

const FeatureCards = ({ title, type }) => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current, 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: `#${type}`,
            start: "top 85%",
          }
        }
      );
    });
    return () => ctx.revert();
  }, [type]);

  const programs = [
    { title: 'B.Tech CSE', desc: 'Focus on AI, ML, Data Science and core system programming.', icon: <Code2 size={32} /> },
    { title: 'B.Tech ECE', desc: 'Advanced VLSI, Embedded Systems and Communication Engineering.', icon: <Cpu size={32} /> },
    { title: 'M.Tech AI', desc: 'Specialized postgraduate research in Neural Networks and Robotics.', icon: <Database size={32} /> },
    { title: 'PhD Research', desc: 'Cutting edge doctoral programs in emerging technologies.', icon: <Microscope size={32} /> }
  ];

  const research = [
    { title: 'IoT & Smart Cities', desc: 'Developing interconnected urban infrastructure solutions.', icon: <Globe size={32} /> },
    { title: 'Cyber Security', desc: 'Advanced threat detection and cryptographic security systems.', icon: <Fingerprint size={32} /> },
    { title: 'VLSI Design Lab', desc: 'High-performance chip design and semiconductor fabrication.', icon: <Network size={32} /> },
    { title: 'Data Innovation', desc: 'Harnessing big data for socio-economic development.', icon: <Lightbulb size={32} /> }
  ];

  const data = type === 'programs' ? programs : research;

  return (
    <section className="feature-section" id={type}>
      <div className="section-container">
        <h2 className="section-title fade-in">{title}</h2>
        <div className="feature-grid">
          {data.map((item, i) => (
            <div 
              key={i} 
              className="white-card feature-card"
              ref={el => cardsRef.current[i] = el}
            >
              <div className="card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <a href="#" className="card-link">Learn More <ChevronRight size={16} /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
