'use client';

import { useState, useEffect } from 'react';
import { Calculator, Home, DollarSign, TrendingUp, PieChart } from 'lucide-react';
import MortgageCalculator from '@/components/calculator/MortgageCalculator';
import CalculatorResults from '@/components/calculator/CalculatorResults';

export default function MortgageCalculatorPage() {
  const [calculatorData, setCalculatorData] = useState({
    homePrice: 400000,
    downPayment: 80000,
    downPaymentPercent: 20,
    loanAmount: 320000,
    interestRate: 6.5,
    loanTerm: 30,
    zipCode: '421005',
    propertyTax: 265,
    homeInsurance: 100,
    hoaFees: 0,
    pmi: 0,
    monthlyPayment: 0,
    totalInterest: 0,
    totalPayment: 0
  });

  const [showResults, setShowResults] = useState(false);

  const handleCalculate = (data: typeof calculatorData) => {
    setCalculatorData(data);
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 fade-in">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Calculator className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="mb-6 slide-up">
              Mortgage Calculator
            </h1>
            <p className="text-xl leading-relaxed opacity-90 slide-up">
              Get an accurate estimate of your monthly mortgage payments and see how different factors affect your costs.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Calculator Form */}
            <div className="slide-up">
              <div className="card mortgage-calculator-card">
                <div className="flex items-center mb-6">
                  <Home className="w-6 h-6 text-green-600 mr-3" />
                  <h2 className="text-2xl font-bold text-gray-900">Calculate Your Payment</h2>
                </div>
                <MortgageCalculator onCalculate={handleCalculate} initialData={calculatorData} />
              </div>
            </div>

            {/* Results */}
            <div className="slide-up">
              {showResults ? (
                <CalculatorResults data={calculatorData} />
              ) : (
                <div className="card text-center py-12">
                  <PieChart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">
                    Enter your details to see results
                  </h3>
                  <p className="text-gray-500">
                    Fill in the mortgage details on the left to calculate your monthly payment and see the breakdown.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <h2 className="text-gray-900 mb-4">Understanding Your Mortgage Payment</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Your monthly mortgage payment consists of several components. Here's what you need to know.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="card text-center">
                <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Principal & Interest</h3>
                <p className="text-gray-600">
                  The main portion of your payment that goes toward paying down your loan balance and the interest charged by your lender.
                </p>
              </div>
              
              <div className="card text-center">
                <Home className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Property Tax & Insurance</h3>
                <p className="text-gray-600">
                  Local property taxes and homeowners insurance, often collected monthly and held in an escrow account by your lender.
                </p>
              </div>
              
              <div className="card text-center">
                <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">PMI & HOA</h3>
                <p className="text-gray-600">
                  Private Mortgage Insurance (if you put down less than 20%) and Homeowners Association fees if applicable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-green-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-white mb-4">Ready to Get Pre-approved?</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Get pre-approved online in just 3 minutes and start shopping for your dream home with confidence.
          </p>
          <button className="bg-white text-green-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105">
            Get Pre-approved Now
          </button>
        </div>
      </section>
    </div>
  );
}