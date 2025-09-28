import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { BookOpen, Clock, Users, CheckCircle, ArrowLeft, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Workshops | Naanal Psych Hub - Group Learning Sessions',
  description: 'Interactive group workshops focusing on social skills, emotional regulation, and coping strategies for children and families.',
  keywords: 'child workshops, group therapy, social skills, emotional regulation, family workshops, Chennai',
};

export default function WorkshopsPage() {
  const workshops = [
    {
      title: "Emotional Regulation for Kids",
      ageGroup: "Ages 6-12",
      duration: "90 minutes",
      frequency: "Weekly for 6 weeks",
      description: "Help children understand and manage their emotions through fun, interactive activities.",
      skills: [
        "Identifying emotions",
        "Breathing techniques",
        "Coping strategies",
        "Self-soothing methods"
      ]
    },
    {
      title: "Social Skills Development",
      ageGroup: "Ages 8-14",
      duration: "90 minutes",
      frequency: "Weekly for 8 weeks",
      description: "Build confidence in social interactions and develop healthy peer relationships.",
      skills: [
        "Communication skills",
        "Friendship building",
        "Conflict resolution",
        "Empathy development"
      ]
    },
    {
      title: "Anxiety Management",
      ageGroup: "Ages 10-16",
      duration: "90 minutes",
      frequency: "Weekly for 6 weeks",
      description: "Learn practical techniques to manage anxiety and build resilience.",
      skills: [
        "Understanding anxiety",
        "Relaxation techniques",
        "Cognitive strategies",
        "Exposure exercises"
      ]
    },
    {
      title: "Parent-Child Communication",
      ageGroup: "Families",
      duration: "2 hours",
      frequency: "Monthly sessions",
      description: "Strengthen family bonds through improved communication and understanding.",
      skills: [
        "Active listening",
        "Expressing needs",
        "Setting boundaries",
        "Problem-solving together"
      ]
    }
  ];

  const benefits = [
    "Peer learning and support",
    "Cost-effective group setting",
    "Social interaction opportunities",
    "Shared experiences and solutions",
    "Building community connections",
    "Learning from others' perspectives",
    "Group motivation and accountability",
    "Fun and engaging format"
  ];

  const upcomingWorkshops = [
    {
      title: "Emotional Regulation for Kids",
      date: "Starting January 15, 2025",
      time: "4:00 PM - 5:30 PM",
      spots: "6 spots available"
    },
    {
      title: "Social Skills Development",
      date: "Starting February 1, 2025",
      time: "3:30 PM - 5:00 PM",
      spots: "4 spots available"
    },
    {
      title: "Parent-Child Communication",
      date: "January 28, 2025",
      time: "10:00 AM - 12:00 PM",
      spots: "8 spots available"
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
                <BookOpen className="h-16 w-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Group Workshops
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Interactive group sessions that provide children and families with practical skills, 
                peer support, and fun learning experiences in a collaborative environment.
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
                  Why Choose Group Workshops?
                </h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Group workshops offer a unique opportunity for children to learn alongside their peers 
                    in a supportive, structured environment. These sessions combine evidence-based techniques 
                    with interactive activities that make learning engaging and memorable.
                  </p>
                  <p>
                    Children often feel more comfortable sharing and practicing new skills when they realize 
                    they're not alone in their struggles. Our workshops create a sense of community while 
                    building essential life skills.
                  </p>
                </div>
              </div>

              <div className="bg-brand-50 rounded-lg p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Workshop Benefits</h3>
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
                    Register for Workshop
                  </Link>
                </div>
              </div>
            </div>

            {/* Available Workshops */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Available Workshops
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {workshops.map((workshop, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {workshop.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {workshop.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-brand mr-2" />
                        {workshop.ageGroup}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-brand mr-2" />
                        {workshop.duration}
                      </div>
                      <div className="flex items-center col-span-2">
                        <Calendar className="h-4 w-4 text-brand mr-2" />
                        {workshop.frequency}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Skills Covered:</h4>
                      <div className="grid grid-cols-2 gap-1">
                        {workshop.skills.map((skill, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-700">
                            <div className="w-1.5 h-1.5 bg-brand rounded-full mr-2 flex-shrink-0" />
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Sessions */}
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Upcoming Workshop Sessions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {upcomingWorkshops.map((workshop, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {workshop.title}
                    </h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-brand mr-2" />
                        {workshop.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-brand mr-2" />
                        {workshop.time}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-brand mr-2" />
                        {workshop.spots}
                      </div>
                    </div>
                    <button className="mt-4 bg-brand hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors w-full">
                      Register Now
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                How Our Workshops Work
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Registration</h3>
                  <p className="text-gray-600 text-sm">
                    Register for workshops that match your child's age and needs. Limited spots ensure personalized attention.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Orientation</h3>
                  <p className="text-gray-600 text-sm">
                    Meet the group and establish ground rules for a safe, supportive learning environment.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Active Learning</h3>
                  <p className="text-gray-600 text-sm">
                    Participate in interactive activities, discussions, and skill-building exercises.
                  </p>
                </div>
                <div className="text-center">
                  <div className="bg-brand text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    4
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Practice & Apply</h3>
                  <p className="text-gray-600 text-sm">
                    Take home new skills and practice with ongoing support and follow-up resources.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-brand rounded-2xl p-8 md:p-12 text-white">
              <h2 className="text-3xl font-bold mb-4">
                Join Our Learning Community
              </h2>
              <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
                Give your child the opportunity to learn, grow, and connect with peers 
                in a supportive group environment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact"
                  className="bg-white text-brand hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
                >
                  Register for Workshop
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