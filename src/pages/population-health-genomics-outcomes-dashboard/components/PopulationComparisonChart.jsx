import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const PopulationComparisonChart = ({ selectedFilters, className = "" }) => {
  const [comparisonMetric, setComparisonMetric] = useState('effectiveness');
  const [showSignificance, setShowSignificance] = useState(true);

  // Mock comparison data across different populations
  const mockComparisonData = [
    {
      population: 'European',
      effectiveness: 84.2,
      adverseEvents: 11.8,
      responseRate: 76.5,
      sampleSize: 12450,
      confidenceInterval: '82.1-86.3',
      pValue: 0.001,
      significance: 'significant'
    },
    {
      population: 'African',
      effectiveness: 78.9,
      adverseEvents: 15.2,
      responseRate: 71.3,
      sampleSize: 8920,
      confidenceInterval: '76.4-81.4',
      pValue: 0.023,
      significance: 'significant'
    },
    {
      population: 'Hispanic/Latino',
      effectiveness: 81.6,
      adverseEvents: 13.4,
      responseRate: 74.8,
      sampleSize: 7650,
      confidenceInterval: '79.2-84.0',
      pValue: 0.045,
      significance: 'significant'
    },
    {
      population: 'East Asian',
      effectiveness: 86.7,
      adverseEvents: 9.3,
      responseRate: 79.2,
      sampleSize: 5430,
      confidenceInterval: '84.1-89.3',
      pValue: 0.002,
      significance: 'significant'
    },
    {
      population: 'South Asian',
      effectiveness: 82.4,
      adverseEvents: 12.7,
      responseRate: 75.9,
      sampleSize: 4280,
      confidenceInterval: '79.6-85.2',
      pValue: 0.156,
      significance: 'not_significant'
    },
    {
      population: 'Mixed Ancestry',
      effectiveness: 80.8,
      adverseEvents: 14.1,
      responseRate: 73.6,
      sampleSize: 3920,
      confidenceInterval: '77.9-83.7',
      pValue: 0.089,
      significance: 'marginally_significant'
    }
  ];

  const metricOptions = [
    { key: 'effectiveness', label: 'Treatment Effectiveness (%)', color: '#059669' },
    { key: 'adverseEvents', label: 'Adverse Events (%)', color: '#dc2626' },
    { key: 'responseRate', label: 'Response Rate (%)', color: '#2563eb' }
  ];

  const currentMetric = metricOptions?.find(m => m?.key === comparisonMetric);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-lg">
          <p className="font-semibold text-text-primary mb-2">{label}</p>
          <div className="space-y-1 text-xs">
            <p className="text-text-secondary">
              {currentMetric?.label}: <span className="font-semibold text-text-primary">{payload?.[0]?.value?.toFixed(1)}%</span>
            </p>
            <p className="text-text-secondary">
              Sample Size: <span className="font-semibold text-text-primary">{data?.sampleSize?.toLocaleString()}</span>
            </p>
            <p className="text-text-secondary">
              95% CI: <span className="font-semibold text-text-primary">{data?.confidenceInterval}</span>
            </p>
            {showSignificance && (
              <p className="text-text-secondary">
                p-value: <span className={`font-semibold ${data?.pValue < 0.05 ? 'text-success' : 'text-warning'}`}>
                  {data?.pValue?.toFixed(3)}
                </span>
              </p>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const getSignificanceColor = (significance) => {
    switch (significance) {
      case 'significant':
        return 'text-success';
      case 'marginally_significant':
        return 'text-warning';
      case 'not_significant':
        return 'text-text-secondary';
      default:
        return 'text-text-secondary';
    }
  };

  const getSignificanceIcon = (significance) => {
    switch (significance) {
      case 'significant':
        return 'CheckCircle';
      case 'marginally_significant':
        return 'AlertCircle';
      case 'not_significant':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="BarChart3" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Population Comparison</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Metric Selector */}
          <div className="flex bg-muted rounded-lg p-1">
            {metricOptions?.map(metric => (
              <button
                key={metric?.key}
                onClick={() => setComparisonMetric(metric?.key)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors duration-150 ${
                  comparisonMetric === metric?.key
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {metric?.label?.split(' ')?.[0]}
              </button>
            ))}
          </div>

          {/* Significance Toggle */}
          <button
            onClick={() => setShowSignificance(!showSignificance)}
            className={`flex items-center space-x-1 px-3 py-1 rounded-md text-xs font-medium transition-colors duration-150 ${
              showSignificance
                ? 'bg-accent text-accent-foreground'
                : 'bg-muted text-text-secondary hover:text-text-primary'
            }`}
          >
            <Icon name="Zap" size={12} />
            <span>Significance</span>
          </button>
        </div>
      </div>
      {/* Chart */}
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockComparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="population" 
              stroke="#64748b"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
              domain={comparisonMetric === 'adverseEvents' ? [0, 20] : [60, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey={comparisonMetric} 
              fill={currentMetric?.color}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      {/* Statistical Significance Table */}
      {showSignificance && (
        <div className="border-t border-border pt-4">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Statistical Significance</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {mockComparisonData?.map(item => (
              <div key={item?.population} className="flex items-center justify-between p-2 bg-muted rounded-md">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getSignificanceIcon(item?.significance)} 
                    size={14} 
                    className={getSignificanceColor(item?.significance)}
                  />
                  <span className="text-xs font-medium text-text-primary">{item?.population}</span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-secondary">p = {item?.pValue?.toFixed(3)}</p>
                  <p className="text-xs text-text-secondary">n = {item?.sampleSize?.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-3 p-3 bg-accent/10 rounded-md">
            <p className="text-xs text-text-secondary">
              <Icon name="Info" size={12} className="inline mr-1" />
              Statistical significance tested against European population baseline using two-tailed t-test (α = 0.05).
              Bonferroni correction applied for multiple comparisons.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PopulationComparisonChart;