import React from 'react';
import { StatsCard } from './StatsCard';
import { 
  Shield, 
  TrendingUp, 
  Building2, 
  AlertTriangle,
  Users,
  FileCheck,
  MapPin,
  Calendar
} from 'lucide-react';

export function GovernmentDashboard() {
  const statsData = [
    {
      title: 'Total Verifications',
      value: '12,847',
      subtitle: 'This month',
      icon: FileCheck,
      trend: { value: 23, isPositive: true },
      color: 'blue' as const
    },
    {
      title: 'Fraud Cases Detected',
      value: '247',
      subtitle: '1.9% of total',
      icon: AlertTriangle,
      trend: { value: -12, isPositive: true },
      color: 'red' as const
    },
    {
      title: 'Active Institutions',
      value: '156',
      subtitle: 'Verified partners',
      icon: Building2,
      trend: { value: 8, isPositive: true },
      color: 'green' as const
    },
    {
      title: 'System Accuracy',
      value: '94.2%',
      subtitle: 'AI detection rate',
      icon: Shield,
      trend: { value: 2.1, isPositive: true },
      color: 'purple' as const
    }
  ];

  const recentAlerts = [
    {
      type: 'high',
      message: 'Suspicious activity detected from "Fake University Ltd"',
      time: '2 hours ago',
      location: 'Ranchi'
    },
    {
      type: 'medium',
      message: 'Multiple failed verifications from same IP',
      time: '4 hours ago',
      location: 'Dhanbad'
    },
    {
      type: 'low',
      message: 'New institution pending verification',
      time: '6 hours ago',
      location: 'Jamshedpur'
    }
  ];

  const topInstitutions = [
    { name: 'Ranchi University', verifications: 2847, fraud: 12, rate: '99.6%' },
    { name: 'BIT Mesra', verifications: 1923, fraud: 3, rate: '99.8%' },
    { name: 'Kolhan University', verifications: 1456, fraud: 8, rate: '99.4%' },
    { name: 'Sido Kanhu Murmu University', verifications: 1098, fraud: 15, rate: '98.6%' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Government Dashboard</h1>
        <p className="text-gray-600">Monitor certificate verification system across Jharkhand</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Security Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Security Alerts</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
          </div>
          
          <div className="space-y-4">
            {recentAlerts.map((alert, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`mt-1 h-2 w-2 rounded-full ${
                  alert.type === 'high' ? 'bg-red-500' :
                  alert.type === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{alert.message}</p>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-xs text-gray-500 flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {alert.time}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {alert.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Institutions Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Institution Performance</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
          </div>
          
          <div className="space-y-4">
            {topInstitutions.map((institution, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Building2 className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{institution.name}</p>
                    <p className="text-xs text-gray-500">
                      {institution.verifications.toLocaleString()} verifications
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-600">{institution.rate}</p>
                  <p className="text-xs text-gray-500">{institution.fraud} fraud cases</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Geographical Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">District-wise Verification Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { district: 'Ranchi', verifications: 3247, fraud: 28, growth: 15 },
            { district: 'Dhanbad', verifications: 2156, fraud: 19, growth: 8 },
            { district: 'Jamshedpur', verifications: 1843, fraud: 12, growth: 22 },
            { district: 'Bokaro', verifications: 1456, fraud: 15, growth: -3 },
            { district: 'Deoghar', verifications: 987, fraud: 8, growth: 31 },
            { district: 'Hazaribagh', verifications: 754, fraud: 6, growth: 12 }
          ].map((district, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-gray-900">{district.district}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  district.growth >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {district.growth >= 0 ? '+' : ''}{district.growth}%
                </span>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Verifications:</span>
                  <span className="font-medium">{district.verifications.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fraud Cases:</span>
                  <span className="text-red-600 font-medium">{district.fraud}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Success Rate:</span>
                  <span className="text-green-600 font-medium">
                    {((1 - district.fraud / district.verifications) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}