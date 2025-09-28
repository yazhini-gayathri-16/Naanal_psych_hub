'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ExternalLink, Users, ArrowLeft } from 'lucide-react';

export default function CommunityPageClient() {
  useEffect(() => {
    // Redirect after 3 seconds if user doesn't click
    const timer = setTimeout(() => {
      window.location.href = process.env.NEXT_PUBLIC_COMMUNITY_LOGIN_URL || 'https://community.naanal.com/login';
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleRedirect = () => {
    window.location.href = process.env.NEXT_PUBLIC_COMMUNITY_LOGIN_URL || 'https://community.naanal.com/login';
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-brand hover:text-brand-600 transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </div>

        <div className="bg-brand-50 rounded-2xl p-8">
          <div className="text-brand mb-6 flex justify-center">
            <Users className="h-16 w-16" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Community Login
          </h1>
          
          <p className="text-gray-600 mb-8 leading-relaxed">
            You're being redirected to our community platform where you can connect with other families, 
            access resources, and participate in discussions.
          </p>

          <div className="space-y-4">
            <button
              onClick={handleRedirect}
              className="w-full bg-brand hover:bg-brand-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
            >
              <ExternalLink className="h-5 w-5 mr-2" />
              Continue to Community
            </button>
            
            <p className="text-sm text-gray-500">
              Redirecting automatically in 3 seconds...
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Need help accessing the community platform?{' '}
              <Link href="/contact" className="text-brand hover:text-brand-600 font-medium">
                Contact us
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}