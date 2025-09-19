import React from 'react';
import Icon from '../../../components/AppIcon';

const PopulationMetricsCard = ({ 
  title, 
  value, 
  unit, 
  change, 
  changeType, 
  icon, 
  description,
  confidenceInterval,
  className = "" 
}) => {
  const getChangeColor = (type) => {
    switch (type) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-error';
      case 'neutral':
        return 'text-text-secondary';
      default:
        return 'text-text-secondary';
    }
  };

  const getChangeIcon = (type) => {
    switch (type) {
      case 'positive':
        return 'TrendingUp';
      case 'negative':
        return 'TrendingDown';
      case 'neutral':
        return 'Minus';
      default:
        return 'Minus';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow duration-200 ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={icon} size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
            <div className="flex items-baseline space-x-1 mt-1">
              <span className="text-2xl font-bold text-text-primary">{value}</span>
              {unit && <span className="text-sm text-text-secondary">{unit}</span>}
            </div>
          </div>
        </div>
        
        {change && (
          <div className={`flex items-center space-x-1 ${getChangeColor(changeType)}`}>
            <Icon name={getChangeIcon(changeType)} size={14} />
            <span className="text-sm font-medium">{change}</span>
          </div>
        )}
      </div>

      {confidenceInterval && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>95% CI</span>
            <span>{confidenceInterval}</span>
          </div>
          <div className="w-full bg-muted rounded-full h-1 mt-1">
            <div className="bg-primary h-1 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>
      )}

      {description && (
        <p className="text-xs text-text-secondary leading-relaxed">{description}</p>
      )}
    </div>
  );
};

export default PopulationMetricsCard;