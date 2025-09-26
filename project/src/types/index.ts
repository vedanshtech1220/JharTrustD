export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'employer' | 'institution' | 'government';
  avatar?: string;
  institution?: string;
  department?: string;
}

export interface Certificate {
  id: string;
  studentName: string;
  rollNumber: string;
  institution: string;
  course: string;
  grade: string;
  year: number;
  uploadedBy: string;
  uploadedAt: Date;
  verificationStatus: 'pending' | 'verified' | 'suspect' | 'fraud';
  confidenceScore: number;
  flags: string[];
  verifiedBy?: string;
  verifiedAt?: Date;
  blockchainHash?: string;
}

export interface Institution {
  id: string;
  name: string;
  code: string;
  type: 'university' | 'college' | 'institute';
  location: string;
  verified: boolean;
  totalCertificates: number;
  fraudCases: number;
  lastUpdate: Date;
}

export interface VerificationReport {
  id: string;
  certificateId: string;
  ocrAccuracy: number;
  templateMatch: number;
  signatureScore: number;
  databaseMatch: boolean;
  blockchainVerified: boolean;
  aiFlags: string[];
  overallScore: number;
  recommendation: string;
  generatedAt: Date;
}

export interface DashboardStats {
  totalVerifications: number;
  todayVerifications: number;
  fraudDetected: number;
  successRate: number;
  avgProcessingTime: number;
}