'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: "Priya S.",
      role: "Parent",
      content: "AJ helped my daughter overcome her anxiety issues with such patience and understanding. The improvement in her confidence has been remarkable.",
      rating: 5
    },
    {
      name: "Rajesh M.",
      role: "Parent",
      content: "The parenting coaching sessions transformed how I communicate with my son. AJ's strategies are practical and effective.",
      rating: 5
    },
    {
      name: "Meera K.",
      role: "Parent",
      content: "My child was struggling with behavioral issues at school. After working with Naanal Psych Hub, there's been a significant positive change.",
      rating: 5
    },
    {
      name: "Arjun P.",
      role: "Parent",
      content: "The workshops on emotional regulation were incredibly helpful. My daughter now has better coping mechanisms for stress.",
      rating: 5
    },
    {
      name: "Lakshmi R.",
      role: "Parent",
      content: "Professional, caring, and effective. AJ truly understands children and knows how to connect with them on their level.",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-16 bg-[#E4F3F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Families Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories from families who have experienced positive transformation
          </p>
        </div>

        {/* Desktop View - Auto-scrolling horizontal cards */}
        <div className="hidden md:block relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * (100 / 3)}%)` }}
          >
            {testimonials.concat(testimonials.slice(0, 2)).map((testimonial, index) => (
              <div key={index} className="w-1/3 flex-shrink-0 px-4">
                <div className="bg-gradient-to-br from-white via-blue-50 to-cyan-100 rounded-lg p-6 h-full shadow-sm border border-cyan-200">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-[#B3ECEC] fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="mt-auto">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View - Single card with dots */}
        <div className="md:hidden">
          <div className="bg-gradient-to-br from-white via-blue-50 to-cyan-50 rounded-lg p-6 shadow-sm border border-gray-100">
            <div className="flex mb-4">
              {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-[#B3ECEC] fill-current" />
              ))}
            </div>
            <p className="text-gray-700 mb-4 leading-relaxed">
              "{testimonials[currentSlide].content}"
            </p>
            <div>
              <p className="font-semibold text-gray-900">{testimonials[currentSlide].name}</p>
              <p className="text-sm text-gray-600">{testimonials[currentSlide].role}</p>
            </div>
          </div>
          
          {/* Dots indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-7 h-7 rounded-full transition-colors ${
                  currentSlide === index ? 'bg-brand' : 'bg-black'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;