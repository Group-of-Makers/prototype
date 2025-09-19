import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const GeneticMarkerSelector = ({ selectedMarkers, onMarkersChange, className = "" }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const geneticMarkers = [
    { value: 'CYP2D6', label: 'CYP2D6', description: 'Drug metabolism enzyme' },
    { value: 'CYP2C19', label: 'CYP2C19', description: 'Proton pump inhibitor metabolism' },
    { value: 'CYP2C9', label: 'CYP2C9', description: 'Warfarin metabolism' },
    { value: 'SLCO1B1', label: 'SLCO1B1', description: 'Statin transport' },
    { value: 'HLA-B*5701', label: 'HLA-B*5701', description: 'Abacavir hypersensitivity' },
    { value: 'TPMT', label: 'TPMT', description: 'Thiopurine metabolism' },
    { value: 'UGT1A1', label: 'UGT1A1', description: 'Irinotecan metabolism' },
    { value: 'DPYD', label: 'DPYD', description: 'Fluoropyrimidine metabolism' },
    { value: 'VKORC1', label: 'VKORC1', description: 'Warfarin sensitivity' },
    { value: 'CYP3A5', label: 'CYP3A5', description: 'Tacrolimus metabolism' }
  ];

  const markerCategories = [
    { value: 'metabolism', label: 'Drug Metabolism', count: 6 },
    { value: 'transport', label: 'Drug Transport', count: 2 },
    { value: 'hypersensitivity', label: 'Hypersensitivity', count: 1 },
    { value: 'efficacy', label: 'Drug Efficacy', count: 1 }
  ];

  const handleMarkerToggle = (marker) => {
    const newMarkers = selectedMarkers?.includes(marker)
      ? selectedMarkers?.filter(m => m !== marker)
      : [...selectedMarkers, marker];
    onMarkersChange(newMarkers);
  };

  const handleSelectAll = () => {
    onMarkersChange(geneticMarkers?.map(m => m?.value));
  };

  const handleClearAll = () => {
    onMarkersChange([]);
  };

  return (
    <div className={`bg-surface border border-border rounded-lg ${className}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Dna" size={20} className="text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Genetic Markers</h3>
              <p className="text-xs text-text-secondary">
                {selectedMarkers?.length} of {geneticMarkers?.length} selected
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-md hover:bg-muted transition-colors duration-150"
          >
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={16} 
              className="text-text-secondary" 
            />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center space-x-2 mt-3">
          <button
            onClick={handleSelectAll}
            className="px-3 py-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150"
          >
            Select All
          </button>
          <span className="text-text-secondary">•</span>
          <button
            onClick={handleClearAll}
            className="px-3 py-1 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors duration-150"
          >
            Clear All
          </button>
        </div>
      </div>
      {isExpanded && (
        <div className="p-4 space-y-4">
          {/* Category Filters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {markerCategories?.map((category) => (
              <button
                key={category?.value}
                className="p-2 text-left rounded-md border border-border hover:bg-muted transition-colors duration-150"
              >
                <div className="text-xs font-medium text-text-primary">{category?.label}</div>
                <div className="text-xs text-text-secondary">{category?.count} markers</div>
              </button>
            ))}
          </div>

          {/* Marker Selection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {geneticMarkers?.map((marker) => (
              <div
                key={marker?.value}
                className={`p-3 rounded-md border cursor-pointer transition-all duration-150 ${
                  selectedMarkers?.includes(marker?.value)
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onClick={() => handleMarkerToggle(marker?.value)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-text-primary">
                        {marker?.label}
                      </span>
                      {selectedMarkers?.includes(marker?.value) && (
                        <Icon name="Check" size={14} className="text-primary" />
                      )}
                    </div>
                    <p className="text-xs text-text-secondary mt-1">
                      {marker?.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GeneticMarkerSelector;