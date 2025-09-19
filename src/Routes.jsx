import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SystemPerformanceOperationalAnalyticsDashboard from './pages/system-performance-operational-analytics-dashboard';
import PatientSafetyDashboard from './pages/patient-safety-treatment-monitoring-dashboard';
import PharmacogenomicAnalyticsDashboard from './pages/pharmacogenomic-analytics-drug-recommendation-dashboard';
import PopulationHealthGenomicsOutcomesDashboard from './pages/population-health-genomics-outcomes-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<PatientSafetyDashboard />} />
        <Route path="/system-performance-operational-analytics-dashboard" element={<SystemPerformanceOperationalAnalyticsDashboard />} />
        <Route path="/patient-safety-treatment-monitoring-dashboard" element={<PatientSafetyDashboard />} />
        <Route path="/pharmacogenomic-analytics-drug-recommendation-dashboard" element={<PharmacogenomicAnalyticsDashboard />} />
        <Route path="/population-health-genomics-outcomes-dashboard" element={<PopulationHealthGenomicsOutcomesDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
