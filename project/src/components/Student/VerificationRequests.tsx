import React, { useState } from 'react';
import { 
  FileCheck, 
  Search, 
  Filter,
  Eye,
  Calendar,
  Building2,
  User,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';

interface VerificationRequest {
  id: string;
  requesterName: string;
  requesterType: 'employer' | 'institution' | 'government';
  requesterEmail: string;
  certificateRequested: string;
  requestDate: Date;
  status: 'pending' | 'approved' | 'denied' | 'expired';
  purpose: string;
  expiryDate: Date;
  accessLevel: 'basic' | 'detailed' | 'full';
}

export function VerificationRequests() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const requests: VerificationRequest[] = [
    {
      id: 'REQ001',
      requesterName: 'TechCorp Industries',
      requesterType: 'employer',
      requesterEmail: 'hr@techcorp.com',
      certificateRequested: 'Bachelor of Computer Science',
      requestDate: new Date('2024-01-15T10:30:00'),
      status: 'approved',
      purpose: 'Employment verification for Software Engineer position',
      expiryDate: new Date('2024-02-15'),
      accessLevel: 'detailed'
    },
    {
      id: 'REQ002',
      requesterName: 'InfoSys Limited',
      requesterType: 'employer',
      requesterEmail: 'recruitment@infosys.com',
      certificateRequested: 'Bachelor of Computer Science',
      requestDate: new Date('2024-01-14T14:20:00'),
      status: 'pending',
      purpose: 'Background verification for campus placement',
      expiryDate: new Date('2024-02-14'),
      accessLevel: 'basic'
    },
    {
      id: 'REQ003',
      requesterName: 'IIT Dhanbad',
      requesterType: 'institution',
      requesterEmail: 'admissions@iitdhanbad.ac.in',
      certificateRequested: 'Higher Secondary Certificate',
      requestDate: new Date('2024-01-13T09:15:00'),
      status: 'approved',
      purpose: 'M.Tech admission verification',
      expiryDate: new Date('2024-03-13'),
      accessLevel: 'full'
    },
    {
      id: 'REQ004',
      requesterName: 'Wipro Technologies',
      requesterType: 'employer',
      requesterEmail: 'hr@wipro.com',
      certificateRequested: 'Bachelor of Computer Science',
      requestDate: new Date('2024-01-12T16:45:00'),
      status: 'denied',
      purpose: 'Pre-employment screening',
      expiryDate: new Date('2024-02-12'),
      accessLevel: 'detailed'
    },
    {
      id: 'REQ005',
      requesterName: 'Government of Jharkhand',
      requesterType: 'government',
      requesterEmail: 'verification@gov.jh.in',
      certificateRequested: 'All Certificates',
      requestDate: new Date('2024-01-10T11:00:00'),
      status: 'approved',
      purpose: 'Government job application verification',
      expiryDate: new Date('2024-04-10'),
      accessLevel: 'full'
    },
    {
      id: 'REQ006',
      requesterName: 'Accenture India',
      requesterType: 'employer',
      requesterEmail: 'talent@accenture.com',
      certificateRequested: 'Python Programming Certificate',
      requestDate: new Date('2024-01-08T13:30:00'),
      status: 'expired',
      purpose: 'Skill verification for project assignment',
      expiryDate: new Date('2024-01-22'),
      accessLevel: 'basic'
    }
  ];

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.requesterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.certificateRequested.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.purpose.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    const matchesType = filterType === 'all' || request.requesterType === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'denied': return 'bg-red-100 text-red-800';
      case 'expired': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'denied': return <XCircle className="h-4 w-4" />;
      case 'expired': return <XCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const getRequesterTypeColor = (type: string) => {
    switch (type) {
      case 'employer': return 'bg-blue-100 text-blue-800';
      case 'institution': return 'bg-purple-100 text-purple-800';
      case 'government': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case 'basic': return 'text-gray-600';
      case 'detailed': return 'text-blue-600';
      case 'full': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const handleRequestAction = (requestId: string, action: 'approve' | 'deny') => {
    alert(`Request ${requestId} ${action}d successfully!`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Verification Requests</h1>
        <p className="text-gray-600">Manage access requests for your certificates</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Requests</p>
              <p className="text-3xl font-bold text-gray-900">{requests.length}</p>
            </div>
            <FileCheck className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-yellow-600">
                {requests.filter(r => r.status === 'pending').length}
              </p>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Approved</p>
              <p className="text-3xl font-bold text-green-600">
                {requests.filter(r => r.status === 'approved').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-3xl font-bold text-purple-600">
                {requests.filter(r => {
                  const now = new Date();
                  const requestMonth = r.requestDate.getMonth();
                  return requestMonth === now.getMonth();
                }).length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-purple-600" />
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
                placeholder="Search requests..."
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
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="denied">Denied</option>
              <option value="expired">Expired</option>
            </select>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="employer">Employers</option>
              <option value="institution">Institutions</option>
              <option value="government">Government</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">
              Showing {filteredRequests.length} of {requests.length} requests
            </span>
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <div key={request.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="flex items-center space-x-2">
                    <Building2 className="h-5 w-5 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900">{request.requesterName}</h3>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getRequesterTypeColor(request.requesterType)}`}>
                    {request.requesterType}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(request.status)}`}>
                    {getStatusIcon(request.status)}
                    <span className="ml-1">{request.status}</span>
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Certificate Requested:</p>
                    <p className="font-medium text-gray-900">{request.certificateRequested}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Access Level:</p>
                    <p className={`font-medium capitalize ${getAccessLevelColor(request.accessLevel)}`}>
                      {request.accessLevel}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Request Date:</p>
                    <p className="font-medium text-gray-900">
                      {request.requestDate.toLocaleDateString()} at {request.requestDate.toLocaleTimeString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Expires On:</p>
                    <p className="font-medium text-gray-900">{request.expiryDate.toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Purpose:</p>
                  <p className="text-gray-900">{request.purpose}</p>
                </div>

                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <User className="h-4 w-4" />
                  <span>{request.requesterEmail}</span>
                </div>
              </div>

              <div className="flex flex-col space-y-2 ml-6">
                {request.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleRequestAction(request.id, 'approve')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleRequestAction(request.id, 'deny')}
                      className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm"
                    >
                      Deny
                    </button>
                  </>
                )}
                <button className="flex items-center space-x-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  <Eye className="h-4 w-4" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredRequests.length === 0 && (
        <div className="text-center py-12">
          <FileCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No verification requests found</h3>
          <p className="text-gray-600">
            {searchTerm || filterStatus !== 'all' || filterType !== 'all' 
              ? 'Try adjusting your search or filter criteria' 
              : 'You have no verification requests at the moment'}
          </p>
        </div>
      )}
    </div>
  );
}