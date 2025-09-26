import React from 'react';
import { 
  AlertTriangle, 
  TrendingUp, 
  MapPin, 
  Calendar,
  Shield,
  Users,
  FileX,
  Eye
} from 'lucide-react';

export function FraudAnalytics() {
  const fraudStats = [
    {
      title: 'Total Fraud Cases',
      value: '1,247',
      subtitle: 'This year',
      icon: AlertTriangle,
      trend: { value: -15, isPositive: true },
      color: 'red' as const
    },
    {
      title: 'Detection Rate',
      value: '94.2%',
      subtitle: 'AI accuracy',
      icon: Shield,
      trend: { value: 3.1, isPositive: true },
      color: 'green' as const
    },
    {
      title: 'Avg. Detection Time',
      value: '12s',
      subtitle: 'Per certificate',
      icon: TrendingUp,
      trend: { value: -25, isPositive: true },
      color: 'blue' as const
    },
    {
      title: 'Prevented Losses',
      value: '₹2.4Cr',
      subtitle: 'Estimated value',
      icon: FileX,
      trend: { value: 18, isPositive: true },
      color: 'purple' as const
    }
  ];

  const fraudPatterns = [
    {
      type: 'Grade Alteration',
      cases: 456,
      percentage: 36.6,
      trend: 'increasing',
      description: 'Modified marks and grades'
    },
    {
      type: 'Fake Institutions',
      cases: 234,
      percentage: 18.8,
      trend: 'decreasing',
      description: 'Non-existent colleges/universities'
    },
    {
      type: 'Forged Seals',
      cases: 198,
      percentage: 15.9,
      trend: 'stable',
      description: 'Tampered official seals'
    },
    {
      type: 'Identity Fraud',
      cases: 167,
      percentage: 13.4,
      trend: 'increasing',
      description: 'Wrong student information'
    },
    {
      type: 'Date Manipulation',
      cases: 123,
      percentage: 9.9,
      trend: 'decreasing',
      description: 'Altered graduation dates'
    },
    {
      type: 'Other',
      cases: 69,
      percentage: 5.5,
      trend: 'stable',
      description: 'Miscellaneous fraud types'
    }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'high',
      title: 'Mass Fraud Detection',
      description: 'Multiple certificates from "Elite Business School" flagged as fraudulent',
      location: 'Ranchi',
      time: '2 hours ago',
      affectedCount: 23
    },
    {
      id: 2,
      type: 'medium',
      title: 'Grade Alteration Pattern',
      description: 'Suspicious grade modifications detected in engineering certificates',
      location: 'Dhanbad',
      time: '4 hours ago',
      affectedCount: 8
    },
    {
      id: 3,
      type: 'high',
      title: 'Fake Institution Alert',
      description: 'New fraudulent institution "Jharkhand Tech University" identified',
      location: 'Jamshedpur',
      time: '6 hours ago',
      affectedCount: 15
    },
    {
      id: 4,
      type: 'low',
      title: 'Seal Forgery Detected',
      description: 'Tampered university seal found in multiple certificates',
      location: 'Bokaro',
      time: '8 hours ago',
      affectedCount: 5
    }
  ];

  const districtData = [
    { district: 'Ranchi', cases: 342, population: 2914253, rate: 0.012 },
    { district: 'Dhanbad', cases: 198, population: 2684487, rate: 0.007 },
    { district: 'Jamshedpur', cases: 156, population: 1338114, rate: 0.012 },
    { district: 'Bokaro', cases: 134, population: 2062330, rate: 0.006 },
    { district: 'Deoghar', cases: 89, population: 1492073, rate: 0.006 },
    { district: 'Hazaribagh', cases: 76, population: 1734495, rate: 0.004 }
  ];

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'increasing': return 'text-red-600';
      case 'decreasing': return 'text-green-600';
      case 'stable': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Fraud Analytics</h1>
        <p className="text-gray-600">Monitor and analyze academic fraud patterns across Jharkhand</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {fraudStats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                {stat.subtitle && (
                  <p className="text-sm text-gray-500 mt-1">{stat.subtitle}</p>
                )}
                {stat.trend && (
                  <div className={`flex items-center mt-2 text-sm ${
                    stat.trend.isPositive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span className="font-medium">
                      {stat.trend.isPositive ? '+' : ''}{stat.trend.value}%
                    </span>
                    <span className="text-gray-500 ml-1">vs last month</span>
                  </div>
                )}
              </div>
              <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Fraud Patterns */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Fraud Pattern Analysis</h2>
          <div className="space-y-4">
            {fraudPatterns.map((pattern, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{pattern.type}</h3>
                    <span className={`text-sm font-medium ${getTrendColor(pattern.trend)}`}>
                      {pattern.trend}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{pattern.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{pattern.cases} cases</span>
                    <span className="text-sm font-medium text-gray-900">{pattern.percentage}%</span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-red-600 h-2 rounded-full" 
                      style={{ width: `${pattern.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Security Alerts</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1">
              <Eye className="h-4 w-4" />
              <span>View All</span>
            </button>
          </div>
          
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className={`border rounded-lg p-4 ${getAlertColor(alert.type)}`}>
                <div className="flex items-start space-x-3">
                  <div className={`mt-1 h-3 w-3 rounded-full ${getAlertIcon(alert.type)}`}></div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900">{alert.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-xs text-gray-500 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {alert.location}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {alert.time}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {alert.affectedCount} affected
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* District-wise Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">District-wise Fraud Distribution</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {districtData.map((district, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-900">{district.district}</h3>
                <span className="text-sm text-red-600 font-medium">
                  {(district.rate * 100).toFixed(3)}%
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Fraud Cases:</span>
                  <span className="font-medium text-red-600">{district.cases}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Population:</span>
                  <span className="font-medium">{district.population.toLocaleString()}</span>
                </div>
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-red-600 h-2 rounded-full" 
                      style={{ width: `${Math.min(district.rate * 8000, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}