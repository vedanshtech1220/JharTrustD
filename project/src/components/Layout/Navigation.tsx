import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  FileCheck, 
  BarChart3, 
  Building2, 
  Users, 
  Shield, 
  Upload,
  Search,
  Settings,
  BookOpen
} from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

function NavItem({ icon, label, active = false, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-3 w-full px-4 py-2.5 rounded-lg text-left transition-colors ${
        active 
          ? 'bg-blue-600 text-white shadow-md' 
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const { user } = useAuth();

  const getNavigationItems = () => {
    switch (user?.role) {
      case 'government':
        return [
          { id: 'overview', icon: <BarChart3 className="h-5 w-5" />, label: 'Dashboard Overview' },
          { id: 'institutions', icon: <Building2 className="h-5 w-5" />, label: 'Institution Management' },
          { id: 'fraud-analytics', icon: <Shield className="h-5 w-5" />, label: 'Fraud Analytics' },
          { id: 'system-settings', icon: <Settings className="h-5 w-5" />, label: 'System Settings' }
        ];
      case 'institution':
        return [
          { id: 'dashboard', icon: <BarChart3 className="h-5 w-5" />, label: 'Institution Dashboard' },
          { id: 'certificates', icon: <FileCheck className="h-5 w-5" />, label: 'Certificate Management' },
          { id: 'bulk-upload', icon: <Upload className="h-5 w-5" />, label: 'Bulk Upload' },
          { id: 'students', icon: <Users className="h-5 w-5" />, label: 'Student Records' }
        ];
      case 'employer':
        return [
          { id: 'verify', icon: <Search className="h-5 w-5" />, label: 'Verify Certificate' },
          { id: 'history', icon: <FileCheck className="h-5 w-5" />, label: 'Verification History' },
          { id: 'reports', icon: <BarChart3 className="h-5 w-5" />, label: 'Reports' }
        ];
      case 'student':
        return [
          { id: 'certificates', icon: <BookOpen className="h-5 w-5" />, label: 'My Certificates' },
          { id: 'verify', icon: <Search className="h-5 w-5" />, label: 'Verify Certificate' },
          { id: 'requests', icon: <FileCheck className="h-5 w-5" />, label: 'Verification Requests' }
        ];
      default:
        return [];
    }
  };

  return (
    <nav className="bg-white shadow-sm border-r border-gray-200 w-64 min-h-screen p-4">
      <div className="space-y-2">
        {getNavigationItems().map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
          />
        ))}
      </div>
    </nav>
  );
}