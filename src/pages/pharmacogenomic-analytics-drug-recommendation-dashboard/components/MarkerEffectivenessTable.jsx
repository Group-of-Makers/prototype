import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MarkerEffectivenessTable = ({ className = "" }) => {
  const [sortBy, setSortBy] = useState('effectiveness');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedMarker, setSelectedMarker] = useState(null);

  const markerData = [
    {
      id: 'CYP2D6',
      marker: 'CYP2D6',
      effectiveness: 94.7,
      coverage: 87.2,
      interactions: 156,
      populations: {
        european: 89.2,
        asian: 76.8,
        african: 82.1,
        hispanic: 85.4
      },
      drugs: ['Codeine', 'Tramadol', 'Metoprolol', 'Risperidone'],
      riskLevel: 'high',
      lastUpdated: '2025-09-15T18:30:00Z'
    },
    {
      id: 'CYP2C19',
      marker: 'CYP2C19',
      effectiveness: 91.3,
      coverage: 92.1,
      interactions: 134,
      populations: {
        european: 93.5,
        asian: 68.2,
        african: 88.7,
        hispanic: 91.2
      },
      drugs: ['Clopidogrel', 'Omeprazole', 'Sertraline', 'Diazepam'],
      riskLevel: 'high',
      lastUpdated: '2025-09-15T19:15:00Z'
    },
    {
      id: 'CYP2C9',
      marker: 'CYP2C9',
      effectiveness: 89.6,
      coverage: 85.7,
      interactions: 89,
      populations: {
        european: 91.3,
        asian: 78.9,
        african: 84.2,
        hispanic: 87.6
      },
      drugs: ['Warfarin', 'Phenytoin', 'Tolbutamide', 'Losartan'],
      riskLevel: 'high',
      lastUpdated: '2025-09-15T17:45:00Z'
    },
    {
      id: 'SLCO1B1',
      marker: 'SLCO1B1',
      effectiveness: 87.2,
      coverage: 78.9,
      interactions: 67,
      populations: {
        european: 89.1,
        asian: 72.3,
        african: 81.5,
        hispanic: 85.7
      },
      drugs: ['Simvastatin', 'Atorvastatin', 'Rosuvastatin', 'Pravastatin'],
      riskLevel: 'moderate',
      lastUpdated: '2025-09-15T16:20:00Z'
    },
    {
      id: 'HLA-B*5701',
      marker: 'HLA-B*5701',
      effectiveness: 98.9,
      coverage: 45.2,
      interactions: 12,
      populations: {
        european: 95.7,
        asian: 98.9,
        african: 99.2,
        hispanic: 97.8
      },
      drugs: ['Abacavir'],
      riskLevel: 'critical',
      lastUpdated: '2025-09-15T20:10:00Z'
    },
    {
      id: 'TPMT',
      marker: 'TPMT',
      effectiveness: 92.4,
      coverage: 67.3,
      interactions: 45,
      populations: {
        european: 94.2,
        asian: 88.7,
        african: 91.5,
        hispanic: 93.1
      },
      drugs: ['Azathioprine', 'Mercaptopurine', 'Thioguanine'],
      riskLevel: 'high',
      lastUpdated: '2025-09-15T18:55:00Z'
    }
  ];

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const sortedData = [...markerData]?.sort((a, b) => {
    let aVal = a?.[sortBy];
    let bVal = b?.[sortBy];
    
    if (sortBy === 'marker') {
      aVal = a?.marker;
      bVal = b?.marker;
    }
    
    if (typeof aVal === 'string') {
      return sortOrder === 'asc' ? aVal?.localeCompare(bVal) : bVal?.localeCompare(aVal);
    }
    
    return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const getRiskColor = (level) => {
    switch (level) {
      case 'critical': return 'bg-error text-error-foreground';
      case 'high': return 'bg-warning text-warning-foreground';
      case 'moderate': return 'bg-accent text-accent-foreground';
      default: return 'bg-muted text-text-secondary';
    }
  };

  const PopulationHeatmap = ({ populations }) => {
    const maxValue = Math.max(...Object.values(populations));
    
    return (
      <div className="flex space-x-1">
        {Object.entries(populations)?.map(([pop, value]) => (
          <div
            key={pop}
            className="w-4 h-4 rounded-sm"
            style={{
              backgroundColor: `rgba(37, 99, 235, ${value / maxValue})`,
            }}
            title={`${pop}: ${value}%`}
          />
        ))}
      </div>
    );
  };

  const SortIcon = ({ field }) => {
    if (sortBy !== field) return <Icon name="ArrowUpDown" size={14} className="text-text-secondary" />;
    return (
      <Icon 
        name={sortOrder === 'asc' ? "ArrowUp" : "ArrowDown"} 
        size={14} 
        className="text-primary" 
      />
    );
  };

  return (
    <div className={`bg-surface border border-border rounded-lg ${className}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="BarChart3" size={20} className="text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                Genetic Marker Effectiveness
              </h3>
              <p className="text-xs text-text-secondary">
                Ranked by prediction accuracy and population coverage
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="xs"
            iconName="Download"
            iconPosition="left"
          >
            Export Data
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('marker')}
                  className="flex items-center space-x-1 text-xs font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Genetic Marker</span>
                  <SortIcon field="marker" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('effectiveness')}
                  className="flex items-center space-x-1 text-xs font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Effectiveness</span>
                  <SortIcon field="effectiveness" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('coverage')}
                  className="flex items-center space-x-1 text-xs font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Coverage</span>
                  <SortIcon field="coverage" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('interactions')}
                  className="flex items-center space-x-1 text-xs font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Interactions</span>
                  <SortIcon field="interactions" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-medium text-text-secondary">Population Frequency</span>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-medium text-text-secondary">Risk Level</span>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-medium text-text-secondary">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData?.map((marker, index) => (
              <tr 
                key={marker?.id}
                className={`border-b border-border hover:bg-muted/50 transition-colors duration-150 ${
                  selectedMarker === marker?.id ? 'bg-primary/5' : ''
                }`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-md">
                      <span className="text-xs font-bold text-primary">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">
                        {marker?.marker}
                      </div>
                      <div className="text-xs text-text-secondary">
                        {marker?.drugs?.slice(0, 2)?.join(', ')}
                        {marker?.drugs?.length > 2 && ` +${marker?.drugs?.length - 2}`}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold text-text-primary">
                      {marker?.effectiveness}%
                    </span>
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-success transition-all duration-300"
                        style={{ width: `${marker?.effectiveness}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-text-primary">
                      {marker?.coverage}%
                    </span>
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${marker?.coverage}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-text-primary">
                    {marker?.interactions}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <PopulationHeatmap populations={marker?.populations} />
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(marker?.riskLevel)}`}>
                    {marker?.riskLevel}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => setSelectedMarker(selectedMarker === marker?.id ? null : marker?.id)}
                      className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
                      title="View details"
                    >
                      <Icon name="Eye" size={14} className="text-text-secondary" />
                    </button>
                    <button
                      className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
                      title="Export marker data"
                    >
                      <Icon name="Download" size={14} className="text-text-secondary" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Detailed View */}
      {selectedMarker && (
        <div className="p-4 border-t border-border bg-muted/30">
          {(() => {
            const marker = markerData?.find(m => m?.id === selectedMarker);
            return (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-text-primary">
                    {marker?.marker} Detailed Analysis
                  </h4>
                  <button
                    onClick={() => setSelectedMarker(null)}
                    className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
                  >
                    <Icon name="X" size={14} className="text-text-secondary" />
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(marker?.populations)?.map(([pop, value]) => (
                    <div key={pop} className="text-center">
                      <div className="text-lg font-semibold text-text-primary">
                        {value}%
                      </div>
                      <div className="text-xs text-text-secondary capitalize">
                        {pop}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>Associated Drugs: {marker?.drugs?.join(', ')}</span>
                    <span>Last Updated: {new Date(marker.lastUpdated)?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default MarkerEffectivenessTable;