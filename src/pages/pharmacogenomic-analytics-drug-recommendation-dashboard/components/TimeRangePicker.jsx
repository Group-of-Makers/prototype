import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TimeRangePicker = ({ selectedRange, onRangeChange, className = "" }) => {
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  const predefinedRanges = [
    { id: 'last7days', label: 'Last 7 Days', value: 7 },
    { id: 'last30days', label: 'Last 30 Days', value: 30 },
    { id: 'last90days', label: 'Last 90 Days', value: 90 },
    { id: 'last6months', label: 'Last 6 Months', value: 180 },
    { id: 'lastyear', label: 'Last Year', value: 365 },
    { id: 'custom', label: 'Custom Range', value: 'custom' }
  ];

  const clinicalTrialPresets = [
    { id: 'phase1', label: 'Phase I Trial', days: 28, description: 'Safety assessment period' },
    { id: 'phase2', label: 'Phase II Trial', days: 84, description: 'Efficacy evaluation period' },
    { id: 'phase3', label: 'Phase III Trial', days: 365, description: 'Large-scale validation period' },
    { id: 'postmarket', label: 'Post-Market', days: 730, description: 'Post-marketing surveillance' }
  ];

  const handleRangeSelect = (range) => {
    if (range?.value === 'custom') {
      setIsCustomOpen(true);
    } else {
      const endDate = new Date();
      const startDate = new Date();
      startDate?.setDate(endDate?.getDate() - range?.value);
      
      onRangeChange({
        id: range?.id,
        label: range?.label,
        startDate: startDate?.toISOString()?.split('T')?.[0],
        endDate: endDate?.toISOString()?.split('T')?.[0],
        days: range?.value
      });
    }
  };

  const handleCustomRangeApply = () => {
    if (customStartDate && customEndDate) {
      const start = new Date(customStartDate);
      const end = new Date(customEndDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      
      onRangeChange({
        id: 'custom',
        label: `Custom (${days} days)`,
        startDate: customStartDate,
        endDate: customEndDate,
        days: days
      });
      setIsCustomOpen(false);
    }
  };

  const handleTrialPresetSelect = (preset) => {
    const endDate = new Date();
    const startDate = new Date();
    startDate?.setDate(endDate?.getDate() - preset?.days);
    
    onRangeChange({
      id: preset?.id,
      label: preset?.label,
      startDate: startDate?.toISOString()?.split('T')?.[0],
      endDate: endDate?.toISOString()?.split('T')?.[0],
      days: preset?.days
    });
  };

  const formatDateRange = (range) => {
    if (!range) return 'Select time range';
    
    const start = new Date(range.startDate);
    const end = new Date(range.endDate);
    
    return `${start?.toLocaleDateString()} - ${end?.toLocaleDateString()}`;
  };

  return (
    <div className={`bg-surface border border-border rounded-lg ${className}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Calendar" size={20} className="text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Time Range</h3>
              <p className="text-xs text-text-secondary">
                {selectedRange ? formatDateRange(selectedRange) : 'No range selected'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-text-secondary">
              {selectedRange ? `${selectedRange?.days} days` : ''}
            </span>
            <Icon name="ChevronDown" size={16} className="text-text-secondary" />
          </div>
        </div>
      </div>
      <div className="p-4 space-y-4">
        {/* Predefined Ranges */}
        <div>
          <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-2">
            Quick Select
          </h4>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
            {predefinedRanges?.map((range) => (
              <button
                key={range?.id}
                onClick={() => handleRangeSelect(range)}
                className={`p-2 text-left rounded-md border transition-all duration-150 ${
                  selectedRange?.id === range?.id
                    ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 text-text-secondary hover:text-text-primary'
                }`}
              >
                <div className="text-xs font-medium">{range?.label}</div>
                {range?.value !== 'custom' && (
                  <div className="text-xs opacity-75">{range?.value} days</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Clinical Trial Presets */}
        <div>
          <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-2">
            Clinical Trial Periods
          </h4>
          <div className="space-y-2">
            {clinicalTrialPresets?.map((preset) => (
              <button
                key={preset?.id}
                onClick={() => handleTrialPresetSelect(preset)}
                className={`w-full p-3 text-left rounded-md border transition-all duration-150 ${
                  selectedRange?.id === preset?.id
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-text-primary">
                      {preset?.label}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {preset?.description}
                    </div>
                  </div>
                  <div className="text-xs text-text-secondary">
                    {preset?.days} days
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Date Range */}
        {isCustomOpen && (
          <div className="p-3 bg-muted/30 rounded-lg border border-border">
            <h4 className="text-xs font-medium text-text-secondary uppercase tracking-wide mb-3">
              Custom Date Range
            </h4>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-text-secondary mb-1">Start Date</label>
                  <input
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e?.target?.value)}
                    className="w-full px-3 py-2 text-sm border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs text-text-secondary mb-1">End Date</label>
                  <input
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e?.target?.value)}
                    className="w-full px-3 py-2 text-sm border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="default"
                  size="xs"
                  onClick={handleCustomRangeApply}
                  disabled={!customStartDate || !customEndDate}
                >
                  Apply Range
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => setIsCustomOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Data Refresh Info */}
        <div className="pt-3 border-t border-border">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <div className="flex items-center space-x-2">
              <Icon name="RefreshCw" size={12} />
              <span>Data refreshes every 30 minutes</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>Synchronized</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeRangePicker;