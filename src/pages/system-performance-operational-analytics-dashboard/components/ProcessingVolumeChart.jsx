import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

const ProcessingVolumeChart = ({ data, timeRange }) => {
  const formatTooltip = (value, name) => {
    const nameMap = {
      pharmacogenomic: 'Pharmacogenomic',
      diagnostic: 'Diagnostic',
      research: 'Research',
      capacity: 'System Capacity'
    };
    return [value, nameMap?.[name] || name];
  };

  const formatXAxisLabel = (tickItem) => {
    const date = new Date(tickItem);
    if (timeRange === 'hour') {
      return date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } else if (timeRange === 'day') {
      return date?.toLocaleTimeString('en-US', { hour: '2-digit' });
    } else if (timeRange === 'week') {
      return date?.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">DNA Processing Volume Trends</h3>
          <p className="text-sm text-text-secondary mt-1">
            Analysis throughput by type with system capacity overlay
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-xs text-text-secondary">Pharmacogenomic</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span className="text-xs text-text-secondary">Diagnostic</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <span className="text-xs text-text-secondary">Research</span>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="pharmacogenomic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="diagnostic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="research" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatXAxisLabel}
              stroke="var(--color-text-secondary)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-text-secondary)"
              fontSize={12}
              label={{ value: 'Analyses per Hour', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              formatter={formatTooltip}
              labelFormatter={(label) => `Time: ${formatXAxisLabel(label)}`}
              contentStyle={{
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Legend />
            
            <Area
              type="monotone"
              dataKey="pharmacogenomic"
              stackId="1"
              stroke="var(--color-primary)"
              fill="url(#pharmacogenomic)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="diagnostic"
              stackId="1"
              stroke="var(--color-accent)"
              fill="url(#diagnostic)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="research"
              stackId="1"
              stroke="var(--color-secondary)"
              fill="url(#research)"
              strokeWidth={2}
            />
            
            <ReferenceLine 
              y={1000} 
              stroke="var(--color-warning)" 
              strokeDasharray="5 5" 
              label={{ value: "Capacity Limit", position: "topRight" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProcessingVolumeChart;