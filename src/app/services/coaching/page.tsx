import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { Users, Clock, Target, CheckCircle, ArrowLeft, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Coaching for Parents | Naanal Psych Hub - Parent Support Services',
  description: 'Professional parent coaching services to help you better understand and support your child\'s emotional and behavioral needs.',
  keywords: 'parent coaching, parenting support, family therapy, child behavior, parenting strategies, Chennai',
};

export default function CoachingPage() {
  const focusAreas = [
    {
      title: "Communication Strategies",
      description: "Learn effective ways to communicate with your child that build trust and understanding."
    },
    {
      title: "Behavior Management",
      description: "Develop practical techniques for addressing challenging behaviors and promoting positive ones."
    },
    {
      title: "Emotional Support",
      description: "Understand how to recognize and respond to your child's emotional needs appropriately."
    },
    {
      title: "Setting Boundaries",
      description: "Learn to establish healthy boundaries that provide structure while respecting your child's autonomy."
    }
  ];

  const topics = [
    "Understanding child development stages",
    "Effective discipline strategies",
    "Building emotional intelligence",
    "Managing tantrums and meltdowns",
    "Fostering independence",
    "Dealing with sibling rivalry",
    "Supporting anxious children",
    "Homework and academic support",
    "Technology and screen time management",
    "Preparing for life transitions"
  ];

  const benefits = [
    "Improved parent-child relationship",
    "Increased confidence in parenting",
    "Better understanding of child behavior",
    "Reduced family stress and conflict",
    "Enhanced communication skills",
    "Effective problem-solving strategies",
    "Stronger family bonds",
    "Long-term positive outcomes"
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
                <Users className="h-16 w-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Coaching for Parents
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Empowering parents with the knowledge, skills, and confidence needed to 
                support their children's emotional and behavioral development effectively.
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
                  Why Parent Coaching?
                </h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Parenting is one of the most rewarding yet challenging experiences in life. 
                    Every child is unique, and what works for one family may not work for another. 
                    Parent coaching provides you with personalized strategies and support to navigate 
                    the complexities of raising emotionally healthy children.
                  </p>
                  <p>
                    Our coaching sessions focus on understanding your child's individual needs, 
                    improving family dynamics, and building your confidence as a parent. We work 
                    collaboratively to develop practical solutions that fit your family's values and lifestyle.
                  </p>
                </div>
              </div>

              <div className="bg-brand-50 rounded-lg p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Session Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-brand mr-3" />
                    <span className="text-gray-700">60 minutes per session</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-brand mr-3" />
                    <span className="text-gray-700">Individual or couple sessions</span>
                  </div>
                  <div className="flex items-center">
                    <Target className="h-5 w-5 text-brand mr-3" />
                    <span className="text-gray-700">Customized action plans</span>
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="h-5 w-5 text-brand mr-3" />
                    <span className="text-gray-700">Take-home resources</span>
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

            {/* Focus Areas */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Key Focus Areas
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {focusAreas.map((area, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Topics and Benefits */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Topics We Cover
                </h2>
                <div className="space-y-3">
                  {topics.map((topic, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-brand mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                  Benefits You'll Experience
                </h2>
                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Approach */}
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Our Coaching Approach
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Assessment & Understanding</h3>
                  <p className="text-gray-600">
                    We begin by understanding your family dynamics, challenges, and goals through 
                    detailed discussions and assessments.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Strategy Development</h3>
                  <p className="text-gray-600">
                    Together, we develop personalized strategies and action plans that align with 
                    your family's values and lifestyle.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Implementation & Support</h3>
                  <p className="text-gray-600">
                    We provide ongoing support as you implement new strategies, with regular 
                    check-ins and adjustments as needed.
                  </p>
                </div>
              </div>
            </div>

            {/* Who Can Benefit */}
            <div className="bg-brand-50 rounded-2xl p-8 md:p-12 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Who Can Benefit from Parent Coaching?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">New Parents</h3>
                  <p className="text-gray-600 text-sm">
                    Building confidence and skills for the parenting journey ahead.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Parents of Challenging Children</h3>
                  <p className="text-gray-600 text-sm">
                    Strategies for managing difficult behaviors and building cooperation.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Divorced/Separated Parents</h3>
                  <p className="text-gray-600 text-sm">
                    Co-parenting strategies and supporting children through transitions.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Blended Families</h3>
                  <p className="text-gray-600 text-sm">
                    Navigating the unique challenges of bringing families together.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Parents of Anxious Children</h3>
                  <p className="text-gray-600 text-sm">
                    Supporting children with anxiety while managing your own concerns.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 text-center">
                  <h3 className="font-semibold text-gray-900 mb-2">Any Parent Seeking Growth</h3>
                  <p className="text-gray-600 text-sm">
                    Enhancing parenting skills and family relationships.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-brand rounded-2xl p-8 md:p-12 text-white">
              <h2 className="text-3xl font-bold mb-4">
                Invest in Your Family's Future
              </h2>
              <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
                Gain the confidence and skills you need to support your child's growth 
                and strengthen your family relationships.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact"
                  className="bg-white text-brand hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Start Your Coaching Journey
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