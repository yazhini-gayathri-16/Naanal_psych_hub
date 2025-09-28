import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { Lightbulb, Clock, Users, CheckCircle, ArrowLeft, Building, GraduationCap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Awareness Programs | Naanal Psych Hub - Mental Health Education',
  description: 'Educational programs for schools and communities to promote mental health awareness and early intervention strategies.',
  keywords: 'mental health awareness, school programs, community education, early intervention, Chennai',
};

export default function AwarenessPage() {
  const programs = [
    {
      title: "School Mental Health Awareness",
      target: "Teachers & School Staff",
      duration: "2-3 hours",
      type: "In-person/Virtual",
      description: "Comprehensive training for educators on recognizing mental health signs and supporting student wellbeing.",
      topics: [
        "Identifying warning signs",
        "Classroom management strategies",
        "Referral processes",
        "Creating supportive environments"
      ]
    },
    {
      title: "Parent Education Seminars",
      target: "Parent Communities",
      duration: "90 minutes",
      type: "Community Centers",
      description: "Educational sessions helping parents understand child development and mental health needs.",
      topics: [
        "Child development stages",
        "Common mental health issues",
        "When to seek help",
        "Building resilience at home"
      ]
    },
    {
      title: "Workplace Wellness for Families",
      target: "Corporate Groups",
      duration: "2 hours",
      type: "Corporate Settings",
      description: "Helping working parents balance career demands while supporting their children's mental health.",
      topics: [
        "Work-life balance",
        "Managing stress as a parent",
        "Supporting children's emotional needs",
        "Creating family routines"
      ]
    },
    {
      title: "Community Health Workshops",
      target: "General Public",
      duration: "2-4 hours",
      type: "Community Events",
      description: "Raising awareness about child mental health in the broader community.",
      topics: [
        "Breaking mental health stigma",
        "Community support systems",
        "Early intervention importance",
        "Available resources"
      ]
    }
  ];

  const benefits = [
    "Increased mental health literacy",
    "Early identification of issues",
    "Reduced stigma and discrimination",
    "Better support systems",
    "Prevention-focused approach",
    "Community-wide impact",
    "Improved outcomes for children",
    "Sustainable change"
  ];

  const outcomes = [
    {
      icon: GraduationCap,
      title: "Educated Communities",
      description: "Increased awareness and understanding of child mental health across all sectors."
    },
    {
      icon: Users,
      title: "Stronger Support Networks",
      description: "Better equipped families, schools, and communities to support children's wellbeing."
    },
    {
      icon: Building,
      title: "Systemic Change",
      description: "Long-term improvements in how institutions approach child mental health."
    }
  ];

  const testimonials = [
    {
      name: "Priya M.",
      role: "School Principal",
      quote: "The awareness program transformed how our staff approaches student mental health. We now have the tools and confidence to provide better support."
    },
    {
      name: "Rajesh K.",
      role: "Parent Group Leader",
      quote: "Our parent community gained invaluable insights. The session helped us recognize signs we might have missed and take proactive steps."
    },
    {
      name: "Dr. Sarah L.",
      role: "Corporate HR Director",
      quote: "The workplace wellness session was exactly what our employees needed. It addressed the unique challenges working parents face."
    }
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
                <Lightbulb className="h-16 w-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Awareness Programs
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Educational programs designed to build mental health literacy, reduce stigma, 
                and create supportive communities for children and families.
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
                  Building Awareness, Creating Change
                </h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Mental health awareness is the foundation of early intervention and prevention. 
                    Our educational programs are designed to equip communities with the knowledge 
                    and tools needed to recognize, understand, and respond to children's mental health needs.
                  </p>
                  <p>
                    From schools and workplaces to community centers, we bring evidence-based 
                    information directly to where people are, creating lasting impact through 
                    education and empowerment.
                  </p>
                </div>
              </div>

              <div className="bg-brand-50 rounded-lg p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Program Impact</h3>
                <div className="space-y-3">
                  {benefits.slice(0, 6).map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-brand mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link 
                    href="/contact"
                    className="bg-brand hover:bg-brand-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block w-full text-center"
                  >
                    Book a Program
                  </Link>
                </div>
              </div>
            </div>

            {/* Available Programs */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Available Programs
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {programs.map((program, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {program.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {program.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-brand mr-2" />
                        {program.target}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-brand mr-2" />
                        {program.duration}
                      </div>
                      <div className="flex items-center col-span-2">
                        <Building className="h-4 w-4 text-brand mr-2" />
                        {program.type}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Key Topics:</h4>
                      <div className="space-y-1">
                        {program.topics.map((topic, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-700">
                            <div className="w-1.5 h-1.5 bg-brand rounded-full mr-2 flex-shrink-0" />
                            {topic}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Program Outcomes */}
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Program Outcomes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {outcomes.map((outcome, index) => {
                  const IconComponent = outcome.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="bg-white rounded-lg p-6 shadow-sm">
                        <div className="text-brand mb-4 flex justify-center">
                          <IconComponent className="h-12 w-12" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {outcome.title}
                        </h3>
                        <p className="text-gray-600">
                          {outcome.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Program Features */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                What Makes Our Programs Effective
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center bg-white border border-gray-200 rounded-lg p-6">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Evidence-Based</h3>
                  <p className="text-gray-600 text-sm">
                    All content is based on current research and best practices in child psychology.
                  </p>
                </div>
                <div className="text-center bg-white border border-gray-200 rounded-lg p-6">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    ★
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Interactive</h3>
                  <p className="text-gray-600 text-sm">
                    Engaging presentations with Q&A sessions, case studies, and practical exercises.
                  </p>
                </div>
                <div className="text-center bg-white border border-gray-200 rounded-lg p-6">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    📋
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Resource Rich</h3>
                  <p className="text-gray-600 text-sm">
                    Participants receive take-home materials and ongoing resource access.
                  </p>
                </div>
                <div className="text-center bg-white border border-gray-200 rounded-lg p-6">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    🎯
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Customized</h3>
                  <p className="text-gray-600 text-sm">
                    Programs are tailored to meet the specific needs of your organization or community.
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                What Participants Say
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-brand-50 rounded-lg p-6">
                    <p className="text-gray-700 mb-4 italic">
                      "{testimonial.quote}"
                    </p>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How to Book */}
            <div className="bg-brand-50 rounded-2xl p-8 md:p-12 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                How to Book a Program
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Us</h3>
                  <p className="text-gray-600 text-sm">
                    Reach out to discuss your organization's needs and goals.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Customize</h3>
                  <p className="text-gray-600 text-sm">
                    We'll tailor the program content to your specific audience and objectives.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Schedule</h3>
                  <p className="text-gray-600 text-sm">
                    Choose dates and format (in-person or virtual) that work for your group.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    4
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Deliver</h3>
                  <p className="text-gray-600 text-sm">
                    Receive an engaging, informative program with lasting impact.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-brand rounded-2xl p-8 md:p-12 text-white">
              <h2 className="text-3xl font-bold mb-4">
                Transform Your Community
              </h2>
              <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
                Invest in mental health awareness and create lasting positive change 
                in your organization or community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact"
                  className="bg-white text-brand hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Book a Program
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