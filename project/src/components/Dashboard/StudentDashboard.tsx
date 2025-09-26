import React from 'react';
import { StatsCard } from './StatsCard';
import { 
  BookOpen, 
  FileCheck, 
  Eye, 
  Download,
  Share2,
  QrCode,
  Shield,
  Clock
} from 'lucide-react';

export function StudentDashboard() {
  const statsData = [
    {
      title: 'My Certificates',
      value: '8',
      subtitle: 'Stored securely',
      icon: BookOpen,
      color: 'blue' as const
    },
    {
      title: 'Verification Requests',
      value: '23',
      subtitle: 'From employers',
      icon: Eye,
      trend: { value: 12, isPositive: true },
      color: 'green' as const
    },
    {
      title: 'Security Score',
      value: '100%',
      subtitle: 'Blockchain secured',
      icon: Shield,
      color: 'purple' as const
    },
    {
      title: 'Last Verified',
      value: '2 hrs',
      subtitle: 'Ago by TechCorp',
      icon: Clock,
      color: 'yellow' as const
    }
  ];

  const certificates = [
    {
      id: '1',
      name: 'Bachelor of Computer Science',
      institution: 'Ranchi University',
      year: 2023,
      grade: 'First Class',
      status: 'verified',
      verifications: 5,
      lastVerified: '2 hours ago'
    },
    {
      id: '2',
      name: 'Higher Secondary Certificate',
      institution: 'DAV Public School',
      year: 2019,
      grade: '92.4%',
      status: 'verified',
      verifications: 12,
      lastVerified: '1 day ago'
    },
    {
      id: '3',
      name: 'Secondary School Certificate',
      institution: 'Kendriya Vidyalaya',
      year: 2017,
      grade: '95.2%',
      status: 'verified',
      verifications: 8,
      lastVerified: '3 days ago'
    }
  ];

  const recentActivity = [
    {
      type: 'verification',
      message: 'Certificate verified by TechCorp Industries',
      certificate: 'Bachelor of Computer Science',
      time: '2 hours ago',
      icon: FileCheck,
      color: 'green'
    },
    {
      type: 'share',
      message: 'QR code generated for InfoSys recruitment',
      certificate: 'Bachelor of Computer Science',
      time: '1 day ago',
      icon: QrCode,
      color: 'blue'
    },
    {
      type: 'verification',
      message: 'Certificate verified by Wipro Limited',
      certificate: 'Higher Secondary Certificate',
      time: '3 days ago',
      icon: FileCheck,
      color: 'green'
    },
    {
      type: 'upload',
      message: 'New certificate added to wallet',
      certificate: 'Bachelor of Computer Science',
      time: '1 week ago',
      icon: BookOpen,
      color: 'purple'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-gray-600">Welcome back, Priya Kumari</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <BookOpen className="h-4 w-4" />
            <span>Add Certificate</span>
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
        {/* My Certificates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">My Certificates</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700">Manage All</button>
          </div>
          
          <div className="space-y-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{cert.name}</h3>
                    <p className="text-sm text-gray-600">{cert.institution} • {cert.year}</p>
                    <p className="text-sm text-blue-600 font-medium">{cert.grade}</p>
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Verified
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <span>Verified {cert.verifications} times</span>
                  <span>Last: {cert.lastVerified}</span>
                </div>
                
                <div className="flex space-x-2">
                  <button className="flex items-center space-x-1 px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                    <QrCode className="h-3 w-3" />
                    <span>QR Code</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 text-xs bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                    <Share2 className="h-3 w-3" />
                    <span>Share</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 text-xs bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                    <Download className="h-3 w-3" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`mt-1 p-1 rounded-full bg-${activity.color}-100`}>
                  <activity.icon className={`h-3 w-3 text-${activity.color}-600`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.certificate}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Digital Wallet */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold mb-2">Digital Credential Wallet</h2>
            <p className="text-blue-100 mb-4">Your certificates are secured with blockchain technology</p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>256-bit Encryption</span>
              </div>
              <div className="flex items-center space-x-2">
                <QrCode className="h-4 w-4" />
                <span>QR Verification</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">8</p>
            <p className="text-blue-100">Certificates</p>
            <p className="text-xs text-blue-200 mt-2">100% Verified</p>
          </div>
        </div>
      </div>
    </div>
  );
}