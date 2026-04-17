import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BarChart3, TrendingUp, Building2, Briefcase } from 'lucide-react';
import './CounterSection.css';

gsap.registerPlugin(ScrollTrigger);

const CounterItem = ({ target, suffix, label, icon: Icon }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(elementRef.current, 
        { innerHTML: 0 },
        {
          innerHTML: target,
          duration: 2,
          scrollTrigger: {
            trigger: elementRef.current,
            start: "top 85%",
          },
          snap: { innerHTML: 1 },
          onUpdate: function() {
            setCount(Math.floor(this.targets()[0].innerHTML));
          }
        }
      );
    });
    return () => ctx.revert();
  }, [target]);

  return (
    <div className="counter-item glass">
      <div className="counter-icon">
        <Icon size={32} />
      </div>
      <div className="counter-number">
        <span ref={elementRef}>{count}</span>
        {suffix}
      </div>
      <p className="counter-label">{label}</p>
    </div>
  );
};

const CounterSection = () => {
  const logos = [
    'Google', 'Microsoft', 'Amazon', 'Adobe', 'Directi', 'Goldman Sachs', 'Intel', 'Nvidia'
  ];

  return (
    <section className="counters-section" id="placements">
      <div className="section-container">
        <h2 className="section-title fade-in">Elite <span className="text-gradient">Placement Records</span></h2>
        
        <div className="counters-grid">
          <CounterItem target={53} suffix=" LPA" label="Highest Package 2024" icon={TrendingUp} />
          <CounterItem target={100} suffix=" %" label="Placement Record" icon={BarChart3} />
          <CounterItem target={16.8} suffix=" LPA" label="Average Package" icon={Briefcase} />
          <CounterItem target={150} suffix=" +" label="Top Recruiters" icon={Building2} />
        </div>

        <div className="recruiter-carousel">
          <p className="recruiter-title">Our Top Hiring Partners</p>
          <div className="recruiter-track">
            {logos.concat(logos).map((logo, i) => (
              <div key={i} className="recruiter-logo glass">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
