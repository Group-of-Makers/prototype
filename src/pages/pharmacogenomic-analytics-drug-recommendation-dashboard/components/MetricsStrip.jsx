import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsStrip = ({ className = "" }) => {
  const metrics = [
    {
      id: 'accuracy',
      title: 'Recommendation Accuracy',
      value: '94.7%',
      change: '+2.3%',
      trend: 'up',
      description: 'Drug-gene interaction predictions',
      icon: 'Target',
      color: 'text-success',
      bgColor: 'bg-success/10',
      confidence: '95% CI: 92.1-97.3%'
    },
    {
      id: 'coverage',
      title: 'Genetic Marker Coverage',
      value: '87.2%',
      change: '+5.1%',
      trend: 'up',
      description: 'Population genetic variants covered',
      icon: 'Dna',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      confidence: '95% CI: 84.6-89.8%'
    },
    {
      id: 'interactions',
      title: 'Drug-Gene Interactions',
      value: '2,847',
      change: '+156',
      trend: 'up',
      description: 'Active pharmacogenomic interactions',
      icon: 'GitBranch',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      confidence: 'Last 30 days'
    },
    {
      id: 'confidence',
      title: 'Prediction Confidence',
      value: '91.4%',
      change: '-1.2%',
      trend: 'down',
      description: 'Average model confidence score',
      icon: 'TrendingUp',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      confidence: '95% CI: 89.7-93.1%'
    }
  ];

  const getTrendIcon = (trend) => {
    return trend === 'up' ? 'TrendingUp' : 'TrendingDown';
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-success' : 'text-error';
  };

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 ${className}`}>
      {metrics?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-surface border border-border rounded-lg p-4 hover:shadow-md transition-shadow duration-150"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <div className={`p-2 rounded-md ${metric?.bgColor}`}>
                  <Icon name={metric?.icon} size={16} className={metric?.color} />
                </div>
                <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wide">
                  {metric?.title}
                </h3>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-text-primary">
                    {metric?.value}
                  </span>
                  <div className={`flex items-center space-x-1 ${getTrendColor(metric?.trend)}`}>
                    <Icon name={getTrendIcon(metric?.trend)} size={14} />
                    <span className="text-sm font-medium">{metric?.change}</span>
                  </div>
                </div>
                
                <p className="text-xs text-text-secondary">
                  {metric?.description}
                </p>
                
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-text-secondary font-mono">
                    {metric?.confidence}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsStrip;