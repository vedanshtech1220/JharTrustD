import React, { useState, useCallback } from 'react';
import { Upload, FileText, X, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

interface VerificationResult {
  status: 'verified' | 'suspect' | 'fraud';
  confidence: number;
  details: {
    ocrAccuracy: number;
    templateMatch: number;
    databaseMatch: boolean;
    aiFlags: string[];
  };
  certificate: {
    studentName: string;
    rollNumber: string;
    institution: string;
    course: string;
    grade: string;
    year: number;
  };
}

export function VerificationUpload() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const simulateVerification = async () => {
    setIsProcessing(true);
    setResult(null);

    // Simulate processing steps
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock verification result
    const mockResult: VerificationResult = {
      status: Math.random() > 0.7 ? 'verified' : Math.random() > 0.5 ? 'suspect' : 'fraud',
      confidence: Math.floor(Math.random() * 40) + 60,
      details: {
        ocrAccuracy: Math.floor(Math.random() * 20) + 80,
        templateMatch: Math.floor(Math.random() * 30) + 70,
        databaseMatch: Math.random() > 0.3,
        aiFlags: Math.random() > 0.5 ? [] : ['Signature anomaly detected', 'Grade alteration possible']
      },
      certificate: {
        studentName: 'Rahul Kumar Singh',
        rollNumber: 'RTU2020CS001',
        institution: 'Ranchi University',
        course: 'Bachelor of Computer Science',
        grade: 'First Class',
        year: 2023
      }
    };

    setResult(mockResult);
    setIsProcessing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-50';
      case 'suspect': return 'text-yellow-600 bg-yellow-50';
      case 'fraud': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="h-5 w-5" />;
      case 'suspect': return <AlertTriangle className="h-5 w-5" />;
      case 'fraud': return <XCircle className="h-5 w-5" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Certificate Verification</h2>
        
        {!file ? (
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              dragActive 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Upload Certificate
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your certificate file here, or click to browse
            </p>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleChange}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
            >
              Choose File
            </label>
            <p className="text-xs text-gray-500 mt-2">
              Supports PDF, JPG, PNG (Max 10MB)
            </p>
          </div>
        ) : (
          <div className="border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">{file.name}</p>
                  <p className="text-sm text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setFile(null);
                  setResult(null);
                }}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex justify-center">
              <button
                onClick={simulateVerification}
                disabled={isProcessing}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isProcessing ? 'Processing...' : 'Verify Certificate'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Processing Status */}
      {isProcessing && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Processing Certificate</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>✓ OCR text extraction complete</p>
              <p>✓ Template matching in progress</p>
              <p>⏳ AI fraud detection analysis</p>
              <p>⏳ Database cross-verification</p>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Verification Result</h2>
          
          {/* Status Header */}
          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-medium mb-6 ${getStatusColor(result.status)}`}>
            {getStatusIcon(result.status)}
            <span className="capitalize">{result.status}</span>
            <span className="text-sm">({result.confidence}% confidence)</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Certificate Details */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Certificate Information</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Student Name:</dt>
                  <dd className="font-medium text-gray-900">{result.certificate.studentName}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Roll Number:</dt>
                  <dd className="font-medium text-gray-900">{result.certificate.rollNumber}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Institution:</dt>
                  <dd className="font-medium text-gray-900">{result.certificate.institution}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Course:</dt>
                  <dd className="font-medium text-gray-900">{result.certificate.course}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Grade:</dt>
                  <dd className="font-medium text-gray-900">{result.certificate.grade}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Year:</dt>
                  <dd className="font-medium text-gray-900">{result.certificate.year}</dd>
                </div>
              </dl>
            </div>

            {/* Technical Details */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Technical Analysis</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">OCR Accuracy</span>
                    <span className="font-medium">{result.details.ocrAccuracy}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${result.details.ocrAccuracy}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Template Match</span>
                    <span className="font-medium">{result.details.templateMatch}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${result.details.templateMatch}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600">Database Match</span>
                  <span className={`text-sm font-medium ${
                    result.details.databaseMatch ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {result.details.databaseMatch ? 'Found' : 'Not Found'}
                  </span>
                </div>

                {result.details.aiFlags.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">AI Flags:</p>
                    <ul className="space-y-1">
                      {result.details.aiFlags.map((flag, index) => (
                        <li key={index} className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded">
                          {flag}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 flex justify-center space-x-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Download Report
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              Share Result
            </button>
          </div>
        </div>
      )}
    </div>
  );
}