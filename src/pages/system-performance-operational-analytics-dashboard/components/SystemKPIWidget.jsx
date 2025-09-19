import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemKPIWidget = ({ 
  title, 
  value, 
  unit, 
  change, 
  changeType, 
  icon, 
  threshold,
  status = 'normal',
  description 
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'critical':
        return 'border-error bg-error/5';
      case 'warning':
        return 'border-warning bg-warning/5';
      case 'good':
        return 'border-success bg-success/5';
      default:
        return 'border-border bg-surface';
    }
  };

  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-success';
    if (changeType === 'negative') return 'text-error';
    return 'text-text-secondary';
  };

  const getChangeIcon = () => {
    if (changeType === 'positive') return 'TrendingUp';
    if (changeType === 'negative') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className={`p-6 rounded-lg border-2 transition-all duration-200 hover:shadow-md ${getStatusColor()}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-md ${
            status === 'critical' ? 'bg-error/10' :
            status === 'warning' ? 'bg-warning/10' :
            status === 'good'? 'bg-success/10' : 'bg-primary/10'
          }`}>
            <Icon 
              name={icon} 
              size={20} 
              className={
                status === 'critical' ? 'text-error' :
                status === 'warning' ? 'text-warning' :
                status === 'good'? 'text-success' : 'text-primary'
              }
            />
          </div>
          <div>
            <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
            {description && (
              <p className="text-xs text-text-secondary mt-1">{description}</p>
            )}
          </div>
        </div>
        {status !== 'normal' && (
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            status === 'critical' ? 'bg-error text-error-foreground' :
            status === 'warning' ? 'bg-warning text-warning-foreground' :
            'bg-success text-success-foreground'
          }`}>
            {status === 'critical' ? 'Alert' : status === 'warning' ? 'Caution' : 'Good'}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline space-x-2">
          <span className="text-2xl font-bold text-text-primary">{value}</span>
          <span className="text-sm text-text-secondary">{unit}</span>
        </div>

        {change && (
          <div className="flex items-center space-x-2">
            <Icon name={getChangeIcon()} size={14} className={getChangeColor()} />
            <span className={`text-sm font-medium ${getChangeColor()}`}>
              {Math.abs(change)}% from last period
            </span>
          </div>
        )}

        {threshold && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-secondary">Threshold</span>
              <span className="font-medium text-text-primary">{threshold}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemKPIWidget;