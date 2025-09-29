'use client';

import { useState, useEffect, useRef } from 'react';

const FactsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState([0, 0, 0, 0]);
  const sectionRef = useRef(null);

  const facts = [
    {
      number: 500,
      suffix: "+",
      label: "Children Helped",
      description: "Young minds supported on their journey"
    },
    {
      number: 8,
      suffix: "+",
      label: "Years Experience",
      description: "Dedicated service in child psychology"
    },
    {
      number: 95,
      suffix: "%",
      label: "Success Rate",
      description: "Positive outcomes in therapy sessions"
    },
    {
      number: 100,
      suffix: "+",
      label: "Families Supported",
      description: "Parents empowered with effective strategies"
    }
  ];

  // Intersection Observer to detect when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          // Reset when section goes out of view
          setIsVisible(false);
          setAnimatedNumbers([0, 0, 0, 0]);
        }
      },
      {
        threshold: 0.3, // Trigger when 30% of the section is visible
      }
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

  // Animate numbers when section becomes visible
  useEffect(() => {
    if (isVisible) {
      facts.forEach((fact, index) => {
        let currentNumber = 0;
        const increment = fact.number / 60; // 60 frames for smooth animation
        const timer = setInterval(() => {
          currentNumber += increment;
          if (currentNumber >= fact.number) {
            currentNumber = fact.number;
            clearInterval(timer);
          }
          setAnimatedNumbers(prev => {
            const newNumbers = [...prev];
            newNumbers[index] = Math.floor(currentNumber);
            return newNumbers;
          });
        }, 25); // Update every 25ms for smooth animation
      });
    }
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-16 bg-[#F8FFFF]">
      <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Making a Difference in Numbers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our commitment to excellence is reflected in the positive impact we've made
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {facts.map((fact, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-brand mb-2">
                {animatedNumbers[index]}{fact.suffix}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {fact.label}
              </h3>
              <p className="text-gray-600">
                {fact.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Bottom Line with Circular Ends */}
        <div className="flex items-center justify-center w-full">
          {/* Left Circle */}
          <div className="w-4 h-4 bg-[#68C4D1] opacity-60 rounded-full"></div>
          {/* Line */}
          <div className="flex-1 h-1 bg-[#68C4D1] opacity-60 mx-0"></div>
          {/* Right Circle */}
          <div className="w-4 h-4 bg-[#68C4D1] opacity-60 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default FactsSection;