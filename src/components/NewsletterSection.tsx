'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      setStatus('error');
      setMessage('Please enter your email address');
      return;
    }

    setStatus('loading');
    
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage('Thank you for subscribing! You\'ll receive our latest updates and mental health tips.');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section className="relative bg-[#F8FFFF] -mb-65 pb-32 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Card */}
        <div className="relative z-10 bg-white rounded-2xl shadow-md p-8 md:p-12 text-center border border-gray-200">
          <div className="mb-8">
            <h2 className="text-2xl md:text-2xl font-bold text-gray-900 mb-4">
              For the latest parental tips & news, delivered to your inbox weekly
            </h2>
            {/* Decorative line */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#68C4D1] to-transparent max-w-xs"></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#68C4D1] focus:border-[#68C4D1] focus:outline-none text-gray-900 text-md placeholder-gray-500"
                disabled={status === 'loading'}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-[#68C4D1] text-white text-md px-8 py-3 rounded-lg font-semibold hover:bg-[#5AB3C1] transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
              </button>
            </div>
          </form>

          {status !== 'idle' && (
            <div className={`mt-6 p-3 rounded-lg ${
              status === 'success' 
                ? 'bg-green-100 text-green-800' 
                : status === 'error' 
                  ? 'bg-red-100 text-red-800'
                  : 'bg-blue-100 text-blue-800'
            }`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;