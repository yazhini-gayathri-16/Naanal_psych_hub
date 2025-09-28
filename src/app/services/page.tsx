import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { Heart, Users, BookOpen, Lightbulb, Clock, Target, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services | Naanal Psych Hub - Child Psychology Services',
  description: 'Comprehensive psychological services including counselling, parent coaching, workshops, and awareness programs for children and families.',
  keywords: 'child therapy, counselling, parent coaching, workshops, mental health, Chennai',
};

export default function ServicesPage() {
  const services = [
    {
      icon: Heart,
      title: "Individual Counselling",
      description: "One-on-one therapy sessions tailored to your child's specific needs and challenges.",
      features: [
        "Anxiety and depression support",
        "Behavioral intervention",
        "Emotional regulation training",
        "Trauma-informed care"
      ],
      duration: "45-60 minutes per session",
      link: "/services/counselling"
    },
    {
      icon: Users,
      title: "Coaching for Parents",
      description: "Guidance and support for parents to better understand and support their children.",
      features: [
        "Parenting strategies",
        "Communication techniques",
        "Behavior management",
        "Family dynamics improvement"
      ],
      duration: "60 minutes per session",
      link: "/services/coaching"
    },
    {
      icon: BookOpen,
      title: "Group Workshops",
      description: "Interactive group sessions focusing on specific skills and topics.",
      features: [
        "Social skills development",
        "Emotional intelligence",
        "Peer interaction training",
        "Coping strategies"
      ],
      duration: "90 minutes per workshop",
      link: "/services/workshops"
    },
    {
      icon: Lightbulb,
      title: "Awareness Programs",
      description: "Educational programs for schools and communities about child mental health.",
      features: [
        "Mental health awareness",
        "Early intervention training",
        "Teacher workshops",
        "Community outreach"
      ],
      duration: "2-3 hours per program",
      link: "/services/awareness"
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: "Personalized Approach",
      description: "Every treatment plan is tailored to your child's unique needs and circumstances."
    },
    {
      icon: Shield,
      title: "Safe Environment",
      description: "We provide a secure, confidential space where children feel comfortable to express themselves."
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "We offer flexible appointment times to accommodate your family's schedule."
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
                Our Services
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive psychological support designed to meet the unique needs 
                of every child and family on their journey to wellness.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="text-brand">
                        <IconComponent className="h-12 w-12" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-gray-700">
                            <div className="w-2 h-2 bg-brand rounded-full mr-3 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                      <div className="text-sm text-gray-600">
                        <Clock className="h-4 w-4 inline mr-1" />
                        {service.duration}
                      </div>
                      <Link 
                        href={service.link}
                        className="bg-brand hover:bg-brand-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Benefits Section */}
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Why Choose Naanal Psych Hub?
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Our commitment to excellence ensures the best possible outcomes for your child
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {benefits.map((benefit, index) => {
                  const IconComponent = benefit.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="bg-white rounded-lg p-6 shadow-sm">
                        <div className="text-brand mb-4 flex justify-center">
                          <IconComponent className="h-12 w-12" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Process Section */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Our Process
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  A structured approach to ensure the best outcomes for your child
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Initial Assessment</h3>
                  <p className="text-gray-600">
                    Comprehensive evaluation to understand your child's needs and develop a personalized treatment plan.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Treatment Planning</h3>
                  <p className="text-gray-600">
                    Collaborative development of goals and strategies tailored to your child's specific situation.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Ongoing Support</h3>
                  <p className="text-gray-600">
                    Regular sessions with continuous monitoring and adjustment of treatment approach as needed.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-brand rounded-2xl p-8 md:p-12 text-white">
              <h2 className="text-3xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
                Take the first step towards supporting your child's emotional well-being. 
                Contact us today to schedule a consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact"
                  className="bg-white text-brand hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Book Consultation
                </Link>
                <Link 
                  href="/about"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Learn About AJ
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