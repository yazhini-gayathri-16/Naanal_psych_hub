'use client';

import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useEffect, useState } from 'react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger the animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  return (
    <section className="relative h-screen flex items-center justify-center text-white">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/hero-bg.png')`
        }}
      />
      
      {/* Fallback background if image doesn't load */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-600 to-brand-800" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className={`text-5xl md:text-7xl font-bold mb-6 leading-tight transform transition-all duration-2000 ease-out ${
          isVisible 
            ? 'opacity-100 scale-100 blur-0' 
            : 'opacity-0 scale-95 blur-sm'
        }`}>
          Nurturing Resilience in
          <br />
          Young Minds
        </h1>
        <p className={`text-xl md:text-2xl mb-8 opacity-90`}>
          Empowering children and families through compassionate psychological support
        </p>
        <div className={`flex flex-col sm:flex-row gap-4 justify-center`}>
          <Link 
            href="/services"
            className="bg-brand hover:bg-brand-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-block"
          >
            Explore Our Services
          </Link>
          <Link 
            href="/contact"
            className="bg-transparent border-2 border-white hover:bg-white hover:text-brand text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-block"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
      
      {/* Social Icons - Bottom Right Horizontal */}
      <div className="absolute bottom-8 right-8 z-20">
        <div className="flex space-x-3">
          <Link 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-transparent border border-white/30 hover:border-white/50 p-2.5 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          >
            <Facebook className="h-7 w-7 text-white" />
          </Link>
          <Link 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-transparent border border-white/30 hover:border-white/50 p-2.5 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          >
            <Instagram className="h-7 w-7 text-white" />
          </Link>
          <Link 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-transparent border border-white/30 hover:border-white/50 p-2.5 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          >
            <Linkedin className="h-7 w-7 text-white" />
          </Link>
          <Link 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-transparent border border-white/30 hover:border-white/50 p-2.5 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          >
            <Youtube className="h-7 w-7 text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;