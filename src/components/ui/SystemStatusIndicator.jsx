import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const SystemStatusIndicator = () => {
  const [systemStatus, setSystemStatus] = useState({
    overall: 'healthy',
    database: 'connected',
    dataStream: 'active',
    processingQueue: 'normal',
    lastUpdate: new Date()
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Mock WebSocket connection for real-time system status
  useEffect(() => {
    // Simulate system status updates
    const interval = setInterval(() => {
      setSystemStatus(prev => ({
        ...prev,
        lastUpdate: new Date(),
        // Occasionally simulate issues
        database: Math.random() > 0.95 ? 'disconnected' : 'connected',
        dataStream: Math.random() > 0.98 ? 'interrupted' : 'active',
        processingQueue: Math.random() > 0.92 ? 'high' : 'normal'
      }));
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  // Determine overall status based on individual components
  useEffect(() => {
    const { database, dataStream, processingQueue } = systemStatus;
    let overall = 'healthy';
    
    if (database === 'disconnected' || dataStream === 'interrupted') {
      overall = 'critical';
    } else if (processingQueue === 'high') {
      overall = 'warning';
    }
    
    setSystemStatus(prev => ({ ...prev, overall }));
  }, [systemStatus?.database, systemStatus?.dataStream, systemStatus?.processingQueue]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': case'connected': case'active': case'normal':
        return 'text-success';
      case 'warning': case'high':
        return 'text-warning';
      case 'critical': case'disconnected': case'interrupted':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'critical':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'healthy':
        return 'All Systems Operational';
      case 'warning':
        return 'Minor Issues Detected';
      case 'critical':
        return 'Critical Issues';
      default:
        return 'Unknown Status';
    }
  };

  const handleIndicatorClick = (e) => {
    e?.stopPropagation();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleViewDashboard = () => {
    window.location.href = '/system-performance-operational-analytics-dashboard';
    setIsDropdownOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={handleIndicatorClick}
        className={`flex items-center space-x-2 px-2 py-1 rounded-md text-xs font-medium transition-all duration-150 hover:bg-muted ${getStatusColor(systemStatus?.overall)}`}
        title={getStatusText(systemStatus?.overall)}
      >
        <Icon 
          name={getStatusIcon(systemStatus?.overall)} 
          size={14} 
          className={`${getStatusColor(systemStatus?.overall)} ${
            systemStatus?.overall === 'critical' ? 'animate-pulse' : ''
          }`}
        />
        <span className="hidden sm:inline">System</span>
      </button>
      {/* Status Dropdown */}
      {isDropdownOpen && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-surface border border-border rounded-md shadow-lg z-300 animate-fade-in">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-text-primary">System Status</h3>
              <button
                onClick={() => setIsDropdownOpen(false)}
                className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
              >
                <Icon name="X" size={14} />
              </button>
            </div>

            <div className="space-y-3">
              {/* Overall Status */}
              <div className="flex items-center justify-between p-2 bg-muted rounded-md">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getStatusIcon(systemStatus?.overall)} 
                    size={16} 
                    className={getStatusColor(systemStatus?.overall)}
                  />
                  <span className="text-sm font-medium text-text-primary">Overall</span>
                </div>
                <span className={`text-sm font-medium ${getStatusColor(systemStatus?.overall)}`}>
                  {getStatusText(systemStatus?.overall)}
                </span>
              </div>

              {/* Individual Components */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Database" size={14} className="text-text-secondary" />
                    <span className="text-xs text-text-secondary">Database</span>
                  </div>
                  <span className={`text-xs font-medium ${getStatusColor(systemStatus?.database)}`}>
                    {systemStatus?.database === 'connected' ? 'Connected' : 'Disconnected'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Zap" size={14} className="text-text-secondary" />
                    <span className="text-xs text-text-secondary">Data Stream</span>
                  </div>
                  <span className={`text-xs font-medium ${getStatusColor(systemStatus?.dataStream)}`}>
                    {systemStatus?.dataStream === 'active' ? 'Active' : 'Interrupted'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={14} className="text-text-secondary" />
                    <span className="text-xs text-text-secondary">Processing Queue</span>
                  </div>
                  <span className={`text-xs font-medium ${getStatusColor(systemStatus?.processingQueue)}`}>
                    {systemStatus?.processingQueue === 'normal' ? 'Normal' : 'High Load'}
                  </span>
                </div>
              </div>

              {/* Last Update */}
              <div className="pt-2 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">Last Updated</span>
                  <span className="text-xs text-text-secondary font-mono">
                    {systemStatus?.lastUpdate?.toLocaleTimeString()}
                  </span>
                </div>
              </div>

              {/* View Dashboard Button */}
              <button
                onClick={handleViewDashboard}
                className="w-full mt-3 px-3 py-2 bg-primary text-primary-foreground text-xs font-medium rounded-md hover:bg-primary/90 transition-colors duration-150"
              >
                View System Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SystemStatusIndicator;