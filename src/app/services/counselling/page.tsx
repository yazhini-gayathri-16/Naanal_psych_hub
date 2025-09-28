import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { Heart, Clock, Users, CheckCircle, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Individual Counselling | Naanal Psych Hub - Child Therapy Services',
  description: 'Professional individual counselling services for children dealing with anxiety, depression, behavioral issues, and emotional challenges.',
  keywords: 'child counselling, individual therapy, anxiety treatment, behavioral intervention, Chennai',
};

export default function CounsellingPage() {
  const approaches = [
    {
      title: "Cognitive Behavioral Therapy (CBT)",
      description: "Helping children identify and change negative thought patterns and behaviors."
    },
    {
      title: "Play Therapy",
      description: "Using play as a natural medium for children to express emotions and work through challenges."
    },
    {
      title: "Mindfulness Techniques",
      description: "Teaching children to manage anxiety and stress through mindfulness and relaxation exercises."
    },
    {
      title: "Family Systems Approach",
      description: "Involving family members to create a supportive environment for lasting change."
    }
  ];

  const conditions = [
    "Anxiety and panic disorders",
    "Depression and mood disorders",
    "Attention and hyperactivity issues",
    "Behavioral problems",
    "Social difficulties",
    "Trauma and PTSD",
    "Self-esteem issues",
    "Academic stress",
    "Emotional regulation challenges",
    "Grief and loss"
  ];

  const benefits = [
    "Improved emotional regulation",
    "Better coping strategies",
    "Enhanced self-confidence",
    "Improved relationships",
    "Academic performance boost",
    "Reduced anxiety and stress",
    "Better communication skills",
    "Increased resilience"
  ];

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-16 bg-brand-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <Link 
                href="/services" 
                className="inline-flex items-center text-brand hover:text-brand-600 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Services
              </Link>
            </div>
            
            <div className="text-center mb-12">
              <div className="text-brand mb-6 flex justify-center">
                <Heart className="h-16 w-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Individual Counselling
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Personalized therapy sessions designed to help your child overcome challenges 
                and develop healthy coping mechanisms in a safe, supportive environment.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  What is Individual Counselling?
                </h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Individual counselling provides one-on-one therapeutic support tailored specifically 
                    to your child's unique needs, personality, and circumstances. Our sessions create 
                    a safe space where children can explore their feelings, learn new skills, and 
                    develop healthier ways of thinking and behaving.
                  </p>
                  <p>
                    Using age-appropriate techniques and evidence-based approaches, we help children 
                    build emotional resilience, improve self-esteem, and develop effective coping 
                    strategies that serve them throughout their lives.
                  </p>
                </div>
              </div>

              <div className="bg-brand-50 rounded-lg p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Session Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-brand mr-3" />
                    <span className="text-gray-700">45-60 minutes per session</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-brand mr-3" />
                    <span className="text-gray-700">Ages 5-18 years</span>
                  </div>
                  <div className="flex items-center">
                    <Heart className="h-5 w-5 text-brand mr-3" />
                    <span className="text-gray-700">Confidential & safe environment</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Link 
                    href="/contact"
                    className="bg-brand hover:bg-brand-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block w-full text-center"
                  >
                    Book a Session
                  </Link>
                </div>
              </div>
            </div>

            {/* Therapeutic Approaches */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Our Therapeutic Approaches
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {approaches.map((approach, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {approach.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {approach.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Conditions We Treat */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Conditions We Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {conditions.map((condition, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-brand mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{condition}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Expected Benefits
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Process */}
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                The Counselling Process
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Initial Assessment</h3>
                  <p className="text-gray-600 text-sm">
                    Comprehensive evaluation to understand your child's needs and establish rapport.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Goal Setting</h3>
                  <p className="text-gray-600 text-sm">
                    Collaborative development of specific, achievable goals for therapy.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Active Therapy</h3>
                  <p className="text-gray-600 text-sm">
                    Regular sessions using evidence-based techniques tailored to your child.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    4
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Progress Review</h3>
                  <p className="text-gray-600 text-sm">
                    Regular assessment of progress and adjustment of treatment approach.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-brand rounded-2xl p-8 md:p-12 text-white">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Support Your Child?
              </h2>
              <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
                Take the first step towards helping your child build emotional resilience 
                and develop healthy coping strategies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact"
                  className="bg-white text-brand hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Schedule Consultation
                </Link>
                <Link 
                  href="/services"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  View All Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}