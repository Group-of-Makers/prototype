import React from 'react';
import Icon from '../AppIcon';

const NavigationBreadcrumb = ({ 
  breadcrumbs = [], 
  onNavigate = () => {},
  className = "" 
}) => {
  if (!breadcrumbs || breadcrumbs?.length === 0) {
    return null;
  }

  const handleBreadcrumbClick = (breadcrumb, index) => {
    if (breadcrumb?.path && index < breadcrumbs?.length - 1) {
      onNavigate(breadcrumb?.path, breadcrumb);
    }
  };

  const truncateText = (text, maxLength = 25) => {
    if (text?.length <= maxLength) return text;
    return text?.substring(0, maxLength) + '...';
  };

  return (
    <nav 
      className={`flex items-center space-x-2 text-sm ${className}`}
      aria-label="Breadcrumb navigation"
    >
      {breadcrumbs?.map((breadcrumb, index) => (
        <div key={index} className="flex items-center space-x-2">
          {index > 0 && (
            <Icon 
              name="ChevronRight" 
              size={14} 
              className="text-text-secondary flex-shrink-0" 
            />
          )}
          
          {index < breadcrumbs?.length - 1 ? (
            <button
              onClick={() => handleBreadcrumbClick(breadcrumb, index)}
              className="text-primary hover:text-primary/80 transition-colors duration-150 truncate max-w-[200px] sm:max-w-none"
              title={breadcrumb?.label}
            >
              {truncateText(breadcrumb?.label)}
            </button>
          ) : (
            <span 
              className="text-text-primary font-medium truncate max-w-[200px] sm:max-w-none"
              title={breadcrumb?.label}
            >
              {truncateText(breadcrumb?.label)}
            </span>
          )}
          
          {/* Context Information */}
          {breadcrumb?.context && (
            <span className="hidden sm:inline text-xs text-text-secondary bg-muted px-2 py-1 rounded-md">
              {breadcrumb?.context}
            </span>
          )}
        </div>
      ))}
      {/* Additional Context for Current Page */}
      {breadcrumbs?.length > 0 && breadcrumbs?.[breadcrumbs?.length - 1]?.metadata && (
        <div className="hidden md:flex items-center space-x-2 ml-4 pl-4 border-l border-border">
          {breadcrumbs?.[breadcrumbs?.length - 1]?.metadata?.map((meta, index) => (
            <span 
              key={index}
              className="text-xs text-text-secondary bg-accent/10 text-accent px-2 py-1 rounded-md"
            >
              {meta}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
};

export default NavigationBreadcrumb;