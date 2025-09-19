import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const PopulationFilters = ({ onFiltersChange, className = "" }) => {
  const [filters, setFilters] = useState({
    ancestry: [],
    ageGroup: [],
    geographic: [],
    geneticMarkers: [],
    timeRange: '12months'
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const ancestryOptions = [
    { value: 'european', label: 'European' },
    { value: 'african', label: 'African' },
    { value: 'asian', label: 'East Asian' },
    { value: 'hispanic', label: 'Hispanic/Latino' },
    { value: 'native_american', label: 'Native American' },
    { value: 'middle_eastern', label: 'Middle Eastern' },
    { value: 'south_asian', label: 'South Asian' },
    { value: 'mixed', label: 'Mixed Ancestry' }
  ];

  const ageGroupOptions = [
    { value: '0-17', label: 'Pediatric (0-17)' },
    { value: '18-34', label: 'Young Adult (18-34)' },
    { value: '35-54', label: 'Middle Age (35-54)' },
    { value: '55-74', label: 'Older Adult (55-74)' },
    { value: '75+', label: 'Elderly (75+)' }
  ];

  const geographicOptions = [
    { value: 'northeast', label: 'Northeast' },
    { value: 'southeast', label: 'Southeast' },
    { value: 'midwest', label: 'Midwest' },
    { value: 'southwest', label: 'Southwest' },
    { value: 'west', label: 'West' },
    { value: 'pacific', label: 'Pacific' },
    { value: 'urban', label: 'Urban Areas' },
    { value: 'rural', label: 'Rural Areas' }
  ];

  const geneticMarkerOptions = [
    { value: 'cyp2d6', label: 'CYP2D6 Variants' },
    { value: 'cyp2c19', label: 'CYP2C19 Variants' },
    { value: 'cyp2c9', label: 'CYP2C9 Variants' },
    { value: 'slco1b1', label: 'SLCO1B1 Variants' },
    { value: 'dpyd', label: 'DPYD Variants' },
    { value: 'tpmt', label: 'TPMT Variants' },
    { value: 'ugt1a1', label: 'UGT1A1 Variants' },
    { value: 'vkorc1', label: 'VKORC1 Variants' }
  ];

  const timeRangeOptions = [
    { value: '3months', label: 'Last 3 Months' },
    { value: '6months', label: 'Last 6 Months' },
    { value: '12months', label: 'Last 12 Months' },
    { value: '2years', label: 'Last 2 Years' },
    { value: '5years', label: 'Last 5 Years' },
    { value: 'all', label: 'All Time' }
  ];

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      ancestry: [],
      ageGroup: [],
      geographic: [],
      geneticMarkers: [],
      timeRange: '12months'
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFilterCount = () => {
    return filters?.ancestry?.length + filters?.ageGroup?.length + 
           filters?.geographic?.length + filters?.geneticMarkers?.length;
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Population Filters</h3>
          {getActiveFilterCount() > 0 && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              {getActiveFilterCount()} active
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            disabled={getActiveFilterCount() === 0}
          >
            Clear All
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Time Range - Always visible */}
        <Select
          label="Time Range"
          options={timeRangeOptions}
          value={filters?.timeRange}
          onChange={(value) => handleFilterChange('timeRange', value)}
          className="col-span-1"
        />

        {/* Ancestry Filter */}
        <Select
          label="Ancestry"
          options={ancestryOptions}
          value={filters?.ancestry}
          onChange={(value) => handleFilterChange('ancestry', value)}
          multiple
          searchable
          clearable
          placeholder="Select ancestry groups"
          className="col-span-1"
        />

        {/* Expanded filters */}
        {(isExpanded || window.innerWidth >= 1024) && (
          <>
            <Select
              label="Age Groups"
              options={ageGroupOptions}
              value={filters?.ageGroup}
              onChange={(value) => handleFilterChange('ageGroup', value)}
              multiple
              clearable
              placeholder="Select age groups"
              className="col-span-1"
            />

            <Select
              label="Geographic Region"
              options={geographicOptions}
              value={filters?.geographic}
              onChange={(value) => handleFilterChange('geographic', value)}
              multiple
              searchable
              clearable
              placeholder="Select regions"
              className="col-span-1"
            />

            <Select
              label="Genetic Markers"
              options={geneticMarkerOptions}
              value={filters?.geneticMarkers}
              onChange={(value) => handleFilterChange('geneticMarkers', value)}
              multiple
              searchable
              clearable
              placeholder="Select markers"
              className="col-span-2"
            />
          </>
        )}
      </div>
      {/* Quick Filter Chips */}
      {getActiveFilterCount() > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
          {filters?.ancestry?.map(ancestry => (
            <div key={ancestry} className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-xs">
              <span>{ancestryOptions?.find(opt => opt?.value === ancestry)?.label}</span>
              <button
                onClick={() => handleFilterChange('ancestry', filters?.ancestry?.filter(a => a !== ancestry))}
                className="hover:bg-primary/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          ))}
          
          {filters?.ageGroup?.map(age => (
            <div key={age} className="flex items-center space-x-1 bg-accent/10 text-accent px-2 py-1 rounded-md text-xs">
              <span>{ageGroupOptions?.find(opt => opt?.value === age)?.label}</span>
              <button
                onClick={() => handleFilterChange('ageGroup', filters?.ageGroup?.filter(a => a !== age))}
                className="hover:bg-accent/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PopulationFilters;