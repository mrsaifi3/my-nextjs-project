import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';

const features = [
  'Digital mortgage process',
  '3-minute pre-approval',
  'Competitive rates',
  'Expert support'
];

export default function Hero() {
  return (
    <section className="hero-gradient text-white overflow-hidden">
      <div className="container-custom section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="slide-up">
            <div className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white bg-opacity-20 text-white">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                Rates from 6.25% APR
              </span>
            </div>
            <h1 className="mb-6 leading-tight">
              The digital mortgage lender that has your back
            </h1>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Get approved to buy a home or refinance your mortgage online in as little as 3 minutes. No paperwork, no waiting in line.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center text-green-100">
                  <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link 
                href="/start" 
                className="btn-primary bg-white text-green-600 hover:bg-gray-100 inline-flex items-center justify-center"
              >
                Get started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <button className="btn-secondary border-white text-white hover:bg-white hover:text-green-600 inline-flex items-center justify-center">
                <Play className="mr-2 w-4 h-4" />
                Watch how it works
              </button>
            </div>
            
            <div className="text-sm text-green-100">
              Pre-qualification available in 3 minutes. NMLS #330511
            </div>
          </div>
          
          <div className="relative slide-up">
            <div className="relative z-10">
              <Image
                src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern home exterior"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl object-cover w-full h-96 lg:h-[500px]"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-20 h-20 bg-white bg-opacity-20 rounded-full backdrop-blur-sm"></div>
            <div className="absolute bottom-8 left-8 w-12 h-12 bg-green-400 rounded-full opacity-80"></div>
          </div>
        </div>
      </div>
      
      {/* Wave separator */}
      <div className="relative">
        <svg
          className="absolute bottom-0 w-full h-24 text-white"
          preserveAspectRatio="none"
          viewBox="0 0 1440 74"
          fill="currentColor"
        >
          <path d="M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
}