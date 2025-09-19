import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import PopulationMetricsCard from './components/PopulationMetricsCard';
import PopulationFilters from './components/PopulationFilters';
import GeographicHeatmap from './components/GeographicHeatmap';
import PopulationComparisonChart from './components/PopulationComparisonChart';
import OutcomesCorrelationMatrix from './components/OutcomesCorrelationMatrix';
import ExportControls from './components/ExportControls';

const PopulationHealthGenomicsOutcomesDashboard = () => {
  const [selectedFilters, setSelectedFilters] = useState({
    ancestry: [],
    ageGroup: [],
    geographic: [],
    geneticMarkers: [],
    timeRange: '12months'
  });
  
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Update last updated timestamp
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 300000); // Update every 5 minutes

    return () => clearInterval(interval);
  }, []);

  // Mock primary metrics data
  const primaryMetrics = [
    {
      title: 'Population Coverage',
      value: '2.4M',
      unit: 'patients',
      change: '+12.3%',
      changeType: 'positive',
      icon: 'Users',
      description: 'Total patients with genomic data across all populations',
      confidenceInterval: '2.35M - 2.45M'
    },
    {
      title: 'Genetic Diversity Index',
      value: '0.847',
      unit: 'GDI',
      change: '+0.023',
      changeType: 'positive',
      icon: 'Dna',
      description: 'Population-weighted genetic diversity across all cohorts',
      confidenceInterval: '0.834 - 0.860'
    },
    {
      title: 'Treatment Response Variation',
      value: '23.4%',
      unit: 'CV',
      change: '-2.1%',
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'Coefficient of variation in treatment response across populations',
      confidenceInterval: '21.8% - 25.0%'
    },
    {
      title: 'Health Outcome Disparities',
      value: '18.7%',
      unit: 'gap',
      change: '-3.2%',
      changeType: 'positive',
      icon: 'AlertTriangle',
      description: 'Outcome gap between highest and lowest performing populations',
      confidenceInterval: '16.9% - 20.5%'
    }
  ];

  const breadcrumbs = [
    { label: 'DNA Medicine Analytics', path: '/' },
    { label: 'Population Health', path: '/population-health-genomics-outcomes-dashboard' },
    { 
      label: 'Genomics & Outcomes Dashboard',
      context: selectedRegion ? selectedRegion?.name : 'All Regions',
      metadata: selectedFilters?.ancestry?.length > 0 ? [`${selectedFilters?.ancestry?.length} ancestry groups`] : []
    }
  ];

  const handleFiltersChange = (newFilters) => {
    setSelectedFilters(newFilters);
  };

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
  };

  const handleExport = (exportData) => {
    console.log('Exporting data:', exportData);
    // In a real application, this would trigger the actual export process
  };

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Breadcrumb Navigation */}
          <NavigationBreadcrumb 
            breadcrumbs={breadcrumbs}
            onNavigate={handleNavigation}
            className="mb-6"
          />

          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">
                Population Health Genomics & Outcomes Dashboard
              </h1>
              <p className="text-text-secondary">
                Analyze genetic trends, treatment patterns, and outcomes across diverse patient populations for strategic healthcare planning
              </p>
            </div>
            
            <div className="text-right">
              <p className="text-sm text-text-secondary">Last Updated</p>
              <p className="text-sm font-medium text-text-primary">
                {lastUpdated?.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Population Filters */}
          <PopulationFilters 
            onFiltersChange={handleFiltersChange}
            className="mb-8"
          />

          {/* Primary Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {primaryMetrics?.map((metric, index) => (
              <PopulationMetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                unit={metric?.unit}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                description={metric?.description}
                confidenceInterval={metric?.confidenceInterval}
              />
            ))}
          </div>

          {/* Main Visualization Area */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mb-8">
            {/* Geographic Heatmap - 8 columns */}
            <div className="xl:col-span-8">
              <GeographicHeatmap 
                selectedFilters={selectedFilters}
                onRegionClick={handleRegionClick}
              />
            </div>

            {/* Side Panel - 4 columns */}
            <div className="xl:col-span-4 space-y-6">
              <PopulationComparisonChart 
                selectedFilters={selectedFilters}
              />
              
              <ExportControls 
                selectedFilters={selectedFilters}
                onExport={handleExport}
              />
            </div>
          </div>

          {/* Outcomes Correlation Matrix */}
          <OutcomesCorrelationMatrix 
            selectedFilters={selectedFilters}
            className="mb-8"
          />

          {/* Footer Information */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-text-secondary">
              <div>
                <h4 className="font-semibold text-text-primary mb-2">Data Sources</h4>
                <ul className="space-y-1">
                  <li>• 1000 Genomes Project</li>
                  <li>• PharmGKB Database</li>
                  <li>• EHR Treatment Outcomes</li>
                  <li>• Population Health Registries</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-text-primary mb-2">Update Frequency</h4>
                <ul className="space-y-1">
                  <li>• Population metrics: Daily</li>
                  <li>• Genetic markers: Weekly</li>
                  <li>• Treatment outcomes: Real-time</li>
                  <li>• Correlation analysis: Weekly</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-text-primary mb-2">Compliance & Security</h4>
                <ul className="space-y-1">
                  <li>• HIPAA Compliant</li>
                  <li>• FDA Validated</li>
                  <li>• SOC 2 Type II</li>
                  <li>• End-to-end Encryption</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 pt-4 border-t border-border text-center">
              <p className="text-xs text-text-secondary">
                © {new Date()?.getFullYear()} DNA Medicine Analytics. All rights reserved. 
                Population health data aggregated and de-identified in compliance with applicable privacy regulations.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PopulationHealthGenomicsOutcomesDashboard;