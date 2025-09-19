import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import NavigationBreadcrumb from '../../components/ui/NavigationBreadcrumb';
import AlertBanner from './components/AlertBanner';
import KPICard from './components/KPICard';
import TreatmentOutcomesChart from './components/TreatmentOutcomesChart';
import RealTimeAlertFeed from './components/RealTimeAlertFeed';
import PatientTreatmentGrid from './components/PatientTreatmentGrid';

const PatientSafetyDashboard = () => {
  const [activeAlerts, setActiveAlerts] = useState([]);
  const [kpiData, setKpiData] = useState({});
  const [chartData, setChartData] = useState([]);
  const [realtimeAlerts, setRealtimeAlerts] = useState([]);
  const [patientData, setPatientData] = useState([]);

  // Mock data initialization
  useEffect(() => {
    // Mock active alerts for banner
    const mockActiveAlerts = [
      {
        id: 1,
        severity: 'critical',
        type: 'Drug Contraindication',
        patient: 'PT-A4521',
        message: 'Warfarin contraindicated with CYP2C9*3/*3 genotype - 90% reduced metabolism detected',
        drug: 'Warfarin',
        geneticMarker: 'CYP2C9*3/*3',
        timestamp: new Date(Date.now() - 300000)
      },
      {
        id: 2,
        severity: 'warning',
        type: 'Dosage Alert',
        patient: 'PT-B7832',
        message: 'Codeine metabolism significantly reduced - consider alternative analgesic',
        drug: 'Codeine',
        geneticMarker: 'CYP2D6*4/*4',
        timestamp: new Date(Date.now() - 900000)
      }
    ];

    // Mock KPI data
    const mockKpiData = {
      adverseEventRate: {
        value: '2.3',
        unit: '%',
        trend: 'down',
        trendValue: '-0.5%',
        sparklineData: [3.1, 2.8, 2.9, 2.5, 2.3, 2.1, 2.3]
      },
      treatmentSuccessRate: {
        value: '94.7',
        unit: '%',
        trend: 'up',
        trendValue: '+2.1%',
        sparklineData: [92.1, 92.8, 93.2, 93.9, 94.1, 94.5, 94.7]
      },
      drugRecommendationAccuracy: {
        value: '97.2',
        unit: '%',
        trend: 'up',
        trendValue: '+1.3%',
        sparklineData: [95.8, 96.1, 96.4, 96.8, 97.0, 97.1, 97.2]
      },
      activeSafetyAlerts: {
        value: '23',
        unit: 'alerts',
        trend: 'down',
        trendValue: '-8',
        sparklineData: [31, 28, 26, 25, 24, 22, 23]
      }
    };

    // Mock chart data
    const mockChartData = [
      { date: '2025-09-09', successRate: 92.1, adverseEvents: 12 },
      { date: '2025-09-10', successRate: 92.8, adverseEvents: 10 },
      { date: '2025-09-11', successRate: 93.2, adverseEvents: 11 },
      { date: '2025-09-12', successRate: 93.9, adverseEvents: 8 },
      { date: '2025-09-13', successRate: 94.1, adverseEvents: 9 },
      { date: '2025-09-14', successRate: 94.5, adverseEvents: 7 },
      { date: '2025-09-15', successRate: 94.7, adverseEvents: 6 }
    ];

    // Mock realtime alerts
    const mockRealtimeAlerts = [
      {
        id: 1,
        severity: 'critical',
        type: 'Drug Contraindication',
        patient: 'PT-A4521',
        message: 'Warfarin contraindicated with CYP2C9*3/*3 genotype',
        drug: 'Warfarin',
        timestamp: new Date(Date.now() - 300000)
      },
      {
        id: 2,
        severity: 'warning',
        type: 'Dosage Alert',
        patient: 'PT-B7832',
        message: 'Codeine metabolism significantly reduced',
        drug: 'Codeine',
        timestamp: new Date(Date.now() - 900000)
      },
      {
        id: 3,
        severity: 'critical',
        type: 'Adverse Reaction',
        patient: 'PT-C9156',
        message: 'Severe allergic reaction to Clopidogrel reported',
        drug: 'Clopidogrel',
        timestamp: new Date(Date.now() - 1800000)
      },
      {
        id: 4,
        severity: 'warning',
        type: 'Drug Interaction',
        patient: 'PT-D2847',
        message: 'Potential interaction between Simvastatin and genetic profile',
        drug: 'Simvastatin',
        timestamp: new Date(Date.now() - 2700000)
      },
      {
        id: 5,
        severity: 'info',
        type: 'Monitoring Required',
        patient: 'PT-E5639',
        message: 'Enhanced monitoring recommended for Metformin therapy',
        drug: 'Metformin',
        timestamp: new Date(Date.now() - 3600000)
      }
    ];

    // Mock patient data
    const mockPatientData = [
      {
        id: 1,
        patientId: 'PT-A4521',
        name: 'Sarah Johnson',
        status: 'alert',
        currentDrug: 'Warfarin',
        dosage: '5mg daily',
        riskLevel: 'high',
        lastUpdate: new Date(Date.now() - 300000)
      },
      {
        id: 2,
        patientId: 'PT-B7832',
        name: 'Michael Chen',
        status: 'monitoring',
        currentDrug: 'Codeine',
        dosage: '30mg q6h',
        riskLevel: 'medium',
        lastUpdate: new Date(Date.now() - 900000)
      },
      {
        id: 3,
        patientId: 'PT-C9156',
        name: 'Emily Rodriguez',
        status: 'alert',
        currentDrug: 'Clopidogrel',
        dosage: '75mg daily',
        riskLevel: 'high',
        lastUpdate: new Date(Date.now() - 1800000)
      },
      {
        id: 4,
        patientId: 'PT-D2847',
        name: 'David Thompson',
        status: 'active',
        currentDrug: 'Simvastatin',
        dosage: '20mg daily',
        riskLevel: 'medium',
        lastUpdate: new Date(Date.now() - 2700000)
      },
      {
        id: 5,
        patientId: 'PT-E5639',
        name: 'Lisa Anderson',
        status: 'monitoring',
        currentDrug: 'Metformin',
        dosage: '500mg bid',
        riskLevel: 'low',
        lastUpdate: new Date(Date.now() - 3600000)
      },
      {
        id: 6,
        patientId: 'PT-F8274',
        name: 'Robert Wilson',
        status: 'completed',
        currentDrug: 'Atorvastatin',
        dosage: '40mg daily',
        riskLevel: 'low',
        lastUpdate: new Date(Date.now() - 7200000)
      }
    ];

    setActiveAlerts(mockActiveAlerts);
    setKpiData(mockKpiData);
    setChartData(mockChartData);
    setRealtimeAlerts(mockRealtimeAlerts);
    setPatientData(mockPatientData);
  }, []);

  const breadcrumbs = [
    {
      label: 'DNA Medicine Analytics',
      path: '/',
      context: 'Dashboard'
    },
    {
      label: 'Patient Safety & Treatment Monitoring',
      metadata: ['Real-time', 'Critical Alerts Active']
    }
  ];

  const handleBreadcrumbNavigation = (path) => {
    window.location.href = path;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-6">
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
              Patient Safety & Treatment Monitoring
            </h1>
            <p className="text-text-secondary">
              Real-time monitoring of patient safety metrics, treatment outcomes, and adverse events
            </p>
          </div>

          {/* Alert Banner - Full Width */}
          <div className="mb-8">
            <AlertBanner alerts={activeAlerts} />
          </div>

          {/* KPI Cards - 4 columns on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <KPICard
              title="Adverse Event Rate"
              value={kpiData?.adverseEventRate?.value}
              unit={kpiData?.adverseEventRate?.unit}
              trend={kpiData?.adverseEventRate?.trend}
              trendValue={kpiData?.adverseEventRate?.trendValue}
              icon="AlertTriangle"
              color="error"
              sparklineData={kpiData?.adverseEventRate?.sparklineData}
            />
            <KPICard
              title="Treatment Success Rate"
              value={kpiData?.treatmentSuccessRate?.value}
              unit={kpiData?.treatmentSuccessRate?.unit}
              trend={kpiData?.treatmentSuccessRate?.trend}
              trendValue={kpiData?.treatmentSuccessRate?.trendValue}
              icon="CheckCircle"
              color="success"
              sparklineData={kpiData?.treatmentSuccessRate?.sparklineData}
            />
            <KPICard
              title="Drug Recommendation Accuracy"
              value={kpiData?.drugRecommendationAccuracy?.value}
              unit={kpiData?.drugRecommendationAccuracy?.unit}
              trend={kpiData?.drugRecommendationAccuracy?.trend}
              trendValue={kpiData?.drugRecommendationAccuracy?.trendValue}
              icon="Target"
              color="primary"
              sparklineData={kpiData?.drugRecommendationAccuracy?.sparklineData}
            />
            <KPICard
              title="Active Safety Alerts"
              value={kpiData?.activeSafetyAlerts?.value}
              unit={kpiData?.activeSafetyAlerts?.unit}
              trend={kpiData?.activeSafetyAlerts?.trend}
              trendValue={kpiData?.activeSafetyAlerts?.trendValue}
              icon="Shield"
              color="warning"
              sparklineData={kpiData?.activeSafetyAlerts?.sparklineData}
            />
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Treatment Outcomes Chart - 2/3 width on desktop */}
            <div className="lg:col-span-2">
              <TreatmentOutcomesChart data={chartData} />
            </div>

            {/* Real-time Alert Feed - 1/3 width on desktop */}
            <div className="lg:col-span-1">
              <RealTimeAlertFeed alerts={realtimeAlerts} />
            </div>
          </div>

          {/* Patient Treatment Grid - Full Width */}
          <div>
            <PatientTreatmentGrid patients={patientData} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default PatientSafetyDashboard;