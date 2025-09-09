'use client';

import { useState } from 'react';
import { CheckCircle, ArrowRight, Clock, Shield, Award } from 'lucide-react';
import ApplicationForm from '@/components/start/ApplicationForm';

const benefits = [
  {
    icon: Clock,
    title: '3-minute approval',
    description: 'Get pre-approved online in as little as 3 minutes'
  },
  {
    icon: Shield,
    title: 'Bank-level security',
    description: 'Your personal information is protected with 256-bit encryption'
  },
  {
    icon: Award,
    title: 'Best rates guaranteed',
    description: 'We shop with multiple lenders to get you the best rate'
  }
];

const steps = [
  {
    step: 1,
    title: 'Tell us about yourself',
    description: 'Basic information about your financial situation'
  },
  {
    step: 2,
    title: 'Property details',
    description: 'Information about the home you want to buy or refinance'
  },
  {
    step: 3,
    title: 'Review and submit',
    description: 'Review your information and get instantly pre-approved'
  }
];

export default function StartPage() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50 fade-in">
      {/* Hero Section */}
      <section className="bg-white border-b">
        <div className="container-custom py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 slide-up">
              Get pre-approved in 3 minutes
            </h1>
            <p className="text-xl text-gray-600 mb-8 slide-up">
              Start your home buying journey with a quick online application. No paperwork, no waiting.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg slide-up">
                  <benefit.icon className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">{benefit.title}</div>
                    <div className="text-sm text-gray-600">{benefit.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="bg-white border-b">
        <div className="container-custom py-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center flex-1">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                      currentStep >= step.step 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {currentStep > step.step ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        step.step
                      )}
                    </div>
                    <div className="hidden md:block">
                      <div className={`font-semibold ${
                        currentStep >= step.step ? 'text-green-600' : 'text-gray-500'
                      }`}>
                        {step.title}
                      </div>
                      <div className="text-sm text-gray-500">{step.description}</div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      currentStep > step.step ? 'bg-green-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <ApplicationForm 
              currentStep={currentStep}
              onStepChange={setCurrentStep}
            />
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white border-t section-padding">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Trusted by thousands of homebuyers</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card">
              <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Customer Rating</div>
              <div className="text-sm text-gray-500 mt-1">Based on 10,000+ reviews</div>
            </div>
            <div className="card">
              <div className="text-3xl font-bold text-green-600 mb-2">20 days</div>
              <div className="text-gray-600">Average Close Time</div>
              <div className="text-sm text-gray-500 mt-1">Industry average is 45 days</div>
            </div>
            <div className="card">
              <div className="text-3xl font-bold text-green-600 mb-2">$100B+</div>
              <div className="text-gray-600">Loans Funded</div>
              <div className="text-sm text-gray-500 mt-1">Helping families since 2014</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}