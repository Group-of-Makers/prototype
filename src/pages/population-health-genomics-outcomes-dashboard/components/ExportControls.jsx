import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ExportControls = ({ selectedFilters, onExport, className = "" }) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportType, setExportType] = useState('summary');
  const [isExporting, setIsExporting] = useState(false);

  const exportFormatOptions = [
    { value: 'pdf', label: 'PDF Report' },
    { value: 'excel', label: 'Excel Workbook' },
    { value: 'csv', label: 'CSV Data' },
    { value: 'json', label: 'JSON Dataset' },
    { value: 'png', label: 'PNG Images' }
  ];

  const exportTypeOptions = [
    { value: 'summary', label: 'Executive Summary' },
    { value: 'detailed', label: 'Detailed Analysis' },
    { value: 'raw_data', label: 'Raw Dataset' },
    { value: 'statistical', label: 'Statistical Report' },
    { value: 'epidemiological', label: 'Epidemiological Report' },
    { value: 'policy', label: 'Policy Brief' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate mock export data based on selections
      const exportData = {
        format: exportFormat,
        type: exportType,
        filters: selectedFilters,
        timestamp: new Date()?.toISOString(),
        filename: `population-health-genomics-${exportType}-${Date.now()}.${exportFormat}`
      };
      
      onExport(exportData);
      
      // Show success message (in real app, this would trigger actual download)
      alert(`Export completed: ${exportData?.filename}`);
      
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const getExportDescription = () => {
    const descriptions = {
      summary: 'High-level overview with key metrics and trends for executive review',
      detailed: 'Comprehensive analysis including all visualizations and statistical details',
      raw_data: 'Complete dataset with all data points for further analysis',
      statistical: 'Statistical analysis report with correlation matrices and significance tests',
      epidemiological: 'Population health report formatted for epidemiological studies',
      policy: 'Policy-focused brief with recommendations and actionable insights'
    };
    
    return descriptions?.[exportType] || '';
  };

  const getFormatIcon = (format) => {
    const icons = {
      pdf: 'FileText',
      excel: 'Sheet',
      csv: 'Database',
      json: 'Code',
      png: 'Image'
    };
    
    return icons?.[format] || 'Download';
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="Download" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-text-primary">Export & Reports</h3>
      </div>
      <div className="space-y-4">
        {/* Export Type Selection */}
        <Select
          label="Report Type"
          description={getExportDescription()}
          options={exportTypeOptions}
          value={exportType}
          onChange={setExportType}
        />

        {/* Export Format Selection */}
        <Select
          label="Export Format"
          options={exportFormatOptions}
          value={exportFormat}
          onChange={setExportFormat}
        />

        {/* Applied Filters Summary */}
        <div className="p-3 bg-muted rounded-lg">
          <h4 className="text-sm font-semibold text-text-primary mb-2">Applied Filters</h4>
          <div className="space-y-1 text-xs text-text-secondary">
            {selectedFilters?.ancestry?.length > 0 && (
              <p>Ancestry: {selectedFilters?.ancestry?.join(', ')}</p>
            )}
            {selectedFilters?.ageGroup?.length > 0 && (
              <p>Age Groups: {selectedFilters?.ageGroup?.join(', ')}</p>
            )}
            {selectedFilters?.geographic?.length > 0 && (
              <p>Regions: {selectedFilters?.geographic?.join(', ')}</p>
            )}
            {selectedFilters?.geneticMarkers?.length > 0 && (
              <p>Genetic Markers: {selectedFilters?.geneticMarkers?.join(', ')}</p>
            )}
            <p>Time Range: {selectedFilters?.timeRange || 'Last 12 months'}</p>
            
            {(!selectedFilters || Object.keys(selectedFilters)?.length === 0) && (
              <p className="italic">No filters applied - full population data</p>
            )}
          </div>
        </div>

        {/* Export Button */}
        <Button
          onClick={handleExport}
          loading={isExporting}
          iconName={getFormatIcon(exportFormat)}
          iconPosition="left"
          fullWidth
          className="mt-4"
        >
          {isExporting ? 'Generating Export...' : `Export ${exportFormat?.toUpperCase()} Report`}
        </Button>

        {/* Quick Export Options */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Quick Exports</h4>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              iconName="FileText"
              iconPosition="left"
              onClick={() => {
                setExportType('summary');
                setExportFormat('pdf');
                handleExport();
              }}
              disabled={isExporting}
            >
              PDF Summary
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              iconName="Sheet"
              iconPosition="left"
              onClick={() => {
                setExportType('raw_data');
                setExportFormat('excel');
                handleExport();
              }}
              disabled={isExporting}
            >
              Excel Data
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              iconName="BarChart3"
              iconPosition="left"
              onClick={() => {
                setExportType('statistical');
                setExportFormat('pdf');
                handleExport();
              }}
              disabled={isExporting}
            >
              Statistical Report
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              iconName="Users"
              iconPosition="left"
              onClick={() => {
                setExportType('epidemiological');
                setExportFormat('pdf');
                handleExport();
              }}
              disabled={isExporting}
            >
              Epi Report
            </Button>
          </div>
        </div>

        {/* Export History */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Recent Exports</h4>
          <div className="space-y-2">
            {[
              { name: 'Population Health Summary - Sept 2025', date: '2025-09-14', format: 'PDF' },
              { name: 'Genetic Markers Dataset', date: '2025-09-12', format: 'Excel' },
              { name: 'Correlation Analysis Report', date: '2025-09-10', format: 'PDF' }
            ]?.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
                <div className="flex items-center space-x-2">
                  <Icon name={getFormatIcon(item?.format?.toLowerCase())} size={14} className="text-text-secondary" />
                  <div>
                    <p className="text-xs font-medium text-text-primary">{item?.name}</p>
                    <p className="text-xs text-text-secondary">{item?.date}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Download"
                  onClick={() => alert(`Downloading ${item?.name}`)}
                >
                  Download
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportControls;