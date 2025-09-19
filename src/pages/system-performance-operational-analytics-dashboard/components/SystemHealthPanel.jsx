import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemHealthPanel = ({ healthMetrics }) => {
  const getHealthStatus = (value, thresholds) => {
    if (value >= thresholds?.critical) return 'critical';
    if (value >= thresholds?.warning) return 'warning';
    return 'good';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      case 'good':
        return 'text-success';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'critical':
        return 'AlertCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'good':
        return 'CheckCircle';
      default:
        return 'Circle';
    }
  };

  const HealthMetricItem = ({ metric }) => {
    const status = getHealthStatus(metric?.value, metric?.thresholds);
    
    return (
      <div className="p-4 bg-muted rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Icon name={metric?.icon} size={16} className="text-text-secondary" />
            <span className="text-sm font-medium text-text-primary">{metric?.name}</span>
          </div>
          <Icon 
            name={getStatusIcon(status)} 
            size={16} 
            className={getStatusColor(status)}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-bold text-text-primary">{metric?.value}</span>
            <span className="text-xs text-text-secondary">{metric?.unit}</span>
          </div>
          
          <div className="w-full bg-border rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                status === 'critical' ? 'bg-error' :
                status === 'warning'? 'bg-warning' : 'bg-success'
              }`}
              style={{ width: `${Math.min((metric?.value / metric?.thresholds?.critical) * 100, 100)}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-xs text-text-secondary">
            <span>Good: &lt;{metric?.thresholds?.warning}</span>
            <span>Critical: &gt;{metric?.thresholds?.critical}</span>
          </div>
        </div>
        {metric?.lastUpdated && (
          <div className="mt-3 pt-3 border-t border-border">
            <span className="text-xs text-text-secondary">
              Updated: {new Date(metric.lastUpdated)?.toLocaleTimeString()}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">System Health</h3>
          <p className="text-sm text-text-secondary mt-1">
            Real-time infrastructure monitoring
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-text-secondary">Live</span>
        </div>
      </div>
      <div className="space-y-4">
        {healthMetrics?.map((metric, index) => (
          <HealthMetricItem key={index} metric={metric} />
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-success">
              {healthMetrics?.filter(m => getHealthStatus(m?.value, m?.thresholds) === 'good')?.length}
            </div>
            <div className="text-xs text-text-secondary">Healthy</div>
          </div>
          <div>
            <div className="text-lg font-bold text-warning">
              {healthMetrics?.filter(m => getHealthStatus(m?.value, m?.thresholds) === 'warning')?.length}
            </div>
            <div className="text-xs text-text-secondary">Warning</div>
          </div>
          <div>
            <div className="text-lg font-bold text-error">
              {healthMetrics?.filter(m => getHealthStatus(m?.value, m?.thresholds) === 'critical')?.length}
            </div>
            <div className="text-xs text-text-secondary">Critical</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemHealthPanel;