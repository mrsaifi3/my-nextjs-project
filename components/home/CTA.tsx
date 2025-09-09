import Link from 'next/link';
import { ArrowRight, Calculator } from 'lucide-react';

export default function CTA() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-gray-900 mb-6 slide-up">
            Ready to start your home buying journey?
          </h2>
          <p className="text-xl text-gray-600 mb-10 slide-up">
            Get pre-approved online in 3 minutes, or use our mortgage calculator to explore your options.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center slide-up">
            <Link href="/start" className="btn-primary inline-flex items-center justify-center">
              Get pre-approved now
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="/mortgage-calculator" className="btn-secondary inline-flex items-center justify-center">
              <Calculator className="mr-2 w-4 h-4" />
              Calculate payments
            </Link>
          </div>
          
          <div className="mt-8 text-sm text-gray-500">
            Pre-qualification available in 3 minutes. NMLS #330511. Not available in all states.
          </div>
        </div>
      </div>
    </section>
  );
}