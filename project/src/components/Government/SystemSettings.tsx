import React, { useState } from 'react';
import { 
  Settings, 
  Shield, 
  Database, 
  Bell,
  Users,
  Key,
  Server,
  Activity,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

export function SystemSettings() {
  const [activeTab, setActiveTab] = useState('security');
  const [settings, setSettings] = useState({
    security: {
      twoFactorAuth: true,
      sessionTimeout: 30,
      passwordPolicy: 'strong',
      encryptionLevel: 'aes256'
    },
    verification: {
      aiConfidenceThreshold: 85,
      manualReviewThreshold: 60,
      maxFileSize: 10,
      supportedFormats: ['pdf', 'jpg', 'png']
    },
    notifications: {
      emailAlerts: true,
      smsAlerts: false,
      fraudAlerts: true,
      systemMaintenance: true
    },
    database: {
      backupFrequency: 'daily',
      retentionPeriod: 365,
      compressionEnabled: true,
      encryptionEnabled: true
    }
  });

  const systemStatus = [
    { name: 'API Gateway', status: 'healthy', uptime: '99.9%', lastCheck: '2 min ago' },
    { name: 'OCR Service', status: 'healthy', uptime: '99.7%', lastCheck: '1 min ago' },
    { name: 'AI Detection', status: 'warning', uptime: '98.2%', lastCheck: '3 min ago' },
    { name: 'Database', status: 'healthy', uptime: '99.9%', lastCheck: '1 min ago' },
    { name: 'Blockchain', status: 'healthy', uptime: '99.8%', lastCheck: '2 min ago' },
    { name: 'File Storage', status: 'healthy', uptime: '99.9%', lastCheck: '1 min ago' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="h-4 w-4" />;
      case 'warning': return <AlertTriangle className="h-4 w-4" />;
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const tabs = [
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'verification', name: 'Verification', icon: Settings },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'database', name: 'Database', icon: Database },
    { id: 'system', name: 'System Status', icon: Server }
  ];

  const handleSave = () => {
    // Simulate saving settings
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-600">Configure and monitor JharTrust platform settings</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Security Configuration</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Two-Factor Authentication
                  </label>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={settings.security.twoFactorAuth}
                      onChange={(e) => setSettings({
                        ...settings,
                        security: { ...settings.security, twoFactorAuth: e.target.checked }
                      })}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-600">Enable 2FA for all admin accounts</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Session Timeout (minutes)
                  </label>
                  <input
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => setSettings({
                      ...settings,
                      security: { ...settings.security, sessionTimeout: parseInt(e.target.value) }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password Policy
                  </label>
                  <select
                    value={settings.security.passwordPolicy}
                    onChange={(e) => setSettings({
                      ...settings,
                      security: { ...settings.security, passwordPolicy: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="basic">Basic (8+ characters)</option>
                    <option value="strong">Strong (12+ chars, mixed case, numbers)</option>
                    <option value="complex">Complex (16+ chars, symbols required)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Encryption Level
                  </label>
                  <select
                    value={settings.security.encryptionLevel}
                    onChange={(e) => setSettings({
                      ...settings,
                      security: { ...settings.security, encryptionLevel: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="aes128">AES-128</option>
                    <option value="aes256">AES-256</option>
                    <option value="rsa2048">RSA-2048</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Verification Settings */}
          {activeTab === 'verification' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Verification Configuration</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    AI Confidence Threshold (%)
                  </label>
                  <input
                    type="range"
                    min="70"
                    max="95"
                    value={settings.verification.aiConfidenceThreshold}
                    onChange={(e) => setSettings({
                      ...settings,
                      verification: { ...settings.verification, aiConfidenceThreshold: parseInt(e.target.value) }
                    })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>70%</span>
                    <span className="font-medium">{settings.verification.aiConfidenceThreshold}%</span>
                    <span>95%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Manual Review Threshold (%)
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="80"
                    value={settings.verification.manualReviewThreshold}
                    onChange={(e) => setSettings({
                      ...settings,
                      verification: { ...settings.verification, manualReviewThreshold: parseInt(e.target.value) }
                    })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>50%</span>
                    <span className="font-medium">{settings.verification.manualReviewThreshold}%</span>
                    <span>80%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max File Size (MB)
                  </label>
                  <input
                    type="number"
                    value={settings.verification.maxFileSize}
                    onChange={(e) => setSettings({
                      ...settings,
                      verification: { ...settings.verification, maxFileSize: parseInt(e.target.value) }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Supported Formats
                  </label>
                  <div className="space-y-2">
                    {['pdf', 'jpg', 'png', 'jpeg'].map((format) => (
                      <div key={format} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={settings.verification.supportedFormats.includes(format)}
                          onChange={(e) => {
                            const formats = e.target.checked
                              ? [...settings.verification.supportedFormats, format]
                              : settings.verification.supportedFormats.filter(f => f !== format);
                            setSettings({
                              ...settings,
                              verification: { ...settings.verification, supportedFormats: formats }
                            });
                          }}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-600 uppercase">{format}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Notification Preferences</h3>
              
              <div className="space-y-4">
                {Object.entries(settings.notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {key === 'emailAlerts' && 'Send email notifications for important events'}
                        {key === 'smsAlerts' && 'Send SMS notifications for critical alerts'}
                        {key === 'fraudAlerts' && 'Immediate alerts for fraud detection'}
                        {key === 'systemMaintenance' && 'Notifications for system maintenance'}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={value as boolean}
                      onChange={(e) => setSettings({
                        ...settings,
                        notifications: { ...settings.notifications, [key]: e.target.checked }
                      })}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Database Settings */}
          {activeTab === 'database' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Database Configuration</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Backup Frequency
                  </label>
                  <select
                    value={settings.database.backupFrequency}
                    onChange={(e) => setSettings({
                      ...settings,
                      database: { ...settings.database, backupFrequency: e.target.value }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="hourly">Hourly</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Retention Period (days)
                  </label>
                  <input
                    type="number"
                    value={settings.database.retentionPeriod}
                    onChange={(e) => setSettings({
                      ...settings,
                      database: { ...settings.database, retentionPeriod: parseInt(e.target.value) }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.database.compressionEnabled}
                    onChange={(e) => setSettings({
                      ...settings,
                      database: { ...settings.database, compressionEnabled: e.target.checked }
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-600">Enable compression</span>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.database.encryptionEnabled}
                    onChange={(e) => setSettings({
                      ...settings,
                      database: { ...settings.database, encryptionEnabled: e.target.checked }
                    })}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-600">Enable encryption at rest</span>
                </div>
              </div>
            </div>
          )}

          {/* System Status */}
          {activeTab === 'system' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">System Status</h3>
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <RefreshCw className="h-4 w-4" />
                  <span>Refresh</span>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {systemStatus.map((service, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{service.name}</h4>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                        {getStatusIcon(service.status)}
                        <span className="ml-1 capitalize">{service.status}</span>
                      </span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Uptime:</span>
                        <span className="font-medium">{service.uptime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Check:</span>
                        <span className="font-medium">{service.lastCheck}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Save Button */}
          {activeTab !== 'system' && (
            <div className="flex justify-end pt-6 border-t border-gray-200">
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Save className="h-4 w-4" />
                <span>Save Settings</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}