import React from 'react';
import Icon from '../../../components/AppIcon';

const AlertBanner = ({ alerts = [] }) => {
  const criticalAlerts = alerts?.filter(alert => alert?.severity === 'critical');
  const warningAlerts = alerts?.filter(alert => alert?.severity === 'warning');

  if (alerts?.length === 0) return null;

  const getAlertIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      default:
        return 'Info';
    }
  };

  const getAlertBgColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-error/10 border-error';
      case 'warning':
        return 'bg-warning/10 border-warning';
      default:
        return 'bg-accent/10 border-accent';
    }
  };

  const getAlertTextColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-accent';
    }
  };

  return (
    <div className="w-full space-y-2">
      {alerts?.slice(0, 3)?.map((alert) => (
        <div
          key={alert?.id}
          className={`w-full p-4 rounded-lg border-l-4 ${getAlertBgColor(alert?.severity)} ${
            alert?.severity === 'critical' ? 'animate-pulse' : ''
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <Icon
                name={getAlertIcon(alert?.severity)}
                size={20}
                className={`mt-0.5 ${getAlertTextColor(alert?.severity)}`}
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h3 className={`text-sm font-semibold ${getAlertTextColor(alert?.severity)}`}>
                    {alert?.type}
                  </h3>
                  <span className="text-xs bg-surface px-2 py-1 rounded-md text-text-secondary">
                    {alert?.patient}
                  </span>
                </div>
                <p className="text-sm text-text-primary mt-1">{alert?.message}</p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-text-secondary">
                  <span>Drug: {alert?.drug}</span>
                  <span>Genetic Marker: {alert?.geneticMarker}</span>
                  <span>{new Date(alert.timestamp)?.toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-md hover:bg-primary/90 transition-colors">
                Review
              </button>
              <button className="px-3 py-1 bg-surface border border-border text-text-secondary text-xs rounded-md hover:bg-muted transition-colors">
                Dismiss
              </button>
            </div>
          </div>
        </div>
      ))}
      {alerts?.length > 3 && (
        <div className="text-center">
          <button className="text-sm text-primary hover:text-primary/80 font-medium">
            View {alerts?.length - 3} more alerts
          </button>
        </div>
      )}
    </div>
  );
};

export default AlertBanner;