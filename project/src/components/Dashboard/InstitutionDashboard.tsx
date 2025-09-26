import React from 'react';
import { StatsCard } from './StatsCard';
import { 
  Users, 
  FileCheck, 
  TrendingUp, 
  Clock,
  Upload,
  Download,
  Eye
} from 'lucide-react';

export function InstitutionDashboard() {
  const statsData = [
    {
      title: 'Total Students',
      value: '4,523',
      subtitle: 'Registered records',
      icon: Users,
      trend: { value: 12, isPositive: true },
      color: 'blue' as const
    },
    {
      title: 'Certificates Verified',
      value: '2,847',
      subtitle: 'This month',
      icon: FileCheck,
      trend: { value: 28, isPositive: true },
      color: 'green' as const
    },
    {
      title: 'Success Rate',
      value: '99.6%',
      subtitle: 'Verification accuracy',
      icon: TrendingUp,
      trend: { value: 0.3, isPositive: true },
      color: 'purple' as const
    },
    {
      title: 'Avg. Response Time',
      value: '2.3s',
      subtitle: 'System performance',
      icon: Clock,
      trend: { value: -15, isPositive: true },
      color: 'yellow' as const
    }
  ];

  const recentVerifications = [
    { student: 'Rahul Kumar Singh', course: 'B.Tech CSE', grade: 'First Class', time: '2 min ago', status: 'verified' },
    { student: 'Priya Kumari', course: 'M.Sc Physics', grade: 'Distinction', time: '5 min ago', status: 'verified' },
    { student: 'Amit Sharma', course: 'BBA', grade: 'Second Class', time: '12 min ago', status: 'verified' },
    { student: 'Sunita Singh', course: 'M.A English', grade: 'First Class', time: '18 min ago', status: 'verified' },
    { student: 'Ravi Kumar', course: 'B.Sc Mathematics', grade: 'Third Class', time: '22 min ago', status: 'verified' }
  ];

  const departments = [
    { name: 'Computer Science', students: 1247, verifications: 892, pending: 23 },
    { name: 'Physics', students: 654, verifications: 445, pending: 12 },
    { name: 'Mathematics', students: 543, verifications: 389, pending: 8 },
    { name: 'English', students: 432, verifications: 298, pending: 5 },
    { name: 'Business Administration', students: 389, verifications: 267, pending: 15 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Institution Dashboard</h1>
          <p className="text-gray-600">Ranchi University - Certificate Management</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Upload className="h-4 w-4" />
            <span>Bulk Upload</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export Data</span>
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
        {/* Recent Verifications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Verifications</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1">
              <Eye className="h-4 w-4" />
              <span>View All</span>
            </button>
          </div>
          
          <div className="space-y-3">
            {recentVerifications.map((verification, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{verification.student}</p>
                  <p className="text-sm text-gray-600">{verification.course} • {verification.grade}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Verified
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{verification.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Department Overview</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700">Manage</button>
          </div>
          
          <div className="space-y-4">
            {departments.map((dept, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900">{dept.name}</h3>
                  <span className="text-sm text-gray-500">{dept.students} students</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Verified</p>
                    <p className="font-semibold text-green-600">{dept.verifications}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Pending</p>
                    <p className="font-semibold text-yellow-600">{dept.pending}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Verification Progress</span>
                    <span>{Math.round((dept.verifications / dept.students) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${(dept.verifications / dept.students) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border-2 border-dashed border-blue-300 rounded-lg text-center hover:border-blue-500 hover:bg-blue-50 transition-all">
            <Upload className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="font-medium text-blue-900">Upload Student Records</p>
            <p className="text-sm text-blue-600">Bulk CSV upload</p>
          </button>
          <button className="p-4 border-2 border-dashed border-green-300 rounded-lg text-center hover:border-green-500 hover:bg-green-50 transition-all">
            <FileCheck className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="font-medium text-green-900">Generate Certificates</p>
            <p className="text-sm text-green-600">Digital certificate creation</p>
          </button>
          <button className="p-4 border-2 border-dashed border-purple-300 rounded-lg text-center hover:border-purple-500 hover:bg-purple-50 transition-all">
            <Download className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="font-medium text-purple-900">Download Reports</p>
            <p className="text-sm text-purple-600">Analytics & insights</p>
          </button>
        </div>
      </div>
    </div>
  );
}