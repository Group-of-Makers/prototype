import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const GlobalControlsPanel = ({ 
  selectedEnvironment, 
  onEnvironmentChange,
  selectedTimeRange,
  onTimeRangeChange,
  autoRefreshInterval,
  onAutoRefreshChange,
  isAutoRefreshEnabled,
  onToggleAutoRefresh
}) => {
  const environmentOptions = [
    { value: 'production', label: 'Production Environment' },
    { value: 'staging', label: 'Staging Environment' },
    { value: 'development', label: 'Development Environment' }
  ];

  const timeRangeOptions = [
    { value: 'hour', label: 'Last Hour' },
    { value: 'day', label: 'Last 24 Hours' },
    { value: 'week', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' }
  ];

  const refreshIntervalOptions = [
    { value: 30, label: '30 seconds' },
    { value: 60, label: '1 minute' },
    { value: 300, label: '5 minutes' },
    { value: 900, label: '15 minutes' }
  ];

  const getEnvironmentStatus = (env) => {
    const statusMap = {
      'production': { color: 'bg-success', status: 'Live' },
      'staging': { color: 'bg-warning', status: 'Testing' },
      'development': { color: 'bg-secondary', status: 'Dev' }
    };
    return statusMap?.[env] || statusMap?.['production'];
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6 mb-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Environment Selector */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">System Environment</label>
          <div className="relative">
            <Select
              options={environmentOptions}
              value={selectedEnvironment}
              onChange={onEnvironmentChange}
              placeholder="Select environment"
            />
            <div className="absolute right-10 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${getEnvironmentStatus(selectedEnvironment)?.color}`}></div>
              <span className="text-xs text-text-secondary">
                {getEnvironmentStatus(selectedEnvironment)?.status}
              </span>
            </div>
          </div>
        </div>

        {/* Time Range Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">Performance Period</label>
          <Select
            options={timeRangeOptions}
            value={selectedTimeRange}
            onChange={onTimeRangeChange}
            placeholder="Select time range"
          />
        </div>

        {/* Auto Refresh Controls */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">Auto Refresh</label>
          <div className="flex items-center space-x-3">
            <button
              onClick={onToggleAutoRefresh}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                isAutoRefreshEnabled 
                  ? 'bg-success text-success-foreground' 
                  : 'bg-muted text-text-secondary hover:bg-muted/80'
              }`}
            >
              <Icon 
                name={isAutoRefreshEnabled ? "Play" : "Pause"} 
                size={14} 
              />
              <span>{isAutoRefreshEnabled ? 'On' : 'Off'}</span>
            </button>
            
            {isAutoRefreshEnabled && (
              <Select
                options={refreshIntervalOptions}
                value={autoRefreshInterval}
                onChange={onAutoRefreshChange}
                placeholder="Interval"
              />
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">Quick Actions</label>
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 transition-colors duration-150">
              <Icon name="RefreshCw" size={14} />
              <span>Refresh</span>
            </button>
            
            <button className="flex items-center space-x-2 px-3 py-2 bg-muted text-text-primary rounded-md text-sm hover:bg-muted/80 transition-colors duration-150">
              <Icon name="Download" size={14} />
              <span>Export</span>
            </button>
            
            <button className="flex items-center space-x-2 px-3 py-2 bg-muted text-text-primary rounded-md text-sm hover:bg-muted/80 transition-colors duration-150">
              <Icon name="Settings" size={14} />
              <span>Config</span>
            </button>
          </div>
        </div>
      </div>
      {/* Status Bar */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Icon name="Database" size={16} className="text-success" />
              <span className="text-text-secondary">Database:</span>
              <span className="text-success font-medium">Connected</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Zap" size={16} className="text-success" />
              <span className="text-text-secondary">Data Stream:</span>
              <span className="text-success font-medium">Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} className="text-success" />
              <span className="text-text-secondary">Security:</span>
              <span className="text-success font-medium">Compliant</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-text-secondary">
            <Icon name="Clock" size={14} />
            <span>Last sync: {new Date()?.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalControlsPanel;