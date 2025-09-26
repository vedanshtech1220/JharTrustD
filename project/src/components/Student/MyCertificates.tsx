import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Plus,
  QrCode,
  Share2,
  Download,
  Eye,
  Shield,
  Calendar,
  Award,
  Building2
} from 'lucide-react';

interface StudentCertificate {
  id: string;
  name: string;
  institution: string;
  course: string;
  grade: string;
  year: number;
  issueDate: Date;
  verificationCount: number;
  lastVerified: Date;
  blockchainHash: string;
  qrCode: string;
  status: 'verified' | 'pending' | 'expired';
}

export function MyCertificates() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCertificate, setSelectedCertificate] = useState<StudentCertificate | null>(null);

  const certificates: StudentCertificate[] = [
    {
      id: 'CERT001',
      name: 'Bachelor of Computer Science',
      institution: 'Ranchi University',
      course: 'Computer Science and Engineering',
      grade: 'First Class',
      year: 2023,
      issueDate: new Date('2023-06-15'),
      verificationCount: 5,
      lastVerified: new Date('2024-01-15'),
      blockchainHash: '0x1a2b3c4d5e6f7890abcdef1234567890',
      qrCode: 'QR_CERT001_HASH',
      status: 'verified'
    },
    {
      id: 'CERT002',
      name: 'Higher Secondary Certificate',
      institution: 'DAV Public School',
      course: 'Science Stream',
      grade: '92.4%',
      year: 2019,
      issueDate: new Date('2019-05-20'),
      verificationCount: 12,
      lastVerified: new Date('2024-01-14'),
      blockchainHash: '0x2b3c4d5e6f7890abcdef1234567890ab',
      qrCode: 'QR_CERT002_HASH',
      status: 'verified'
    },
    {
      id: 'CERT003',
      name: 'Secondary School Certificate',
      institution: 'Kendriya Vidyalaya',
      course: 'General Education',
      grade: '95.2%',
      year: 2017,
      issueDate: new Date('2017-05-15'),
      verificationCount: 8,
      lastVerified: new Date('2024-01-13'),
      blockchainHash: '0x3c4d5e6f7890abcdef1234567890abcd',
      qrCode: 'QR_CERT003_HASH',
      status: 'verified'
    },
    {
      id: 'CERT004',
      name: 'Python Programming Certificate',
      institution: 'Coursera',
      course: 'Python for Everybody Specialization',
      grade: 'Completed',
      year: 2022,
      issueDate: new Date('2022-03-10'),
      verificationCount: 3,
      lastVerified: new Date('2024-01-10'),
      blockchainHash: '0x4d5e6f7890abcdef1234567890abcdef',
      qrCode: 'QR_CERT004_HASH',
      status: 'verified'
    }
  ];

  const filteredCertificates = certificates.filter(cert =>
    cert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getGradeColor = (grade: string) => {
    if (grade.includes('First') || grade.includes('Distinction') || parseFloat(grade) >= 90) {
      return 'text-green-600';
    }
    if (grade.includes('Second') || parseFloat(grade) >= 75) {
      return 'text-blue-600';
    }
    if (grade.includes('Third') || parseFloat(grade) >= 60) {
      return 'text-yellow-600';
    }
    return 'text-gray-600';
  };

  const generateQRCode = (certificate: StudentCertificate) => {
    alert(`QR Code generated for ${certificate.name}\nHash: ${certificate.blockchainHash}`);
  };

  const shareCertificate = (certificate: StudentCertificate) => {
    const shareData = {
      title: certificate.name,
      text: `Verified certificate from ${certificate.institution}`,
      url: `https://jhartrust.gov.in/verify/${certificate.id}`
    };
    
    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert('Certificate link copied to clipboard!');
    }
  };

  const downloadCertificate = (certificate: StudentCertificate) => {
    alert(`Downloading ${certificate.name} certificate...`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Certificates</h1>
          <p className="text-gray-600">Manage your digital credential wallet</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="h-4 w-4" />
          <span>Add Certificate</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Certificates</p>
              <p className="text-3xl font-bold text-gray-900">{certificates.length}</p>
            </div>
            <BookOpen className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Verifications</p>
              <p className="text-3xl font-bold text-green-600">
                {certificates.reduce((sum, cert) => sum + cert.verificationCount, 0)}
              </p>
            </div>
            <Shield className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Blockchain Secured</p>
              <p className="text-3xl font-bold text-purple-600">100%</p>
            </div>
            <Award className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Latest Year</p>
              <p className="text-3xl font-bold text-orange-600">
                {Math.max(...certificates.map(c => c.year))}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search your certificates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCertificates.map((certificate) => (
          <div key={certificate.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Certificate Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Building2 className="h-5 w-5" />
                  <span className="text-sm font-medium">{certificate.institution}</span>
                </div>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-white bg-opacity-20">
                  {certificate.year}
                </span>
              </div>
            </div>

            {/* Certificate Content */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{certificate.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{certificate.course}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Grade:</span>
                  <span className={`text-sm font-medium ${getGradeColor(certificate.grade)}`}>
                    {certificate.grade}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Verifications:</span>
                  <span className="text-sm font-medium text-gray-900">{certificate.verificationCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Last Verified:</span>
                  <span className="text-sm text-gray-500">{certificate.lastVerified.toLocaleDateString()}</span>
                </div>
              </div>

              {/* Blockchain Info */}
              <div className="bg-gray-50 p-3 rounded-lg mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">Blockchain Secured</span>
                </div>
                <p className="text-xs text-gray-600 font-mono break-all">
                  {certificate.blockchainHash}
                </p>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button
                  onClick={() => generateQRCode(certificate)}
                  className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <QrCode className="h-3 w-3" />
                  <span>QR Code</span>
                </button>
                <button
                  onClick={() => shareCertificate(certificate)}
                  className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 text-xs bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <Share2 className="h-3 w-3" />
                  <span>Share</span>
                </button>
                <button
                  onClick={() => downloadCertificate(certificate)}
                  className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 text-xs bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Download className="h-3 w-3" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCertificates.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No certificates found</h3>
          <p className="text-gray-600 mb-4">
            {searchTerm ? 'Try adjusting your search terms' : 'Start by adding your first certificate'}
          </p>
          <button className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="h-4 w-4" />
            <span>Add Certificate</span>
          </button>
        </div>
      )}
    </div>
  );
}