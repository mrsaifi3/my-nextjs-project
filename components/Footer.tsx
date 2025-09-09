import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const footerNavigation = {
  solutions: [
    { name: 'Buy a home', href: '/buy' },
    { name: 'Refinance', href: '/refinance' },
    { name: 'HELOC', href: '/heloc' },
    { name: 'Mortgage Calculator', href: '/mortgage-calculator' },
  ],
  company: [
    { name: 'About Us', href: '/about-us' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
    { name: 'Contact', href: '/contact' },
  ],
  resources: [
    { name: 'Learning Center', href: '/learning' },
    { name: 'Mortgage Rates', href: '/rates' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Reviews', href: '/reviews' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Licensing', href: '/licensing' },
    { name: 'Accessibility', href: '/accessibility' },
  ],
};

const socialMedia = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom">
        <div className="py-16">
          <div className="xl:grid xl:grid-cols-3 xl:gap-8">
            <div className="xl:col-span-1">
              <Link href="/" className="text-3xl font-bold text-white">
                Better
              </Link>
              <p className="mt-4 text-gray-300 max-w-md">
                Better.com is a digital mortgage lender that's transforming the home financing experience with technology, transparency, and speed.
              </p>
              <div className="mt-6 space-y-2">
                <div className="flex items-center text-gray-300">
                  <Phone className="w-4 h-4 mr-3" />
                  <span>8444138837</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Mail className="w-4 h-4 mr-3" />
                  <span>hello@better.com</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-4 h-4 mr-3" />
                  <span>New York, NY</span>
                </div>
              </div>
            </div>
            <div className="mt-12 xl:mt-0 xl:col-span-2">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                    Solutions
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {footerNavigation.solutions.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-gray-300 hover:text-white transition-colors duration-200"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                    Company
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {footerNavigation.company.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-gray-300 hover:text-white transition-colors duration-200"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                    Resources
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {footerNavigation.resources.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-gray-300 hover:text-white transition-colors duration-200"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                    Legal
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {footerNavigation.legal.map((item) => (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          className="text-gray-300 hover:text-white transition-colors duration-200"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex space-x-6 md:order-2">
                {socialMedia.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <span className="sr-only">{item.name}</span>
                    <item.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
              <p className="mt-4 md:mt-0 md:order-1 text-gray-400">
                &copy; 2024 Better.com. All rights reserved. NMLS ID: 330511
              </p>
              <p>Project By Md Saifi</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}