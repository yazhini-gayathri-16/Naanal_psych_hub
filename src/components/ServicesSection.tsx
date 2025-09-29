import Link from 'next/link';
import { Heart, Users, BookOpen, Lightbulb, ArrowUpRight } from 'lucide-react';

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
    <section className="py-16 bg-[#F8FFFF]">
      <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What do we do at Naanal
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive psychological support tailored to meet the unique needs of every child and family
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Link key={index} href={service.link} className="group">
                <div className="relative bg-[#F8FFFF] rounded-lg p-6 shadow-sm hover:shadow-lg transition-all duration-300 border-l-4 border-t-4 border-[#006666] border-r-0 border-b-0">
                  <div className="text-brand mb-4 flex justify-center">
                    <IconComponent className="h-12 w-12" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Arrow at bottom right */}
                  <div className="absolute bottom-4 right-4">
                    <div className="w-8 h-8 rounded-full bg-[#006666] flex items-center justify-center group-hover:scale-110 group-hover:rotate-45 transition-all duration-300">
                      <ArrowUpRight className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* <div className="text-center mt-12">
          <Link 
            href="/services"
            className="bg-brand hover:bg-brand-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
          >
            View All Services
          </Link>
        </div> */}
      </div>
    </section>
  );
};

export default ServicesSection;