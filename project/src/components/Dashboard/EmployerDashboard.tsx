import React from 'react';
import { VerificationUpload } from '../Certificate/VerificationUpload';
import { StatsCard } from './StatsCard';
import { 
  FileCheck, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  Download,
  Eye
} from 'lucide-react';

export function EmployerDashboard() {
  const statsData = [
    {
      title: 'Total Verifications',
      value: '324',
      subtitle: 'This month',
      icon: FileCheck,
      trend: { value: 18, isPositive: true },
      color: 'blue' as const
    },
    {
      title: 'Processing Time',
      value: '12s',
      subtitle: 'Average verification',
      icon: Clock,
      trend: { value: -25, isPositive: true },
      color: 'green' as const
    },
    {
      title: 'Success Rate',
      value: '96.8%',
      subtitle: 'Valid certificates',
      icon: TrendingUp,
      trend: { value: 2.1, isPositive: true },
      color: 'purple' as const
    },
    {
      title: 'Fraud Detected',
      value: '11',
      subtitle: '3.2% of submissions',
      icon: AlertTriangle,
      trend: { value: -8, isPositive: true },
      color: 'red' as const
    }
  ];

  const recentVerifications = [
    {
      candidate: 'Rahul Kumar Singh',
      certificate: 'B.Tech Computer Science',
      institution: 'Ranchi University',
      status: 'verified',
      confidence: 98,
      date: '2024-01-15',
      time: '2 min ago'
    },
    {
      candidate: 'Priya Kumari',
      certificate: 'MBA Finance',
      institution: 'BIT Mesra',
      status: 'verified',
      confidence: 95,
      date: '2024-01-15',
      time: '15 min ago'
    },
    {
      candidate: 'Amit Sharma',
      certificate: 'M.Sc Physics',
      institution: 'Kolhan University',
      status: 'suspect',
      confidence: 72,
      date: '2024-01-14',
      time: '1 hour ago'
    },
    {
      candidate: 'Sunita Singh',
      certificate: 'BBA',
      institution: 'Ranchi University',
      status: 'verified',
      confidence: 94,
      date: '2024-01-14',
      time: '2 hours ago'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'suspect': return 'bg-yellow-100 text-yellow-800';
      case 'fraud': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Verification Dashboard</h1>
          <p className="text-gray-600">TechCorp Industries - HR Department</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export History</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="lg:col-span-2">
          <VerificationUpload />
        </div>
      </div>

      {/* Verification History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Recent Verifications</h2>
          <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1">
            <Eye className="h-4 w-4" />
            <span>View All History</span>
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Candidate</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Certificate</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Institution</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Confidence</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentVerifications.map((verification, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-900">{verification.candidate}</p>
                      <p className="text-sm text-gray-500">{verification.date}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-900">{verification.certificate}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-900">{verification.institution}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(verification.status)}`}>
                      {verification.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            verification.confidence >= 90 ? 'bg-green-600' :
                            verification.confidence >= 75 ? 'bg-yellow-600' : 'bg-red-600'
                          }`}
                          style={{ width: `${verification.confidence}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-700">{verification.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-500">{verification.time}</p>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View Report
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}