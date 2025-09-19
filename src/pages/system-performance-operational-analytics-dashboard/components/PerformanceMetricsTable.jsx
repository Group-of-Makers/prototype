import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceMetricsTable = ({ metricsData }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filterType, setFilterType] = useState('all');

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortedData = () => {
    let filteredData = metricsData;
    
    if (filterType !== 'all') {
      filteredData = metricsData?.filter(item => item?.analysisType === filterType);
    }

    if (sortConfig?.key) {
      filteredData?.sort((a, b) => {
        if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filteredData;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'active': { color: 'bg-success text-success-foreground', icon: 'CheckCircle' },
      'warning': { color: 'bg-warning text-warning-foreground', icon: 'AlertTriangle' },
      'error': { color: 'bg-error text-error-foreground', icon: 'XCircle' },
      'idle': { color: 'bg-secondary text-secondary-foreground', icon: 'Clock' }
    };

    const config = statusConfig?.[status] || statusConfig?.['idle'];
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const getErrorRateColor = (rate) => {
    if (rate > 5) return 'text-error font-semibold';
    if (rate > 2) return 'text-warning font-medium';
    return 'text-success';
  };

  const SortableHeader = ({ label, sortKey, className = "" }) => (
    <th 
      className={`px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:bg-muted transition-colors duration-150 ${className}`}
      onClick={() => handleSort(sortKey)}
    >
      <div className="flex items-center space-x-1">
        <span>{label}</span>
        <div className="flex flex-col">
          <Icon 
            name="ChevronUp" 
            size={12} 
            className={`${sortConfig?.key === sortKey && sortConfig?.direction === 'asc' ? 'text-primary' : 'text-text-secondary'}`}
          />
          <Icon 
            name="ChevronDown" 
            size={12} 
            className={`-mt-1 ${sortConfig?.key === sortKey && sortConfig?.direction === 'desc' ? 'text-primary' : 'text-text-secondary'}`}
          />
        </div>
      </div>
    </th>
  );

  return (
    <div className="bg-surface rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-text-primary">Performance Metrics</h3>
            <p className="text-sm text-text-secondary mt-1">
              Detailed analysis statistics by workflow type
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm bg-input text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Types</option>
              <option value="pharmacogenomic">Pharmacogenomic</option>
              <option value="diagnostic">Diagnostic</option>
              <option value="research">Research</option>
            </select>
            
            <button className="flex items-center space-x-2 px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 transition-colors duration-150">
              <Icon name="Download" size={16} />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted">
            <tr>
              <SortableHeader label="Analysis Type" sortKey="analysisType" />
              <SortableHeader label="Queue Status" sortKey="queueStatus" />
              <SortableHeader label="Throughput/Hr" sortKey="throughputPerHour" />
              <SortableHeader label="Avg Time" sortKey="averageProcessingTime" />
              <SortableHeader label="Success Rate" sortKey="successRate" />
              <SortableHeader label="Error Rate" sortKey="errorRate" />
              <SortableHeader label="Queue Size" sortKey="queueSize" />
              <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {getSortedData()?.map((metric, index) => (
              <tr key={index} className="hover:bg-muted/50 transition-colors duration-150">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      metric?.analysisType === 'pharmacogenomic' ? 'bg-primary' :
                      metric?.analysisType === 'diagnostic'? 'bg-accent' : 'bg-secondary'
                    }`}></div>
                    <span className="text-sm font-medium text-text-primary capitalize">
                      {metric?.analysisType}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatusBadge(metric?.queueStatus)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary font-medium">
                  {metric?.throughputPerHour}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                  {metric?.averageProcessingTime}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-success font-medium">
                    {metric?.successRate}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm ${getErrorRateColor(metric?.errorRate)}`}>
                    {metric?.errorRate}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                  {metric?.queueSize}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex items-center space-x-2">
                    <button className="text-primary hover:text-primary/80 transition-colors duration-150">
                      <Icon name="Eye" size={16} />
                    </button>
                    <button className="text-text-secondary hover:text-text-primary transition-colors duration-150">
                      <Icon name="Settings" size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <span>Showing {getSortedData()?.length} of {metricsData?.length} workflows</span>
          <span>Last updated: {new Date()?.toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMetricsTable;