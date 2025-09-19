import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import GeneticMarkerSelector from './components/GeneticMarkerSelector';
import DrugCategoryFilters from './components/DrugCategoryFilters';
import MetricsStrip from './components/MetricsStrip';
import GeneticOutcomeScatterPlot from './components/GeneticOutcomeScatterPlot';
import MarkerEffectivenessTable from './components/MarkerEffectivenessTable';
import PharmacogenomicHeatmap from './components/PharmacogenomicHeatmap';
import TimeRangePicker from './components/TimeRangePicker';
import PopulationDemographicControls from './components/PopulationDemographicControls';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const PharmacogenomicAnalyticsDashboard = () => {
  const [selectedMarkers, setSelectedMarkers] = useState(['CYP2D6', 'CYP2C19', 'CYP2C9']);
  const [selectedCategories, setSelectedCategories] = useState(['cardiovascular', 'psychiatric']);
  const [selectedTimeRange, setSelectedTimeRange] = useState(null);
  const [demographicFilters, setDemographicFilters] = useState({
    ancestry: ['european', 'asian'],
    ageGroups: ['31-45', '46-60'],
    gender: ['male', 'female'],
    comorbidities: ['cardiovascular', 'diabetes']
  });
  const [isExporting, setIsExporting] = useState(false);

  // Initialize default time range
  useEffect(() => {
    const defaultRange = {
      id: 'last90days',
      label: 'Last 90 Days',
      startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)?.toISOString()?.split('T')?.[0],
      endDate: new Date()?.toISOString()?.split('T')?.[0],
      days: 90
    };
    setSelectedTimeRange(defaultRange);
  }, []);

  const breadcrumbs = [
    { 
      label: 'DNA Medicine Analytics', 
      path: '/', 
      context: 'Clinical Intelligence Platform' 
    },
    { 
      label: 'Pharmacogenomic Analytics', 
      context: 'Drug Recommendation Dashboard',
      metadata: ['Research Mode', 'Real-time Data']
    }
  ];

  const handleExportData = async () => {
    setIsExporting(true);
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
      // In a real application, this would trigger a download
      console.log('Exporting pharmacogenomic analytics data...');
    }, 2000);
  };

  const handleNavigate = (path, breadcrumb) => {
    if (path === '/') {
      window.location.href = '/patient-safety-treatment-monitoring-dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <NavigationBreadcrumb 
              breadcrumbs={breadcrumbs}
              onNavigate={handleNavigate}
              className="mb-4"
            />
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-text-primary mb-2">
                  Pharmacogenomic Analytics & Drug Recommendation Dashboard
                </h1>
                <p className="text-text-secondary">
                  Analyze drug recommendation accuracy and genetic marker effectiveness through comprehensive data exploration
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  iconName="RefreshCw"
                  iconPosition="left"
                  size="sm"
                >
                  Refresh Data
                </Button>
                <Button
                  variant="default"
                  iconName="Download"
                  iconPosition="left"
                  size="sm"
                  loading={isExporting}
                  onClick={handleExportData}
                >
                  Export Research Data
                </Button>
              </div>
            </div>
          </div>

          {/* Control Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            {/* Left Controls */}
            <div className="lg:col-span-8 space-y-4">
              <GeneticMarkerSelector
                selectedMarkers={selectedMarkers}
                onMarkersChange={setSelectedMarkers}
              />
              <DrugCategoryFilters
                selectedCategories={selectedCategories}
                onCategoriesChange={setSelectedCategories}
              />
            </div>
            
            {/* Right Controls */}
            <div className="lg:col-span-4 space-y-4">
              <TimeRangePicker
                selectedRange={selectedTimeRange}
                onRangeChange={setSelectedTimeRange}
              />
              <PopulationDemographicControls
                selectedFilters={demographicFilters}
                onFiltersChange={setDemographicFilters}
              />
            </div>
          </div>

          {/* Metrics Overview */}
          <MetricsStrip className="mb-6" />

          {/* Main Analytics Content */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
            {/* Primary Analysis Area */}
            <div className="xl:col-span-8">
              <GeneticOutcomeScatterPlot />
            </div>
            
            {/* Side Panel */}
            <div className="xl:col-span-4">
              <MarkerEffectivenessTable />
            </div>
          </div>

          {/* Full-Width Heatmap */}
          <PharmacogenomicHeatmap className="mb-6" />

          {/* Data Quality & Status */}
          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-text-primary">
                    Genomic Database Synchronized
                  </span>
                </div>
                <span className="text-text-secondary">•</span>
                <span className="text-sm text-text-secondary">
                  Last updated: {new Date()?.toLocaleTimeString()}
                </span>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-text-secondary">
                <div className="flex items-center space-x-2">
                  <Icon name="Database" size={16} />
                  <span>1000 Genomes Project</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} />
                  <span>PharmGKB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} />
                  <span>HIPAA Compliant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PharmacogenomicAnalyticsDashboard;