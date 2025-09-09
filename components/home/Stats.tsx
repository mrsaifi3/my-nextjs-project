export default function Stats() {
  const stats = [
    { value: '$100B+', label: 'Loans funded', description: 'Total amount funded since 2014' },
    { value: '500K+', label: 'Happy customers', description: 'Homeowners who trusted Better' },
    { value: '4.9/5', label: 'Customer rating', description: 'Based on verified reviews' },
    { value: '20 days', label: 'Average close time', description: 'Industry average is 45 days' }
  ];

  return (
    <section className="section-padding bg-green-600 text-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-white mb-4 slide-up">Better by the numbers</h2>
          <p className="text-xl text-green-100 max-w-3xl mx-auto slide-up">
            Our track record speaks for itself. Here's how we've helped thousands of families achieve their homeownership dreams.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center slide-up">
              <div className="text-4xl lg:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-lg font-semibold text-green-100 mb-1">{stat.label}</div>
              <div className="text-green-200 text-sm">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}