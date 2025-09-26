import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Download,
  Calendar,
  Filter,
  PieChart,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';

export function Reports() {
  const [dateRange, setDateRange] = useState('month');
  const [reportType, setReportType] = useState('summary');

  const summaryStats = {
    totalVerifications: 324,
    verifiedCertificates: 298,
    suspectCertificates: 15,
    fraudDetected: 11,
    averageProcessingTime: 12.5,
    successRate: 92.0,
    costSavings: 45000,
    timesSaved: 156
  };

  const monthlyData = [
    { month: 'Jan', verifications: 45, fraud: 2, success: 95.6 },
    { month: 'Feb', verifications: 52, fraud: 1, success: 98.1 },
    { month: 'Mar', verifications: 38, fraud: 3, success: 92.1 },
    { month: 'Apr', verifications: 61, fraud: 2, success: 96.7 },
    { month: 'May', verifications: 48, fraud: 1, success: 97.9 },
    { month: 'Jun', verifications: 55, fraud: 2, success: 96.4 }
  ];

  const institutionStats = [
    { name: 'Ranchi University', verifications: 89, fraud: 2, rate: 97.8 },
    { name: 'BIT Mesra', verifications: 67, fraud: 1, rate: 98.5 },
    { name: 'Kolhan University', verifications: 45, fraud: 3, rate: 93.3 },
    { name: 'SKMU', verifications: 34, fraud: 1, rate: 97.1 },
    { name: 'Others', verifications: 89, fraud: 4, rate: 95.5 }
  ];

  const certificateTypes = [
    { type: 'Bachelor Degrees', count: 156, percentage: 48.1 },
    { type: 'Master Degrees', count: 89, percentage: 27.5 },
    { type: 'Diplomas', count: 45, percentage: 13.9 },
    { type: 'Certificates', count: 34, percentage: 10.5 }
  ];

  const fraudPatterns = [
    { pattern: 'Grade Alteration', count: 6, percentage: 54.5 },
    { pattern: 'Fake Institution', count: 3, percentage: 27.3 },
    { pattern: 'Forged Seal', count: 2, percentage: 18.2 }
  ];

  const generateReport = () => {
    const reportData = {
      summary: summaryStats,
      monthly: monthlyData,
      institutions: institutionStats,
      certificates: certificateTypes,
      fraud: fraudPatterns,
      generatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `verification_report_${dateRange}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Verification Reports</h1>
          <p className="text-gray-600">Comprehensive analytics and insights</p>
        </div>
        <div className="flex space-x-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button
            onClick={generateReport}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Verifications</p>
              <p className="text-3xl font-bold text-gray-900">{summaryStats.totalVerifications}</p>
              <p className="text-sm text-green-600 mt-1">+23% from last month</p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-3xl font-bold text-green-600">{summaryStats.successRate}%</p>
              <p className="text-sm text-green-600 mt-1">+2.1% improvement</p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Processing</p>
              <p className="text-3xl font-bold text-blue-600">{summaryStats.averageProcessingTime}s</p>
              <p className="text-sm text-green-600 mt-1">-25% faster</p>
            </div>
            <Clock className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Fraud Detected</p>
              <p className="text-3xl font-bold text-red-600">{summaryStats.fraudDetected}</p>
              <p className="text-sm text-green-600 mt-1">-8% reduction</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Monthly Verification Trends</h2>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          
          <div className="space-y-4">
            {monthlyData.map((data, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 text-center">
                    <span className="text-sm font-medium text-gray-900">{data.month}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{data.verifications} verifications</p>
                    <p className="text-xs text-red-600">{data.fraud} fraud cases</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-600">{data.success}%</p>
                  <p className="text-xs text-gray-500">success rate</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Institution Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Institution Performance</h2>
            <PieChart className="h-5 w-5 text-blue-600" />
          </div>
          
          <div className="space-y-4">
            {institutionStats.map((institution, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{institution.name}</p>
                  <p className="text-sm text-gray-600">{institution.verifications} certificates</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-600">{institution.rate}%</p>
                  <p className="text-xs text-red-600">{institution.fraud} fraud</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Certificate Types */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Certificate Types Distribution</h2>
          
          <div className="space-y-4">
            {certificateTypes.map((cert, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">{cert.type}</span>
                  <span className="text-sm text-gray-600">{cert.count} ({cert.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${cert.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fraud Patterns */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Fraud Pattern Analysis</h2>
          
          <div className="space-y-4">
            {fraudPatterns.map((pattern, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-700">{pattern.pattern}</span>
                  <span className="text-sm text-red-600">{pattern.count} cases ({pattern.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-600 h-2 rounded-full" 
                    style={{ width: `${pattern.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800">Fraud Alert</span>
            </div>
            <p className="text-sm text-yellow-700 mt-1">
              Grade alteration attempts have increased by 15% this month. Consider additional verification steps.
            </p>
          </div>
        </div>
      </div>

      {/* Cost & Time Savings */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-6 text-white">
        <h2 className="text-xl font-bold mb-4">Impact Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold">₹{summaryStats.costSavings.toLocaleString()}</p>
            <p className="text-green-100">Cost Savings</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">{summaryStats.timesSaved}h</p>
            <p className="text-green-100">Time Saved</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">{summaryStats.fraudDetected}</p>
            <p className="text-green-100">Fraud Prevented</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">{summaryStats.successRate}%</p>
            <p className="text-green-100">Accuracy Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
}