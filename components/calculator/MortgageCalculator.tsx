'use client';

import { useState, useEffect } from 'react';
import { Calculator } from 'lucide-react';

interface MortgageCalculatorProps {
  onCalculate: (data: any) => void;
  initialData: any;
}

export default function MortgageCalculator({ onCalculate, initialData }: MortgageCalculatorProps) {
  const [formData, setFormData] = useState({
    homePrice: initialData.homePrice,
    downPayment: initialData.downPayment,
    downPaymentPercent: initialData.downPaymentPercent,
    interestRate: initialData.interestRate,
    loanTerm: initialData.loanTerm,
    zipCode: initialData.zipCode,
    propertyTax: initialData.propertyTax,
    homeInsurance: initialData.homeInsurance,
    hoaFees: initialData.hoaFees,
  });

  const calculateMortgage = () => {
    const loanAmount = formData.homePrice - formData.downPayment;
    const monthlyRate = formData.interestRate / 100 / 12;
    const numPayments = formData.loanTerm * 12;
    
    // Monthly principal and interest
    const monthlyPI = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                      (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    // PMI calculation (0.5% annually if down payment < 20%)
    const pmi = formData.downPayment / formData.homePrice < 0.2 ? 
               (loanAmount * 0.005 / 12) : 0;
    
    // Total monthly payment
    const monthlyPayment = monthlyPI + (formData.propertyTax / 12) + 
                          (formData.homeInsurance / 12) + (formData.hoaFees / 12) + pmi;
    
    // Total interest over life of loan
    const totalInterest = (monthlyPI * numPayments) - loanAmount;
    const totalPayment = loanAmount + totalInterest;

    const calculatedData = {
      ...formData,
      loanAmount,
      pmi,
      monthlyPayment: Math.round(monthlyPayment),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment)
    };

    onCalculate(calculatedData);
  };

  const handleInputChange = (field: string, value: number) => {
    let updatedData = { ...formData, [field]: value };
    
    // Update down payment based on percentage or vice versa
    if (field === 'homePrice' || field === 'downPaymentPercent') {
      updatedData.downPayment = Math.round((updatedData.homePrice * updatedData.downPaymentPercent) / 100);
    } else if (field === 'downPayment') {
      updatedData.downPaymentPercent = Math.round((value / updatedData.homePrice) * 100);
    }
    
    setFormData(updatedData);
  };

  useEffect(() => {
    calculateMortgage();
  }, [formData]);

  return (
    <form className="space-y-6">
      {/* Home Price */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Home Price
        </label>
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-500">$</span>
          <input
            type="number"
            value={formData.homePrice}
            onChange={(e) => handleInputChange('homePrice', parseInt(e.target.value) || 0)}
            className="input-field pl-8"
            placeholder="400,000"
          />
        </div>
      </div>

      {/* Down Payment */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Down Payment ($)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-gray-500">$</span>
            <input
              type="number"
              value={formData.downPayment}
              onChange={(e) => handleInputChange('downPayment', parseInt(e.target.value) || 0)}
              className="input-field pl-8"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Down Payment (%)
          </label>
          <div className="relative">
            <input
              type="number"
              value={formData.downPaymentPercent}
              onChange={(e) => handleInputChange('downPaymentPercent', parseInt(e.target.value) || 0)}
              className="input-field pr-8"
              min="0"
              max="100"
            />
            <span className="absolute right-3 top-3 text-gray-500">%</span>
          </div>
        </div>
      </div>

      {/* Interest Rate and Loan Term */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Interest Rate
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.01"
              value={formData.interestRate}
              onChange={(e) => handleInputChange('interestRate', parseFloat(e.target.value) || 0)}
              className="input-field pr-8"
            />
            <span className="absolute right-3 top-3 text-gray-500">%</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loan Term
          </label>
          <select
            value={formData.loanTerm}
            onChange={(e) => handleInputChange('loanTerm', parseInt(e.target.value))}
            className="input-field"
          >
            <option value={15}>15 years</option>
            <option value={20}>20 years</option>
            <option value={25}>25 years</option>
            <option value={30}>30 years</option>
          </select>
        </div>
      </div>

      {/* ZIP Code */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ZIP Code
        </label>
        <input
          type="text"
          value={formData.zipCode}
          onChange={(e) => handleInputChange('zipCode', Number(e.target.value))}
          className="input-field"
          placeholder="12345"
        />
      </div>

      {/* Property Tax */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Annual Property Tax
        </label>
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-500">$</span>
          <input
            type="number"
            value={formData.propertyTax}
            onChange={(e) => handleInputChange('propertyTax', parseInt(e.target.value) || 0)}
            className="input-field pl-8"
            placeholder="3,200"
          />
        </div>
      </div>

      {/* Home Insurance */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Annual Home Insurance
        </label>
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-500">$</span>
          <input
            type="number"
            value={formData.homeInsurance}
            onChange={(e) => handleInputChange('homeInsurance', parseInt(e.target.value) || 0)}
            className="input-field pl-8"
            placeholder="1,200"
          />
        </div>
      </div>

      {/* HOA Fees */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Monthly HOA Fees
        </label>
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-500">$</span>
          <input
            type="number"
            value={formData.hoaFees}
            onChange={(e) => handleInputChange('hoaFees', parseInt(e.target.value) || 0)}
            className="input-field pl-8"
            placeholder="0"
          />
        </div>
      </div>
    </form>
  );
}