import React, { useState } from 'react';
import Icon from '../AppIcon';
import SafetyAlertBadge from './SafetyAlertBadge';
import SystemStatusIndicator from './SystemStatusIndicator';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Patient Safety',
      path: '/patient-safety-treatment-monitoring-dashboard',
      icon: 'Shield',
      tooltip: 'Real-time safety monitoring and adverse event tracking'
    },
    {
      label: 'System Performance',
      path: '/system-performance-operational-analytics-dashboard',
      icon: 'Activity',
      tooltip: 'Operational oversight and system health metrics'
    },
    {
      label: 'Pharmacogenomics',
      path: '/pharmacogenomic-analytics-drug-recommendation-dashboard',
      icon: 'Dna',
      tooltip: 'Drug recommendation accuracy and genetic marker analysis'
    },
    {
      label: 'Population Health',
      path: '/population-health-genomics-outcomes-dashboard',
      icon: 'Users',
      tooltip: 'Population-level genomic trends and treatment patterns'
    }
  ];

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-surface border-b border-border z-100 h-16">
      <div className="flex items-center justify-between h-full px-6">
        {/* Logo Section */}
        <div className="flex items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Icon name="Dna" size={20} color="white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-semibold text-text-primary leading-tight">
                DNA Medicine Analytics
              </h1>
              <span className="text-xs text-text-secondary leading-none">
                Clinical Intelligence Platform
              </span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navigationItems?.map((item) => (
            <div key={item?.path} className="relative">
              <button
                onClick={() => handleNavigation(item?.path)}
                className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-muted transition-all duration-150 group"
                title={item?.tooltip}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
                {item?.label === 'Patient Safety' && <SafetyAlertBadge />}
              </button>
            </div>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          <SystemStatusIndicator />
          
          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-muted transition-colors duration-150"
            aria-label="Toggle navigation menu"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-surface border-b border-border shadow-lg z-200">
          <nav className="px-6 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className="flex items-center justify-between w-full px-3 py-3 rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-muted transition-all duration-150"
              >
                <div className="flex items-center space-x-3">
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                </div>
                {item?.label === 'Patient Safety' && <SafetyAlertBadge />}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;