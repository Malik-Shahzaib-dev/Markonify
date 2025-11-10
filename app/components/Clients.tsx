'use client'; 

import { useState, useRef, useEffect } from 'react';
    const Clients = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  

  // Data for stats
  const stats = [
    { number: 10, label: 'Services' },
    { number: 25, label: 'Happy Clients' },
    { number: 20, label: 'Project completed' },
    { number: 30, label: 'Team members' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 bg-slate-900 text-white rounded-2xl mx-2 md:mx-8 shadow-lg"
    >
      <div className="container mx-auto px-30">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center transition-all duration-700 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="text-4xl md:text-5xl font-bold text-white">
                {isVisible ? (
                  <CountUp target={stat.number} />
                ) : (
                  '0'
                )}
                <span className="text-xl">+</span>
              </div>
              <div className="mt-2 text-sm md:text-base text-gray-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


const CountUp = ({ target }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500; // 1.5 seconds
    const increment = target / (duration / 16); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}</span>;
};

export default Clients;

