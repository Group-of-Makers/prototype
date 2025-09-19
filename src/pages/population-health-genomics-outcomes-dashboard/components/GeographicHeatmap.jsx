import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const GeographicHeatmap = ({ selectedFilters, onRegionClick, className = "" }) => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewMode, setViewMode] = useState('frequency'); // frequency, outcomes, diversity

  // Mock geographic data with genetic marker frequencies and outcomes
  const mockRegionData = [
    {
      id: 'northeast',
      name: 'Northeast',
      coordinates: { x: 85, y: 15 },
      population: 56000000,
      geneticDiversity: 0.78,
      markerFrequency: {
        cyp2d6: 0.23,
        cyp2c19: 0.31,
        cyp2c9: 0.15,
        slco1b1: 0.18
      },
      treatmentOutcomes: {
        effectiveness: 0.84,
        adverseEvents: 0.12,
        responseRate: 0.76
      },
      demographics: {
        european: 0.65,
        african: 0.12,
        hispanic: 0.15,
        asian: 0.08
      }
    },
    {
      id: 'southeast',
      name: 'Southeast',
      coordinates: { x: 75, y: 45 },
      population: 84000000,
      geneticDiversity: 0.82,
      markerFrequency: {
        cyp2d6: 0.28,
        cyp2c19: 0.35,
        cyp2c9: 0.19,
        slco1b1: 0.22
      },
      treatmentOutcomes: {
        effectiveness: 0.79,
        adverseEvents: 0.15,
        responseRate: 0.71
      },
      demographics: {
        european: 0.58,
        african: 0.22,
        hispanic: 0.12,
        asian: 0.08
      }
    },
    {
      id: 'midwest',
      name: 'Midwest',
      coordinates: { x: 55, y: 25 },
      population: 68000000,
      geneticDiversity: 0.71,
      markerFrequency: {
        cyp2d6: 0.21,
        cyp2c19: 0.28,
        cyp2c9: 0.14,
        slco1b1: 0.16
      },
      treatmentOutcomes: {
        effectiveness: 0.81,
        adverseEvents: 0.11,
        responseRate: 0.74
      },
      demographics: {
        european: 0.72,
        african: 0.11,
        hispanic: 0.09,
        asian: 0.08
      }
    },
    {
      id: 'southwest',
      name: 'Southwest',
      coordinates: { x: 35, y: 55 },
      population: 42000000,
      geneticDiversity: 0.85,
      markerFrequency: {
        cyp2d6: 0.32,
        cyp2c19: 0.38,
        cyp2c9: 0.24,
        slco1b1: 0.26
      },
      treatmentOutcomes: {
        effectiveness: 0.77,
        adverseEvents: 0.16,
        responseRate: 0.69
      },
      demographics: {
        european: 0.45,
        african: 0.08,
        hispanic: 0.38,
        asian: 0.09
      }
    },
    {
      id: 'west',
      name: 'West',
      coordinates: { x: 15, y: 35 },
      population: 78000000,
      geneticDiversity: 0.89,
      markerFrequency: {
        cyp2d6: 0.29,
        cyp2c19: 0.33,
        cyp2c9: 0.21,
        slco1b1: 0.24
      },
      treatmentOutcomes: {
        effectiveness: 0.82,
        adverseEvents: 0.13,
        responseRate: 0.75
      },
      demographics: {
        european: 0.52,
        african: 0.06,
        hispanic: 0.22,
        asian: 0.20
      }
    }
  ];

  const getRegionColor = (region) => {
    let intensity = 0;
    
    switch (viewMode) {
      case 'frequency':
        intensity = region?.markerFrequency?.cyp2d6; // Use primary marker as example
        break;
      case 'outcomes':
        intensity = region?.treatmentOutcomes?.effectiveness;
        break;
      case 'diversity':
        intensity = region?.geneticDiversity;
        break;
      default:
        intensity = 0.5;
    }

    const opacity = Math.max(0.3, intensity);
    return `rgba(37, 99, 235, ${opacity})`; // Blue with varying opacity
  };

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    onRegionClick(region);
  };

  const handleZoomIn = () => {
    setZoomLevel(Math.min(zoomLevel * 1.5, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(Math.max(zoomLevel / 1.5, 0.5));
  };

  const resetZoom = () => {
    setZoomLevel(1);
    setSelectedRegion(null);
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="Map" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Geographic Distribution</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* View Mode Toggle */}
          <div className="flex bg-muted rounded-lg p-1">
            {[
              { key: 'frequency', label: 'Frequency', icon: 'BarChart3' },
              { key: 'outcomes', label: 'Outcomes', icon: 'TrendingUp' },
              { key: 'diversity', label: 'Diversity', icon: 'Shuffle' }
            ]?.map(mode => (
              <button
                key={mode?.key}
                onClick={() => setViewMode(mode?.key)}
                className={`flex items-center space-x-1 px-3 py-1 rounded-md text-xs font-medium transition-colors duration-150 ${
                  viewMode === mode?.key
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon name={mode?.icon} size={12} />
                <span className="hidden sm:inline">{mode?.label}</span>
              </button>
            ))}
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
            <button
              onClick={handleZoomOut}
              className="p-1 rounded-md hover:bg-background transition-colors duration-150"
              disabled={zoomLevel <= 0.5}
            >
              <Icon name="ZoomOut" size={14} />
            </button>
            <button
              onClick={resetZoom}
              className="px-2 py-1 text-xs font-medium rounded-md hover:bg-background transition-colors duration-150"
            >
              {Math.round(zoomLevel * 100)}%
            </button>
            <button
              onClick={handleZoomIn}
              className="p-1 rounded-md hover:bg-background transition-colors duration-150"
              disabled={zoomLevel >= 3}
            >
              <Icon name="ZoomIn" size={14} />
            </button>
          </div>
        </div>
      </div>
      {/* Map Container */}
      <div className="relative bg-muted rounded-lg overflow-hidden" style={{ height: '400px' }}>
        <div 
          className="relative w-full h-full transition-transform duration-300"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* SVG Map */}
          <svg
            viewBox="0 0 100 70"
            className="w-full h-full"
            style={{ minHeight: '400px' }}
          >
            {mockRegionData?.map(region => (
              <g key={region?.id}>
                {/* Region Circle */}
                <circle
                  cx={region?.coordinates?.x}
                  cy={region?.coordinates?.y}
                  r={Math.sqrt(region?.population / 1000000) * 2}
                  fill={getRegionColor(region)}
                  stroke={selectedRegion?.id === region?.id ? '#2563eb' : '#e2e8f0'}
                  strokeWidth={selectedRegion?.id === region?.id ? 2 : 1}
                  className="cursor-pointer hover:stroke-primary transition-all duration-200"
                  onClick={() => handleRegionClick(region)}
                />
                
                {/* Region Label */}
                <text
                  x={region?.coordinates?.x}
                  y={region?.coordinates?.y + Math.sqrt(region?.population / 1000000) * 2 + 3}
                  textAnchor="middle"
                  className="text-xs fill-text-primary font-medium pointer-events-none"
                >
                  {region?.name}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-surface border border-border rounded-lg p-3 shadow-lg">
          <h4 className="text-xs font-semibold text-text-primary mb-2">
            {viewMode === 'frequency' && 'Marker Frequency'}
            {viewMode === 'outcomes' && 'Treatment Effectiveness'}
            {viewMode === 'diversity' && 'Genetic Diversity'}
          </h4>
          <div className="flex items-center space-x-2 text-xs text-text-secondary">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-primary opacity-30"></div>
              <span>Low</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-primary opacity-60"></div>
              <span>Medium</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-primary opacity-90"></div>
              <span>High</span>
            </div>
          </div>
        </div>
      </div>
      {/* Selected Region Details */}
      {selectedRegion && (
        <div className="mt-6 p-4 bg-muted rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-text-primary">{selectedRegion?.name} Region</h4>
            <button
              onClick={() => setSelectedRegion(null)}
              className="p-1 rounded-md hover:bg-background transition-colors duration-150"
            >
              <Icon name="X" size={14} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-text-secondary">Population</span>
              <p className="font-semibold text-text-primary">
                {(selectedRegion?.population / 1000000)?.toFixed(1)}M
              </p>
            </div>
            <div>
              <span className="text-text-secondary">Genetic Diversity</span>
              <p className="font-semibold text-text-primary">
                {(selectedRegion?.geneticDiversity * 100)?.toFixed(1)}%
              </p>
            </div>
            <div>
              <span className="text-text-secondary">Treatment Effectiveness</span>
              <p className="font-semibold text-text-primary">
                {(selectedRegion?.treatmentOutcomes?.effectiveness * 100)?.toFixed(1)}%
              </p>
            </div>
            <div>
              <span className="text-text-secondary">Adverse Events</span>
              <p className="font-semibold text-text-primary">
                {(selectedRegion?.treatmentOutcomes?.adverseEvents * 100)?.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeographicHeatmap;