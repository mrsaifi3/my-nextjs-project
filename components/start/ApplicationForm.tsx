'use client';

import { useState } from 'react';
import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface ApplicationFormProps {
  currentStep: number;
  onStepChange: (step: number) => void;
}

export default function ApplicationForm({ currentStep, onStepChange }: ApplicationFormProps) {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    ssn: '',
    
    // Financial Information
    income: '',
    employmentStatus: '',
    employer: '',
    yearsEmployed: '',
    additionalIncome: '',
    
    // Property Information
    propertyType: '',
    propertyUse: '',
    purchasePrice: '',
    downPayment: '',
    propertyAddress: '',
    zipCode: '',
    
    // Loan Information
    loanPurpose: '',
    loanAmount: '',
    creditScore: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      onStepChange(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      onStepChange(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Handle form submission
    alert('Application submitted! You would be redirected to the pre-approval results.');
  };

  return (
    <div className="card">
      {currentStep === 1 && (
        <div className="fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Tell us about yourself</h2>
          
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className="input-field"
                  placeholder="John"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className="input-field"
                  placeholder="Smith"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="input-field"
                placeholder="john.smith@email.com"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="input-field"
                placeholder="5551234567"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Social Security Number *
                </label>
                <input
                  type="password"
                  value={formData.ssn}
                  onChange={(e) => handleInputChange('ssn', e.target.value)}
                  className="input-field"
                  placeholder="XXX-XX-XXXX"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Income *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    value={formData.income}
                    onChange={(e) => handleInputChange('income', e.target.value)}
                    className="input-field pl-8"
                    placeholder="75,000"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Credit Score Range
                </label>
                <select
                  value={formData.creditScore}
                  onChange={(e) => handleInputChange('creditScore', e.target.value)}
                  className="input-field"
                >
                  <option value="">Select range</option>
                  <option value="300-579">Poor (300-579)</option>
                  <option value="580-669">Fair (580-669)</option>
                  <option value="670-739">Good (670-739)</option>
                  <option value="740-799">Very Good (740-799)</option>
                  <option value="800-850">Excellent (800-850)</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex justify-end">
            <button onClick={handleNext} className="btn-primary inline-flex items-center">
              Continue
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Property details</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What are you looking to do? *
              </label>
              <select
                value={formData.loanPurpose}
                onChange={(e) => handleInputChange('loanPurpose', e.target.value)}
                className="input-field"
                required
              >
                <option value="">Select option</option>
                <option value="purchase">Buy a home</option>
                <option value="refinance">Refinance my current mortgage</option>
                <option value="cashout">Cash-out refinance</option>
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Type *
                </label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => handleInputChange('propertyType', e.target.value)}
                  className="input-field"
                  required
                >
                  <option value="">Select type</option>
                  <option value="single-family">Single Family Home</option>
                  <option value="condo">Condominium</option>
                  <option value="townhome">Townhome</option>
                  <option value="multi-family">Multi-Family</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Use *
                </label>
                <select
                  value={formData.propertyUse}
                  onChange={(e) => handleInputChange('propertyUse', e.target.value)}
                  className="input-field"
                  required
                >
                  <option value="">Select use</option>
                  <option value="primary">Primary Residence</option>
                  <option value="secondary">Secondary Home</option>
                  <option value="investment">Investment Property</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Property Address
              </label>
              <input
                type="text"
                value={formData.propertyAddress}
                onChange={(e) => handleInputChange('propertyAddress', e.target.value)}
                className="input-field"
                placeholder="123 Main St, City, State"
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ZIP Code *
                </label>
                <input
                  type="text"
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange('zipCode', e.target.value)}
                  className="input-field"
                  placeholder="12345"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Price *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    value={formData.purchasePrice}
                    onChange={(e) => handleInputChange('purchasePrice', e.target.value)}
                    className="input-field pl-8"
                    placeholder="400,000"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Down Payment *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    value={formData.downPayment}
                    onChange={(e) => handleInputChange('downPayment', e.target.value)}
                    className="input-field pl-8"
                    placeholder="80,000"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex justify-between">
            <button onClick={handlePrev} className="btn-outline inline-flex items-center">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </button>
            <button onClick={handleNext} className="btn-primary inline-flex items-center">
              Continue
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="fade-in">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Review and submit</h2>
          
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Application Summary</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Name:</span>
                  <span className="ml-2 font-medium">{formData.firstName} {formData.lastName}</span>
                </div>
                <div>
                  <span className="text-gray-600">Email:</span>
                  <span className="ml-2 font-medium">{formData.email}</span>
                </div>
                <div>
                  <span className="text-gray-600">Phone:</span>
                  <span className="ml-2 font-medium">{formData.phone}</span>
                </div>
                <div>
                  <span className="text-gray-600">Income:</span>
                  <span className="ml-2 font-medium">${formData.income?.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
                </div>
                <div>
                  <span className="text-gray-600">Loan Purpose:</span>
                  <span className="ml-2 font-medium capitalize">{formData.loanPurpose?.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-600">Property Type:</span>
                  <span className="ml-2 font-medium capitalize">{formData.propertyType?.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-600">Purchase Price:</span>
                  <span className="ml-2 font-medium">${formData.purchasePrice?.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
                </div>
                <div>
                  <span className="text-gray-600">Down Payment:</span>
                  <span className="ml-2 font-medium">${formData.downPayment?.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
                </div>
              </div>
            </div>
            
            <div className="border border-green-200 bg-green-50 rounded-lg p-6">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">You're pre-qualified!</h3>
                  <p className="text-green-700 mb-4">
                    Based on your information, you may be eligible for a loan up to{' '}
                    <span className="font-bold">
                      ${Math.round((parseInt(formData.income) || 0) * 4).toLocaleString()}
                    </span>
                  </p>
                  <div className="text-sm text-green-600">
                    • Estimated rate: 6.25% - 7.15% APR
                    • No application fees
                    • 3-minute approval process
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-sm text-gray-500">
              <p className="mb-2">
                By clicking "Submit Application", you agree to Better's{' '}
                <a href="#" className="text-green-600 hover:underline">Terms of Service</a> and{' '}
                <a href="#" className="text-green-600 hover:underline">Privacy Policy</a>.
              </p>
              <p>
                This pre-qualification is not a commitment to lend. Final loan approval is subject to 
                verification of income, assets, and property information.
              </p>
            </div>
          </div>
          
          <div className="mt-8 flex justify-between">
            <button onClick={handlePrev} className="btn-outline inline-flex items-center">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back
            </button>
            <button onClick={handleSubmit} className="btn-primary inline-flex items-center">
              <CheckCircle className="mr-2 w-4 h-4" />
              Submit Application
            </button>
          </div>
        </div>
      )}
    </div>
  );
}