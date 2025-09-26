import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './pages/landingPage';
import { LoginForm } from './components/Auth/LoginForm';
import { Header } from './components/Layout/Header';
import { Navigation } from './components/Layout/Navigation';
import { GovernmentDashboard } from './components/Dashboard/GovernmentDashboard';
import { InstitutionDashboard } from './components/Dashboard/InstitutionDashboard';
import { EmployerDashboard } from './components/Dashboard/EmployerDashboard';
import { StudentDashboard } from './components/Dashboard/StudentDashboard';
import { InstitutionManagement } from './components/Government/InstitutionManagement';
import { FraudAnalytics } from './components/Government/FraudAnalytics';
import { SystemSettings } from './components/Government/SystemSettings';
import { CertificateManagement } from './components/Institution/CertificateManagement';
import { BulkUpload } from './components/Institution/BulkUpload';
import { StudentRecords } from './components/Institution/StudentRecords';
import { VerificationUpload } from './components/Certificate/VerificationUpload';
import { VerificationHistory } from './components/Employer/VerificationHistory';
import { Reports } from './components/Employer/Reports';
import { MyCertificates } from './components/Student/MyCertificates';
import { VerificationRequests } from './components/Student/VerificationRequests';

function MainApp() {
  const { isAuthenticated, user } = useAuth();
  const [activeTab, setActiveTab] = useState(() => {
    switch (user?.role) {
      case 'government': return 'overview';
      case 'institution': return 'dashboard';
      case 'employer': return 'verify';
      case 'student': return 'certificates';
      default: return 'dashboard';
    }
  });

  if (!isAuthenticated) {
    return <LoginForm />;
    // return <LandingPage />;
  }

  const renderContent = () => {
    switch (user?.role) {
      case 'government':
        switch (activeTab) {

          case 'overview': return <GovernmentDashboard />;
          case 'institutions': return <InstitutionManagement />;
          case 'fraud-analytics': return <FraudAnalytics />;
          case 'system-settings': return <SystemSettings />;
          default: return <GovernmentDashboard />;
        }
      case 'institution':
        switch (activeTab) {
          case 'dashboard': return <InstitutionDashboard />;
          case 'certificates': return <CertificateManagement />;
          case 'bulk-upload': return <BulkUpload />;
          case 'students': return <StudentRecords />;
          default: return <InstitutionDashboard />;
        }
      case 'employer':
        switch (activeTab) {
          case 'verify': return <EmployerDashboard />;
          case 'history': return <VerificationHistory />;
          case 'reports': return <Reports />;
          default: return <EmployerDashboard />;
        }
      case 'student':
        switch (activeTab) {
          case 'certificates': return <MyCertificates />;
          case 'verify': return <div className="p-6"><VerificationUpload /></div>;
          case 'requests': return <VerificationRequests />;
          default: return <StudentDashboard />;

        }
      case 'landing':
        return <landingPage />;

      default:
        return <div>Dashboard not available</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-8">
          {renderContent()}

        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;