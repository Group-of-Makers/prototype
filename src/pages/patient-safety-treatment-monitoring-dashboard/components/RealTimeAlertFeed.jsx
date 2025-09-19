import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const RealTimeAlertFeed = ({ alerts = [] }) => {
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [filteredAlerts, setFilteredAlerts] = useState(alerts);
  const [severityFilter, setSeverityFilter] = useState('all');

  useEffect(() => {
    // Simulate WebSocket connection status
    const interval = setInterval(() => {
      setConnectionStatus(Math.random() > 0.95 ? 'disconnected' : 'connected');
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (severityFilter === 'all') {
      setFilteredAlerts(alerts);
    } else {
      setFilteredAlerts(alerts?.filter(alert => alert?.severity === severityFilter));
    }
  }, [alerts, severityFilter]);

  const getAlertIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      default:
        return 'Info';
    }
  };

  const getAlertColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-accent';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - new Date(timestamp)?.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const handleQuickAction = (alertId, action) => {
    console.log(`Quick action: ${action} for alert ${alertId}`);
    // Handle quick actions like acknowledge, escalate, etc.
  };

  return (
    <div className="bg-surface border border-border rounded-lg h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-text-primary">Real-Time Alerts</h3>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected' ? 'bg-success animate-pulse' : 'bg-error'
            }`}></div>
            <span className="text-xs text-text-secondary">
              {connectionStatus === 'connected' ? 'Live' : 'Disconnected'}
            </span>
          </div>
        </div>
        
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e?.target?.value)}
          className="w-full px-3 py-2 bg-surface border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Severities</option>
          <option value="critical">Critical Only</option>
          <option value="warning">Warning Only</option>
          <option value="info">Info Only</option>
        </select>
      </div>
      <div className="flex-1 overflow-y-auto">
        {filteredAlerts?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <Icon name="Shield" size={48} className="text-text-secondary mb-3" />
            <p className="text-text-secondary">No alerts matching current filter</p>
          </div>
        ) : (
          <div className="space-y-1">
            {filteredAlerts?.map((alert) => (
              <div
                key={alert?.id}
                className={`p-4 border-b border-border hover:bg-muted transition-colors cursor-pointer ${
                  alert?.severity === 'critical' ? 'bg-error/5' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <Icon
                    name={getAlertIcon(alert?.severity)}
                    size={16}
                    className={`mt-1 ${getAlertColor(alert?.severity)} ${
                      alert?.severity === 'critical' ? 'animate-pulse' : ''
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-text-primary truncate">
                        {alert?.type}
                      </p>
                      <span className="text-xs text-text-secondary">
                        {formatTimeAgo(alert?.timestamp)}
                      </span>
                    </div>
                    
                    <p className="text-xs text-text-secondary mb-2 line-clamp-2">
                      {alert?.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs">
                        <span className="bg-accent/10 text-accent px-2 py-1 rounded-md">
                          {alert?.patient}
                        </span>
                        <span className="text-text-secondary">{alert?.drug}</span>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleQuickAction(alert?.id, 'review')}
                          className="p-1 rounded-md hover:bg-primary/10 text-primary transition-colors"
                          title="Review"
                        >
                          <Icon name="Eye" size={14} />
                        </button>
                        <button
                          onClick={() => handleQuickAction(alert?.id, 'acknowledge')}
                          className="p-1 rounded-md hover:bg-success/10 text-success transition-colors"
                          title="Acknowledge"
                        >
                          <Icon name="Check" size={14} />
                        </button>
                        <button
                          onClick={() => handleQuickAction(alert?.id, 'escalate')}
                          className="p-1 rounded-md hover:bg-warning/10 text-warning transition-colors"
                          title="Escalate"
                        >
                          <Icon name="ArrowUp" size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="p-4 border-t border-border">
        <button className="w-full px-3 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 transition-colors">
          View All Alerts
        </button>
      </div>
    </div>
  );
};

export default RealTimeAlertFeed;