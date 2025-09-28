import Link from 'next/link';
import { Heart, Users, BookOpen, Lightbulb } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Heart,
      title: "Counselling",
      description: "Individual therapy sessions for children dealing with anxiety, depression, behavioral issues, and emotional challenges.",
      link: "/services/counselling"
    },
    {
      icon: Users,
      title: "Coaching for Parents",
      description: "Guidance and support for parents to better understand and support their children's emotional and behavioral needs.",
      link: "/services/coaching"
    },
    {
      icon: BookOpen,
      title: "Workshops",
      description: "Interactive group sessions focusing on specific topics like emotional regulation, social skills, and coping strategies.",
      link: "/services/workshops"
    },
    {
      icon: Lightbulb,
      title: "Awareness Programs",
      description: "Educational programs for schools and communities to promote mental health awareness and early intervention.",
      link: "/services/awareness"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive psychological support tailored to meet the unique needs of every child and family
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow group">
                <div className="text-brand mb-4">
                  <IconComponent className="h-12 w-12" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <Link 
                  href={service.link}
                  className="text-brand hover:text-brand-600 font-semibold inline-flex items-center transition-colors"
                >
                  Learn More
                  <svg className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link 
            href="/services"
            className="bg-brand hover:bg-brand-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;