import Image from 'next/image';
import { Users, Target, Award, TrendingUp } from 'lucide-react';

const values = [
  {
    icon: Users,
    title: 'Customer First',
    description: 'We put our customers at the center of everything we do, making homeownership accessible and transparent.'
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'We leverage technology to simplify the mortgage process and provide a superior experience.'
  },
  {
    icon: Award,
    title: 'Integrity',
    description: 'We operate with honesty, transparency, and accountability in all our interactions.'
  },
  {
    icon: TrendingUp,
    title: 'Excellence',
    description: 'We strive for excellence in everything we do, continuously improving our services.'
  }
];

const team = [
  {
    name: 'Vishal Garg',
    role: 'CEO & Founder',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Leading Better towards a future where homeownership is accessible to everyone.'
  },
  {
    name: 'Kevin Ryan',
    role: 'Chairman',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Bringing decades of experience in technology and finance to guide our vision.'
  },
  {
    name: 'Sarah Johnson',
    role: 'VP of Operations',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Ensuring our operations deliver exceptional experiences for every customer.'
  }
];

export default function AboutUs() {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero-gradient text-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6 slide-up">
              We're making homeownership simpler, faster, and most importantly, more accessible for everyone.
            </h1>
            <p className="text-xl leading-relaxed opacity-90 slide-up">
              Better.com is a digital mortgage lender that's transforming the home financing experience with technology, transparency, and speed.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="slide-up">
              <h2 className="text-green-600 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We believe everyone deserves a better home buying experience. That's why we've built a platform that eliminates the traditional hassles of getting a mortgage.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                From application to closing, we've digitized every step of the process to make it faster, more transparent, and less stressful for our customers.
              </p>
              <div className="mt-8">
                <button className="btn-primary">
                  Get Started Today
                </button>
              </div>
            </div>
            <div className="slide-up">
              <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Modern home"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and help us deliver exceptional experiences for our customers.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card feature-card text-center slide-up">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the experienced leaders driving Better's mission to revolutionize home financing.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center slide-up">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={96}
                    height={96}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-green-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-green-600 text-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-white mb-4">Better by the Numbers</h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Our track record speaks for itself. Here's how we've helped customers achieve their homeownership dreams.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center slide-up">
              <div className="text-4xl font-bold mb-2">$100B+</div>
              <div className="text-green-100">Loans Funded</div>
            </div>
            <div className="text-center slide-up">
              <div className="text-4xl font-bold mb-2">500K+</div>
              <div className="text-green-100">Happy Customers</div>
            </div>
            <div className="text-center slide-up">
              <div className="text-4xl font-bold mb-2">4.9</div>
              <div className="text-green-100">Customer Rating</div>
            </div>
            <div className="text-center slide-up">
              <div className="text-4xl font-bold mb-2">20 Days</div>
              <div className="text-green-100">Avg. Close Time</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}