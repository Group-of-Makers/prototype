import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const SafetyAlertBadge = () => {
  const [alerts, setAlerts] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Mock WebSocket connection for real-time alerts
  useEffect(() => {
    // Simulate initial alerts
    const mockAlerts = [
      {
        id: 1,
        severity: 'critical',
        type: 'Drug Contraindication',
        patient: 'Patient #A4521',
        message: 'Warfarin contraindicated with CYP2C9 variant',
        timestamp: new Date(Date.now() - 300000) // 5 minutes ago
      },
      {
        id: 2,
        severity: 'warning',
        type: 'Dosage Alert',
        patient: 'Patient #B7832',
        message: 'Reduced metabolism detected for Codeine',
        timestamp: new Date(Date.now() - 900000) // 15 minutes ago
      }
    ];

    setAlerts(mockAlerts);

    // Simulate WebSocket updates
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        const newAlert = {
          id: Date.now(),
          severity: Math.random() > 0.7 ? 'critical' : 'warning',
          type: 'Drug Interaction',
          patient: `Patient #${Math.random()?.toString(36)?.substr(2, 5)?.toUpperCase()}`,
          message: 'New pharmacogenomic alert detected',
          timestamp: new Date()
        };
        setAlerts(prev => [newAlert, ...prev?.slice(0, 9)]); // Keep max 10 alerts
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const criticalCount = alerts?.filter(alert => alert?.severity === 'critical')?.length;
  const warningCount = alerts?.filter(alert => alert?.severity === 'warning')?.length;
  const totalCount = alerts?.length;

  const handleBadgeClick = (e) => {
    e?.stopPropagation();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleAlertClick = (alert) => {
    // Navigate to Patient Safety dashboard with alert context
    window.location.href = `/patient-safety-treatment-monitoring-dashboard?alert=${alert?.id}`;
    setIsDropdownOpen(false);
  };

  const formatTimeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - timestamp?.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  if (totalCount === 0) return null;

  return (
    <div className="relative">
      <button
        onClick={handleBadgeClick}
        className={`ml-2 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-medium rounded-full transition-all duration-150 ${
          criticalCount > 0
            ? 'bg-error text-error-foreground animate-pulse-alert'
            : 'bg-warning text-warning-foreground'
        }`}
        title={`${criticalCount} critical, ${warningCount} warning alerts`}
      >
        {totalCount > 99 ? '99+' : totalCount}
      </button>
      {/* Alert Dropdown */}
      {isDropdownOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-surface border border-border rounded-md shadow-lg z-300 animate-fade-in">
          <div className="p-3 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text-primary">Safety Alerts</h3>
              <button
                onClick={() => setIsDropdownOpen(false)}
                className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
              >
                <Icon name="X" size={14} />
              </button>
            </div>
            <div className="flex items-center space-x-4 mt-2 text-xs text-text-secondary">
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-error rounded-full"></div>
                <span>{criticalCount} Critical</span>
              </span>
              <span className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-warning rounded-full"></div>
                <span>{warningCount} Warning</span>
              </span>
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto">
            {alerts?.slice(0, 5)?.map((alert) => (
              <button
                key={alert?.id}
                onClick={() => handleAlertClick(alert)}
                className="w-full p-3 text-left hover:bg-muted transition-colors duration-150 border-b border-border last:border-b-0"
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    alert?.severity === 'critical' ? 'bg-error' : 'bg-warning'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-text-primary truncate">
                        {alert?.type}
                      </p>
                      <span className="text-xs text-text-secondary">
                        {formatTimeAgo(alert?.timestamp)}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary mt-1 line-clamp-2">
                      {alert?.message}
                    </p>
                    <p className="text-xs text-accent mt-1 font-medium">
                      {alert?.patient}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {alerts?.length > 5 && (
            <div className="p-3 border-t border-border">
              <button
                onClick={() => {
                  window.location.href = '/patient-safety-treatment-monitoring-dashboard';
                  setIsDropdownOpen(false);
                }}
                className="w-full text-center text-xs text-primary hover:text-primary/80 font-medium transition-colors duration-150"
              >
                View all {totalCount} alerts
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SafetyAlertBadge;