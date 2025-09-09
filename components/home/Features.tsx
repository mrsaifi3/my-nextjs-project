import { Clock, Shield, Calculator, HeadphonesIcon, TrendingUp, Home } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: '3-minute pre-approval',
    description: 'Get pre-approved online in as little as 3 minutes with our streamlined digital process.'
  },
  {
    icon: Shield,
    title: 'Bank-level security',
    description: 'Your personal information is protected with 256-bit encryption and secure data handling.'
  },
  {
    icon: Calculator,
    title: 'Mortgage calculator',
    description: 'Calculate your monthly payments and explore different scenarios with our advanced calculator.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Expert support',
    description: 'Get guidance from our licensed mortgage experts throughout your home buying journey.'
  },
  {
    icon: TrendingUp,
    title: 'Competitive rates',
    description: 'We shop with multiple lenders to ensure you get the best possible rate for your mortgage.'
  },
  {
    icon: Home,
    title: 'Fast closing',
    description: 'Close on your home in as little as 20 days with our efficient digital mortgage process.'
  }
];

export default function Features() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4 slide-up">
            Why choose Better?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto slide-up">
            We've reimagined the mortgage process to make homeownership faster, simpler, and more accessible than ever before.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card feature-card text-center slide-up">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}