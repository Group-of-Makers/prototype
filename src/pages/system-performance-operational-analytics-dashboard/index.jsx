import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import SystemKPIWidget from './components/SystemKPIWidget';
import ProcessingVolumeChart from './components/ProcessingVolumeChart';
import SystemHealthPanel from './components/SystemHealthPanel';
import PerformanceMetricsTable from './components/PerformanceMetricsTable';
import GlobalControlsPanel from './components/GlobalControlsPanel';

const SystemPerformanceOperationalAnalyticsDashboard = () => {
  const [selectedEnvironment, setSelectedEnvironment] = useState('production');
  const [selectedTimeRange, setSelectedTimeRange] = useState('day');
  const [autoRefreshInterval, setAutoRefreshInterval] = useState(60);
  const [isAutoRefreshEnabled, setIsAutoRefreshEnabled] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data for KPI widgets
  const kpiData = [
    {
      title: "DNA Processing Throughput",
      value: "847",
      unit: "analyses/hour",
      change: 12.5,
      changeType: "positive",
      icon: "Dna",
      threshold: "Target: 800/hr",
      status: "good",
      description: "Current processing rate"
    },
    {
      title: "Average Analysis Time",
      value: "4.2",
      unit: "minutes",
      change: -8.3,
      changeType: "positive",
      icon: "Clock",
      threshold: "SLA: <5 min",
      status: "good",
      description: "End-to-end processing"
    },
    {
      title: "System Uptime",
      value: "99.97",
      unit: "%",
      change: 0.02,
      changeType: "positive",
      icon: "Activity",
      threshold: "Target: 99.9%",
      status: "good",
      description: "Last 30 days"
    },
    {
      title: "Clinical Decision Response",
      value: "1.8",
      unit: "seconds",
      change: 15.2,
      changeType: "negative",
      icon: "Zap",
      threshold: "SLA: <2 sec",
      status: "warning",
      description: "API response time"
    }
  ];

  // Mock data for processing volume chart
  const generateChartData = () => {
    const data = [];
    const now = new Date();
    const intervals = selectedTimeRange === 'hour' ? 12 : 
                     selectedTimeRange === 'day' ? 24 : 
                     selectedTimeRange === 'week' ? 7 : 30;
    
    for (let i = intervals; i >= 0; i--) {
      const timestamp = new Date(now);
      if (selectedTimeRange === 'hour') {
        timestamp?.setMinutes(timestamp?.getMinutes() - (i * 5));
      } else if (selectedTimeRange === 'day') {
        timestamp?.setHours(timestamp?.getHours() - i);
      } else if (selectedTimeRange === 'week') {
        timestamp?.setDate(timestamp?.getDate() - i);
      } else {
        timestamp?.setDate(timestamp?.getDate() - i);
      }
      
      data?.push({
        timestamp: timestamp?.toISOString(),
        pharmacogenomic: Math.floor(Math.random() * 300) + 200,
        diagnostic: Math.floor(Math.random() * 200) + 150,
        research: Math.floor(Math.random() * 100) + 50,
        capacity: 1000
      });
    }
    return data;
  };

  const [chartData, setChartData] = useState(generateChartData());

  // Mock data for system health metrics
  const healthMetrics = [
    {
      name: "Database Performance",
      value: 45,
      unit: "ms",
      icon: "Database",
      thresholds: { warning: 100, critical: 200 },
      lastUpdated: new Date()
    },
    {
      name: "API Response Time",
      value: 1.2,
      unit: "sec",
      icon: "Zap",
      thresholds: { warning: 2, critical: 5 },
      lastUpdated: new Date()
    },
    {
      name: "EHR Integration",
      value: 98.5,
      unit: "%",
      icon: "Link",
      thresholds: { warning: 95, critical: 90 },
      lastUpdated: new Date()
    },
    {
      name: "Memory Usage",
      value: 72,
      unit: "%",
      icon: "HardDrive",
      thresholds: { warning: 80, critical: 90 },
      lastUpdated: new Date()
    },
    {
      name: "CPU Utilization",
      value: 68,
      unit: "%",
      icon: "Cpu",
      thresholds: { warning: 75, critical: 85 },
      lastUpdated: new Date()
    }
  ];

  // Mock data for performance metrics table
  const metricsData = [
    {
      analysisType: "pharmacogenomic",
      queueStatus: "active",
      throughputPerHour: 324,
      averageProcessingTime: "3.8 min",
      successRate: 98.7,
      errorRate: 1.3,
      queueSize: 45
    },
    {
      analysisType: "diagnostic",
      queueStatus: "active",
      throughputPerHour: 287,
      averageProcessingTime: "4.2 min",
      successRate: 99.2,
      errorRate: 0.8,
      queueSize: 32
    },
    {
      analysisType: "research",
      queueStatus: "warning",
      throughputPerHour: 156,
      averageProcessingTime: "6.1 min",
      successRate: 97.4,
      errorRate: 2.6,
      queueSize: 78
    }
  ];

  // Breadcrumb navigation
  const breadcrumbs = [
    { label: 'DNA Medicine Analytics', path: '/' },
    { label: 'System Performance Dashboard', path: '/system-performance-operational-analytics-dashboard' }
  ];

  // Auto-refresh functionality
  useEffect(() => {
    let interval;
    if (isAutoRefreshEnabled) {
      interval = setInterval(() => {
        setChartData(generateChartData());
        setLastUpdated(new Date());
      }, autoRefreshInterval * 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoRefreshEnabled, autoRefreshInterval, selectedTimeRange]);

  // Update chart data when time range changes
  useEffect(() => {
    setChartData(generateChartData());
  }, [selectedTimeRange]);

  const handleBreadcrumbNavigation = (path) => {
    window.location.href = path;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Breadcrumb Navigation */}
          <div className="mb-6">
            <NavigationBreadcrumb 
              breadcrumbs={breadcrumbs}
              onNavigate={handleBreadcrumbNavigation}
            />
          </div>

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              System Performance & Operational Analytics
            </h1>
            <p className="text-text-secondary">
              Comprehensive operational oversight for DNA analysis processing, system throughput, and clinical decision support effectiveness
            </p>
          </div>

          {/* Global Controls Panel */}
          <GlobalControlsPanel
            selectedEnvironment={selectedEnvironment}
            onEnvironmentChange={setSelectedEnvironment}
            selectedTimeRange={selectedTimeRange}
            onTimeRangeChange={setSelectedTimeRange}
            autoRefreshInterval={autoRefreshInterval}
            onAutoRefreshChange={setAutoRefreshInterval}
            isAutoRefreshEnabled={isAutoRefreshEnabled}
            onToggleAutoRefresh={() => setIsAutoRefreshEnabled(!isAutoRefreshEnabled)}
          />

          {/* KPI Widgets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            {kpiData?.map((kpi, index) => (
              <SystemKPIWidget
                key={index}
                title={kpi?.title}
                value={kpi?.value}
                unit={kpi?.unit}
                change={kpi?.change}
                changeType={kpi?.changeType}
                icon={kpi?.icon}
                threshold={kpi?.threshold}
                status={kpi?.status}
                description={kpi?.description}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 mb-8">
            {/* Processing Volume Chart */}
            <div className="xl:col-span-3">
              <ProcessingVolumeChart 
                data={chartData}
                timeRange={selectedTimeRange}
              />
            </div>

            {/* System Health Panel */}
            <div className="xl:col-span-1">
              <SystemHealthPanel healthMetrics={healthMetrics} />
            </div>
          </div>

          {/* Performance Metrics Table */}
          <div className="mb-8">
            <PerformanceMetricsTable metricsData={metricsData} />
          </div>

          {/* Footer Information */}
          <div className="bg-surface rounded-lg border border-border p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-text-secondary">Continuous Monitoring</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-success mb-2">HIPAA</div>
                <div className="text-sm text-text-secondary">Compliant Infrastructure</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent mb-2">99.9%</div>
                <div className="text-sm text-text-secondary">Uptime SLA</div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-border text-center">
              <p className="text-xs text-text-secondary">
                Last updated: {lastUpdated?.toLocaleString()} | 
                Environment: {selectedEnvironment?.charAt(0)?.toUpperCase() + selectedEnvironment?.slice(1)} | 
                Data retention: 90 days
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SystemPerformanceOperationalAnalyticsDashboard;