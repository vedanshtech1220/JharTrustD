import React, { useState, useCallback } from 'react';
import { 
  Upload, 
  FileText, 
  X, 
  CheckCircle, 
  AlertTriangle,
  Download,
  Eye,
  RefreshCw
} from 'lucide-react';

interface UploadResult {
  total: number;
  successful: number;
  failed: number;
  errors: Array<{
    row: number;
    field: string;
    message: string;
  }>;
}

export function BulkUpload() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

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
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'text/csv' || droppedFile.name.endsWith('.csv')) {
        setFile(droppedFile);
      } else {
        alert('Please upload a CSV file only.');
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'text/csv' || selectedFile.name.endsWith('.csv')) {
        setFile(selectedFile);
      } else {
        alert('Please upload a CSV file only.');
      }
    }
  };

  const simulateUpload = async () => {
    setIsProcessing(true);
    setUploadResult(null);
    setUploadProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setUploadProgress(100);
    
    // Mock upload result
    const mockResult: UploadResult = {
      total: 150,
      successful: 142,
      failed: 8,
      errors: [
        { row: 15, field: 'rollNumber', message: 'Duplicate roll number found' },
        { row: 23, field: 'grade', message: 'Invalid grade format' },
        { row: 45, field: 'course', message: 'Course code not recognized' },
        { row: 67, field: 'studentName', message: 'Name field cannot be empty' },
        { row: 89, field: 'year', message: 'Invalid graduation year' },
        { row: 102, field: 'rollNumber', message: 'Roll number format incorrect' },
        { row: 134, field: 'grade', message: 'Grade value out of range' },
        { row: 148, field: 'course', message: 'Course duration mismatch' }
      ]
    };

    setUploadResult(mockResult);
    setIsProcessing(false);
  };

  const downloadTemplate = () => {
    // Create CSV template
    const csvContent = `studentName,rollNumber,course,grade,year,issueDate
John Doe,RTU2023CS001,Bachelor of Computer Science,First Class,2023,2023-06-15
Jane Smith,RTU2023PH002,Master of Science in Physics,Distinction,2023,2023-06-15
Mike Johnson,RTU2023BBA003,Bachelor of Business Administration,Second Class,2023,2023-06-15`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'certificate_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bulk Upload</h1>
          <p className="text-gray-600">Upload multiple certificate records using CSV format</p>
        </div>
        <button
          onClick={downloadTemplate}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>Download Template</span>
        </button>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-medium text-blue-900 mb-4">Upload Instructions</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Required Fields:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Student Name (Full name)</li>
              <li>• Roll Number (Unique identifier)</li>
              <li>• Course (Full course name)</li>
              <li>• Grade (First Class, Second Class, etc.)</li>
              <li>• Year (Graduation year)</li>
              <li>• Issue Date (YYYY-MM-DD format)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-blue-800 mb-2">File Requirements:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• CSV format only</li>
              <li>• Maximum 1000 records per file</li>
              <li>• File size limit: 5MB</li>
              <li>• UTF-8 encoding recommended</li>
              <li>• First row should contain headers</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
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
              Upload CSV File
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your CSV file here, or click to browse
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={handleChange}
              className="hidden"
              id="csv-upload"
            />
            <label
              htmlFor="csv-upload"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
            >
              Choose CSV File
            </label>
            <p className="text-xs text-gray-500 mt-2">
              Only CSV files are supported (Max 5MB)
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-500">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setFile(null);
                    setUploadResult(null);
                    setUploadProgress(0);
                  }}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {!isProcessing && !uploadResult && (
                <div className="mt-4 flex justify-center">
                  <button
                    onClick={simulateUpload}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Process Upload
                  </button>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            {isProcessing && (
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="text-center mb-4">
                  <RefreshCw className="h-8 w-8 text-blue-600 mx-auto mb-2 animate-spin" />
                  <h3 className="text-lg font-medium text-gray-900">Processing Upload</h3>
                  <p className="text-gray-600">Validating and importing certificate records...</p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-600 h-3 rounded-full transition-all duration-300" 
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-center text-sm text-gray-600 mt-2">{uploadProgress}% Complete</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Upload Results */}
      {uploadResult && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Upload Results</h2>
          
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">Total Records</p>
                  <p className="text-2xl font-bold text-blue-900">{uploadResult.total}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Successful</p>
                  <p className="text-2xl font-bold text-green-900">{uploadResult.successful}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600">Failed</p>
                  <p className="text-2xl font-bold text-red-900">{uploadResult.failed}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </div>

          {/* Error Details */}
          {uploadResult.errors.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Error Details</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700">
                  Download Error Report
                </button>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg overflow-hidden">
                <div className="max-h-64 overflow-y-auto">
                  <table className="w-full">
                    <thead className="bg-red-100">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-red-800 uppercase">Row</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-red-800 uppercase">Field</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-red-800 uppercase">Error Message</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-red-200">
                      {uploadResult.errors.map((error, index) => (
                        <tr key={index}>
                          <td className="px-4 py-2 text-sm text-red-900">{error.row}</td>
                          <td className="px-4 py-2 text-sm text-red-900 font-medium">{error.field}</td>
                          <td className="px-4 py-2 text-sm text-red-700">{error.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-center space-x-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              View Imported Records
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              Upload Another File
            </button>
          </div>
        </div>
      )}
    </div>
  );
}