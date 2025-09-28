import type { Metadata } from 'next';
import Image from 'next/image';
import Footer from '@/components/Footer';
import { Award, Heart, Users, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About AJ | Naanal Psych Hub - Child Psychologist',
  description: 'Learn about AJ, our experienced child psychologist with 8+ years of expertise in nurturing young minds and supporting families.',
  keywords: 'child psychologist, AJ, Naanal Psych Hub, therapy, counselling, Chennai',
};

export default function AboutPage() {
  const qualifications = [
    "M.A. in Clinical Psychology",
    "Certified Child Therapist",
    "Diploma in Family Counseling",
    "Licensed Mental Health Professional"
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "We believe in treating every child with empathy, respect, and understanding."
    },
    {
      icon: Users,
      title: "Family-Centered Approach",
      description: "We work closely with families to create lasting positive change."
    },
    {
      icon: BookOpen,
      title: "Evidence-Based Practice",
      description: "Our methods are grounded in proven psychological research and techniques."
    },
    {
      icon: Award,
      title: "Professional Excellence",
      description: "Committed to the highest standards of ethical and professional practice."
    }
  ];

  return (
    <>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-16 bg-brand-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                About AJ
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Dedicated to nurturing resilience in young minds and empowering families 
                with the tools they need to thrive.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Photo */}
              <div className="order-2 lg:order-1">
                <div className="relative rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/naanal-photo.svg"
                    alt="AJ - Child Psychologist"
                    width={600}
                    height={600}
                    className="w-full h-auto object-cover"
                    priority
                  />
                  {/* Fallback */}
                  <div className="absolute inset-0 bg-brand-100 flex items-center justify-center text-brand-600">
                    <span className="text-4xl font-semibold">AJ</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Meet Your Child Psychologist
                </h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    With over 8 years of dedicated experience in child psychology, AJ has helped 
                    hundreds of children and families navigate through challenging times and build 
                    stronger, healthier relationships.
                  </p>
                  <p>
                    Specializing in childhood anxiety, behavioral issues, and developmental concerns, 
                    AJ combines evidence-based therapeutic approaches with a warm, nurturing style 
                    that puts children at ease.
                  </p>
                  <p>
                    Beyond individual therapy, AJ is passionate about empowering parents with 
                    effective strategies and building community awareness around child mental health.
                  </p>
                </div>

                {/* Qualifications */}
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Qualifications</h3>
                  <ul className="space-y-2">
                    {qualifications.map((qualification, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-brand rounded-full mr-3 flex-shrink-0" />
                        {qualification}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Mission Section */}
            <div className="bg-brand-50 rounded-2xl p-8 md:p-12 mb-16">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              </div>
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                  At Naanal Psych Hub, our mission is to create a safe, nurturing environment where 
                  children can develop emotional resilience, healthy coping mechanisms, and a positive 
                  sense of self-worth.
                </p>
                <p className="text-lg text-gray-600">
                  We believe that every child deserves to be heard, understood, and supported in their 
                  unique journey of growth and development.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  The principles that guide our practice and ensure the highest quality of care
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => {
                  const IconComponent = value.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                        <div className="text-brand mb-4 flex justify-center">
                          <IconComponent className="h-12 w-12" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {value.title}
                        </h3>
                        <p className="text-gray-600">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-gray-50 rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Take the first step towards supporting your child's emotional well-being. 
                Let's work together to build a brighter future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/contact"
                  className="bg-brand hover:bg-brand-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Book a Consultation
                </a>
                <a 
                  href="/services"
                  className="bg-white border-2 border-brand text-brand hover:bg-brand hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Explore Services
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}