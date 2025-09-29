import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Youtube, MessageCircle } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Terms & Conditions', href: '/terms' },
  ];

  const socialLinks = [
    { name: 'WhatsApp', href: '#', icon: MessageCircle },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'YouTube', href: '#', icon: Youtube },
  ];

  return (
    <footer className="bg-[#67AEB8] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8">
        <div className="flex items-center justify-between mt-20">
          {/* Left Section - Logo and Brand */}
          <div className="flex items-center space-x-4">
            <img 
              src="/naanal_logo.png" 
              alt="Naanal Logo" 
              className="h-12 w-auto"
            />
            
          </div>
          
          {/* Center-Left Section - Address */}
          <div className="flex items-start space-x-3">
            <MapPin className="h-5 w-5 text-white mt-1 flex-shrink-0" />
            <div>
              <p className="font-semibold text-white">NAANAL THERAPY STUDIO,</p>
              <p className="text-white text-sm leading-relaxed">
                2nd Park Street, Santhosapuram,<br />
                Medavakkam, Chennai,<br />
                Tamil Nadu, India
              </p>
            </div>
          </div>

          {/* Center Section - Contact Info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-white flex-shrink-0" />
              <p className="text-white">8887996698</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-white flex-shrink-0" />
              <a 
                href="mailto:arunajayashree@gmail.com"
                className="text-white hover:text-gray-200 transition-colors"
              >
                arunajayashree@gmail.com
              </a>
            </div>
          </div>

          {/* Center-Right Section - Links */}
          <div>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white hover:text-gray-200 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section - Social Icons */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-white hover:text-gray-200 transition-colors"
                  aria-label={social.name}
                >
                  <IconComponent className="h-5 w-5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;