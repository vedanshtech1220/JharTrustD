import React, { useState } from 'react';
import { 
  FileCheck, 
  Search, 
  Filter, 
  Download,
  Eye,
  Calendar,
  User,
  Building2,
  CheckCircle,
  AlertTriangle,
  XCircle
} from 'lucide-react';

interface VerificationRecord {
  id: string;
  candidateName: string;
  certificateType: string;
  institution: string;
  verificationDate: Date;
  status: 'verified' | 'suspect' | 'fraud';
  confidence: number;
  verifiedBy: string;
  processingTime: number; // in seconds
  flags: string[];
}

export function VerificationHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDate, setFilterDate] = useState('all');

  const verificationHistory: VerificationRecord[] = [
    {
      id: 'VER001',
      candidateName: 'Rahul Kumar Singh',
      certificateType: 'B.Tech Computer Science',
      institution: 'Ranchi University',
      verificationDate: new Date('2024-01-15T10:30:00'),
      status: 'verified',
      confidence: 98,
      verifiedBy: 'hr@techcorp.com',
      processingTime: 12,
      flags: []
    },
    {
      id: 'VER002',
      candidateName: 'Priya Kumari',
      certificateType: 'MBA Finance',
      institution: 'BIT Mesra',
      verificationDate: new Date('2024-01-15T09:15:00'),
      status: 'verified',
      confidence: 95,
      verifiedBy: 'hr@techcorp.com',
      processingTime: 8,
      flags: []
    },
    {
      id: 'VER003',
      candidateName: 'Amit Sharma',
      certificateType: 'M.Sc Physics',
      institution: 'Kolhan University',
      verificationDate: new Date('2024-01-14T16:45:00'),
      status: 'suspect',
      confidence: 72,
      verifiedBy: 'hr@techcorp.com',
      processingTime: 25,
      flags: ['Grade alteration detected', 'Signature mismatch']
    },
    {
      id: 'VER004',
      candidateName: 'Sunita Singh',
      certificateType: 'BBA',
      institution: 'Ranchi University',
      verificationDate: new Date('2024-01-14T14:20:00'),
      status: 'verified',
      confidence: 94,
      verifiedBy: 'hr@techcorp.com',
      processingTime: 15,
      flags: []
    },
    {
      id: 'VER005',
      candidateName: 'Ravi Kumar',
      certificateType: 'B.Sc Mathematics',
      institution: 'Fake University Ltd',
      verificationDate: new Date('2024-01-13T11:30:00'),
      status: 'fraud',
      confidence: 15,
      verifiedBy: 'hr@techcorp.com',
      processingTime: 5,
      flags: ['Institution not found', 'Invalid certificate format', 'Forged seal detected']
    },
    {
      id: 'VER006',
      candidateName: 'Neha Gupta',
      certificateType: 'M.Tech CSE',
      institution: 'BIT Mesra',
      verificationDate: new Date('2024-01-12T13:45:00'),
      status: 'verified',
      confidence: 97,
      verifiedBy: 'hr@techcorp.com',
      processingTime: 10,
      flags: []
    },
    {
      id: 'VER007',
      candidateName: 'Vikash Singh',
      certificateType: 'Diploma in Engineering',
      institution: 'Jharkhand Polytechnic',
      verificationDate: new Date('2024-01-11T15:20:00'),
      status: 'suspect',
      confidence: 68,
      verifiedBy: 'hr@techcorp.com',
      processingTime: 30,
      flags: ['Low OCR confidence', 'Template mismatch']
    },
    {
      id: 'VER008',
      candidateName: 'Anjali Kumari',
      certificateType: 'B.Com',
      institution: 'Ranchi University',
      verificationDate: new Date('2024-01-10T12:15:00'),
      status: 'verified',
      confidence: 92,
      verifiedBy: 'hr@techcorp.com',
      processingTime: 18,
      flags: []
    }
  ];

  const filteredHistory = verificationHistory.filter(record => {
    const matchesSearch = record.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.certificateType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.institution.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    
    let matchesDate = true;
    if (filterDate !== 'all') {
      const recordDate = record.verificationDate;
      const today = new Date();
      const daysDiff = Math.floor((today.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24));
      
      switch (filterDate) {
        case 'today':
          matchesDate = daysDiff === 0;
          break;
        case 'week':
          matchesDate = daysDiff <= 7;
          break;
        case 'month':
          matchesDate = daysDiff <= 30;
          break;
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'suspect': return 'bg-yellow-100 text-yellow-800';
      case 'fraud': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="h-4 w-4" />;
      case 'suspect': return <AlertTriangle className="h-4 w-4" />;
      case 'fraud': return <XCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const exportHistory = () => {
    const csvContent = [
      ['ID', 'Candidate', 'Certificate', 'Institution', 'Date', 'Status', 'Confidence', 'Processing Time'],
      ...filteredHistory.map(record => [
        record.id,
        record.candidateName,
        record.certificateType,
        record.institution,
        record.verificationDate.toLocaleDateString(),
        record.status,
        `${record.confidence}%`,
        `${record.processingTime}s`
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'verification_history.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Verification History</h1>
          <p className="text-gray-600">Track all certificate verification activities</p>
        </div>
        <button
          onClick={exportHistory}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>Export History</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Verifications</p>
              <p className="text-3xl font-bold text-gray-900">{verificationHistory.length}</p>
            </div>
            <FileCheck className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Verified</p>
              <p className="text-3xl font-bold text-green-600">
                {verificationHistory.filter(r => r.status === 'verified').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Suspect</p>
              <p className="text-3xl font-bold text-yellow-600">
                {verificationHistory.filter(r => r.status === 'suspect').length}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Fraud Detected</p>
              <p className="text-3xl font-bold text-red-600">
                {verificationHistory.filter(r => r.status === 'fraud').length}
              </p>
            </div>
            <XCircle className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search verifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="verified">Verified</option>
              <option value="suspect">Suspect</option>
              <option value="fraud">Fraud</option>
            </select>
            <select
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">
              Showing {filteredHistory.length} of {verificationHistory.length} records
            </span>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Candidate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Certificate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Institution
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Confidence
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredHistory.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {record.candidateName}
                        </div>
                        <div className="text-sm text-gray-500">
                          ID: {record.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{record.certificateType}</div>
                    <div className="text-sm text-gray-500">
                      Processed in {record.processingTime}s
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <Building2 className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{record.institution}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(record.status)}`}>
                      {getStatusIcon(record.status)}
                      <span className="ml-1">{record.status}</span>
                    </span>
                    {record.flags.length > 0 && (
                      <div className="mt-1">
                        <span className="text-xs text-red-600">
                          {record.flags.length} flag{record.flags.length > 1 ? 's' : ''}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            record.confidence >= 90 ? 'bg-green-600' :
                            record.confidence >= 75 ? 'bg-yellow-600' : 'bg-red-600'
                          }`}
                          style={{ width: `${record.confidence}%` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${getConfidenceColor(record.confidence)}`}>
                        {record.confidence}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Calendar className="h-4 w-4 mr-1" />
                      {record.verificationDate.toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-500">
                      {record.verificationDate.toLocaleTimeString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>View Report</span>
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