import Image from 'next/image';
import Link from 'next/link';

const AboutSection = () => {
  return (
    <section className="py-16 bg-[#F8FFFF]">
      <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-1 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About Naanal Psych Hub
            </h2>
            <div className="space-y-4 text-sm text-lg text-gray-700 leading-relaxed">
              <p>
                At Naanal Psych Hub, we believe every child deserves a safe space to grow, 
                learn, and thrive. Founded by AJ, a dedicated child psychologist with over 
                8 years of experience, our practice specializes in nurturing young minds 
                and supporting families through their journey.
              </p>
              <p>
                Our approach combines evidence-based therapeutic techniques with compassionate 
                care, creating an environment where children feel heard, understood, and 
                empowered to overcome challenges.
              </p>
              <p>
                We work closely with parents and caregivers, providing them with the tools 
                and strategies needed to support their children's emotional and psychological 
                well-being at home.
              </p>
            </div>
            <div className="mt-8">
              <Link 
                href="/about"
                className="bg-brand hover:bg-brand-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block"
              >
                Learn More About AJ
              </Link>
            </div>
          </div>

          {/* Photo */}
          <div className="order-2 lg:order-2">
            <div className="relative rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/naanal-photo.svg"
                alt="AJ - Child Psychologist at Naanal Psych Hub"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                priority
              />
              {/* Fallback background if image doesn't load */}
              <div className="absolute inset-0 bg-brand-100 flex items-center justify-center text-brand-600">
                <span className="text-2xl font-semibold">AJ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;