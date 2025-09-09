import { PieChart, TrendingUp, Home, DollarSign } from 'lucide-react';

interface CalculatorResultsProps {
  data: any;
}

export default function CalculatorResults({ data }: CalculatorResultsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const principalAndInterest = Math.round(
    (data.loanAmount * (data.interestRate / 100 / 12) * 
     Math.pow(1 + data.interestRate / 100 / 12, data.loanTerm * 12)) / 
    (Math.pow(1 + data.interestRate / 100 / 12, data.loanTerm * 12) - 1)
  );

  const monthlyTax = Math.round(data.propertyTax / 12);
  const monthlyInsurance = Math.round(data.homeInsurance / 12);
  const monthlyHOA = Math.round(data.hoaFees);
  const monthlyPMI = Math.round(data.pmi);

  return (
    <div className="space-y-6">
      {/* Main Payment */}
      <div className="card bg-green-50 border-green-200">
        <div className="flex items-center mb-4">
          <DollarSign className="w-6 h-6 text-green-600 mr-3" />
          <h3 className="text-xl font-bold text-gray-900">Monthly Payment</h3>
        </div>
        <div className="text-4xl font-bold text-green-600 mb-2">
          {formatCurrency(data.monthlyPayment)}
        </div>
        <p className="text-gray-600">Total monthly housing payment</p>
      </div>

      {/* Payment Breakdown */}
      <div className="card">
        <div className="flex items-center mb-6">
          <PieChart className="w-6 h-6 text-gray-600 mr-3" />
          <h3 className="text-xl font-bold text-gray-900">Payment Breakdown</h3>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600">Principal & Interest</span>
            <span className="font-semibold">{formatCurrency(principalAndInterest)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600">Property Tax</span>
            <span className="font-semibold">{formatCurrency(monthlyTax)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600">Home Insurance</span>
            <span className="font-semibold">{formatCurrency(monthlyInsurance)}</span>
          </div>
          {monthlyPMI > 0 && (
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">PMI</span>
              <span className="font-semibold">{formatCurrency(monthlyPMI)}</span>
            </div>
          )}
          {monthlyHOA > 0 && (
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">HOA Fees</span>
              <span className="font-semibold">{formatCurrency(monthlyHOA)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Loan Summary */}
      <div className="card">
        <div className="flex items-center mb-6">
          <Home className="w-6 h-6 text-gray-600 mr-3" />
          <h3 className="text-xl font-bold text-gray-900">Loan Summary</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {formatCurrency(data.loanAmount)}
            </div>
            <div className="text-sm text-gray-600">Loan Amount</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {data.interestRate}%
            </div>
            <div className="text-sm text-gray-600">Interest Rate</div>
          </div>
        </div>
      </div>

      {/* Total Interest */}
      <div className="card">
        <div className="flex items-center mb-6">
          <TrendingUp className="w-6 h-6 text-gray-600 mr-3" />
          <h3 className="text-xl font-bold text-gray-900">Lifetime Costs</h3>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Total Interest Paid</span>
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(data.totalInterest)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Total Amount Paid</span>
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(data.totalPayment)}
            </span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="card bg-gradient-to-r from-green-500 to-green-600 text-white">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">Ready to get started?</h3>
          <p className="text-green-100 mb-4">
            Get pre-approved with these estimated payments
          </p>
          <button className="bg-white text-green-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-all duration-200">
            Get Pre-approved
          </button>
        </div>
      </div>
    </div>
  );
}