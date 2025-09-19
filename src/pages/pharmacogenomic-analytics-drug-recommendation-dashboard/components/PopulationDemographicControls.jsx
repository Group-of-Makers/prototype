import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import { Checkbox } from '../../../components/ui/Checkbox';

const PopulationDemographicControls = ({ selectedFilters, onFiltersChange, className = "" }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const ancestryGroups = [
    { value: 'european', label: 'European', count: 12847, percentage: 45.2 },
    { value: 'asian', label: 'Asian', count: 8934, percentage: 31.4 },
    { value: 'african', label: 'African', count: 4521, percentage: 15.9 },
    { value: 'hispanic', label: 'Hispanic/Latino', count: 1876, percentage: 6.6 },
    { value: 'native_american', label: 'Native American', count: 234, percentage: 0.8 },
    { value: 'mixed', label: 'Mixed Ancestry', count: 156, percentage: 0.5 }
  ];

  const ageGroups = [
    { value: '18-30', label: '18-30 years', count: 5678, percentage: 20.0 },
    { value: '31-45', label: '31-45 years', count: 8934, percentage: 31.4 },
    { value: '46-60', label: '46-60 years', count: 7821, percentage: 27.5 },
    { value: '61-75', label: '61-75 years', count: 4567, percentage: 16.1 },
    { value: '76+', label: '76+ years', count: 1432, percentage: 5.0 }
  ];

  const genderOptions = [
    { value: 'male', label: 'Male', count: 14523, percentage: 51.1 },
    { value: 'female', label: 'Female', count: 13845, percentage: 48.7 },
    { value: 'other', label: 'Other/Not Specified', count: 64, percentage: 0.2 }
  ];

  const comorbidityCategories = [
    { value: 'cardiovascular', label: 'Cardiovascular Disease', count: 8934, severity: 'high' },
    { value: 'diabetes', label: 'Diabetes Mellitus', count: 6721, severity: 'high' },
    { value: 'hypertension', label: 'Hypertension', count: 12456, severity: 'moderate' },
    { value: 'depression', label: 'Depression/Anxiety', count: 4567, severity: 'moderate' },
    { value: 'cancer', label: 'Cancer History', count: 2134, severity: 'high' },
    { value: 'kidney_disease', label: 'Chronic Kidney Disease', count: 1876, severity: 'high' },
    { value: 'liver_disease', label: 'Liver Disease', count: 987, severity: 'high' },
    { value: 'respiratory', label: 'Respiratory Conditions', count: 3456, severity: 'moderate' }
  ];

  const handleFilterChange = (category, value, checked) => {
    const currentFilters = selectedFilters?.[category] || [];
    const newFilters = checked
      ? [...currentFilters, value]
      : currentFilters?.filter(f => f !== value);
    
    onFiltersChange({
      ...selectedFilters,
      [category]: newFilters
    });
  };

  const getSelectedCount = (category) => {
    return selectedFilters?.[category]?.length || 0;
  };

  const getTotalPatients = () => {
    // Mock calculation based on selected filters
    return 28432;
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-error';
      case 'moderate': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-text-secondary';
    }
  };

  return (
    <div className={`bg-surface border border-border rounded-lg ${className}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Users" size={20} className="text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Population Demographics</h3>
              <p className="text-xs text-text-secondary">
                {getTotalPatients()?.toLocaleString()} patients in current cohort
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

        {/* Quick Summary */}
        <div className="flex items-center space-x-4 mt-3 text-xs text-text-secondary">
          <span>Ancestry: {getSelectedCount('ancestry')} selected</span>
          <span>•</span>
          <span>Age Groups: {getSelectedCount('ageGroups')} selected</span>
          <span>•</span>
          <span>Comorbidities: {getSelectedCount('comorbidities')} selected</span>
        </div>
      </div>
      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Ancestry Groups */}
          <div>
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-3">
              Ancestry Groups
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ancestryGroups?.map((group) => (
                <div key={group?.value} className="flex items-center space-x-3">
                  <Checkbox
                    checked={selectedFilters?.ancestry?.includes(group?.value) || false}
                    onChange={(e) => handleFilterChange('ancestry', group?.value, e?.target?.checked)}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-primary">{group?.label}</span>
                      <span className="text-xs text-text-secondary">
                        {group?.count?.toLocaleString()} ({group?.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1 bg-muted rounded-full mt-1">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${group?.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Age Groups */}
          <div>
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-3">
              Age Groups
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ageGroups?.map((group) => (
                <div key={group?.value} className="flex items-center space-x-3">
                  <Checkbox
                    checked={selectedFilters?.ageGroups?.includes(group?.value) || false}
                    onChange={(e) => handleFilterChange('ageGroups', group?.value, e?.target?.checked)}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-primary">{group?.label}</span>
                      <span className="text-xs text-text-secondary">
                        {group?.count?.toLocaleString()} ({group?.percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-1 bg-muted rounded-full mt-1">
                      <div
                        className="h-full bg-accent rounded-full transition-all duration-300"
                        style={{ width: `${group?.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gender Distribution */}
          <div>
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-3">
              Gender Distribution
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {genderOptions?.map((option) => (
                <div key={option?.value} className="flex items-center space-x-3">
                  <Checkbox
                    checked={selectedFilters?.gender?.includes(option?.value) || false}
                    onChange={(e) => handleFilterChange('gender', option?.value, e?.target?.checked)}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-primary">{option?.label}</span>
                      <span className="text-xs text-text-secondary">
                        {option?.percentage}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Comorbidities */}
          <div>
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-3">
              Comorbidity Categories
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {comorbidityCategories?.map((category) => (
                <div key={category?.value} className="flex items-center space-x-3">
                  <Checkbox
                    checked={selectedFilters?.comorbidities?.includes(category?.value) || false}
                    onChange={(e) => handleFilterChange('comorbidities', category?.value, e?.target?.checked)}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-text-primary">{category?.label}</span>
                        <Icon 
                          name="AlertCircle" 
                          size={12} 
                          className={getSeverityColor(category?.severity)} 
                        />
                      </div>
                      <span className="text-xs text-text-secondary">
                        {category?.count?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Filter Actions */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="text-xs text-text-secondary">
                Filters applied to {getTotalPatients()?.toLocaleString()} patients
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onFiltersChange({})}
                  className="px-3 py-1 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors duration-150"
                >
                  Clear All
                </button>
                <button className="px-3 py-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PopulationDemographicControls;