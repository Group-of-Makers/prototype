import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const OutcomesCorrelationMatrix = ({ selectedFilters, className = "" }) => {
  const [selectedCell, setSelectedCell] = useState(null);
  const [matrixType, setMatrixType] = useState('genetic'); // genetic, demographic, combined

  // Mock correlation data
  const geneticVariables = [
    'CYP2D6*4',
    'CYP2C19*2',
    'CYP2C9*3',
    'SLCO1B1*5',
    'DPYD*2A',
    'TPMT*3A',
    'UGT1A1*28',
    'VKORC1 -1639'
  ];

  const demographicVariables = [
    'Age',
    'BMI',
    'Gender',
    'Smoking',
    'Comorbidities',
    'Medication Count',
    'Insurance Type',
    'Geographic Region'
  ];

  const outcomeVariables = [
    'Treatment Effectiveness',
    'Adverse Events',
    'Response Time',
    'Hospitalization',
    'Cost per Episode',
    'Patient Satisfaction'
  ];

  // Generate mock correlation matrix
  const generateCorrelationMatrix = () => {
    const variables = matrixType === 'genetic' ? geneticVariables : 
                     matrixType === 'demographic' ? demographicVariables :
                     [...geneticVariables?.slice(0, 4), ...demographicVariables?.slice(0, 4)];
    
    const matrix = [];
    
    for (let i = 0; i < variables?.length; i++) {
      const row = [];
      for (let j = 0; j < outcomeVariables?.length; j++) {
        // Generate realistic correlation values
        let correlation;
        if (matrixType === 'genetic') {
          correlation = (Math.random() - 0.5) * 0.8; // -0.4 to 0.4
        } else if (matrixType === 'demographic') {
          correlation = (Math.random() - 0.5) * 1.2; // -0.6 to 0.6
        } else {
          correlation = (Math.random() - 0.5) * 1.0; // -0.5 to 0.5
        }
        
        row?.push({
          variable: variables?.[i],
          outcome: outcomeVariables?.[j],
          correlation: correlation,
          pValue: Math.random() * 0.1,
          sampleSize: Math.floor(Math.random() * 5000) + 1000,
          significance: Math.abs(correlation) > 0.3 && Math.random() > 0.3 ? 'significant' : 'not_significant'
        });
      }
      matrix?.push(row);
    }
    
    return matrix;
  };

  const correlationMatrix = generateCorrelationMatrix();

  const getCorrelationColor = (correlation, significance) => {
    if (significance === 'not_significant') {
      return 'rgba(148, 163, 184, 0.3)'; // Light gray for non-significant
    }
    
    const intensity = Math.abs(correlation);
    if (correlation > 0) {
      return `rgba(34, 197, 94, ${intensity})`; // Green for positive correlation
    } else {
      return `rgba(239, 68, 68, ${intensity})`; // Red for negative correlation
    }
  };

  const handleCellClick = (cellData) => {
    setSelectedCell(cellData);
  };

  const formatCorrelation = (value) => {
    return value >= 0 ? `+${value?.toFixed(3)}` : value?.toFixed(3);
  };

  const variables = matrixType === 'genetic' ? geneticVariables : 
                   matrixType === 'demographic' ? demographicVariables :
                   [...geneticVariables?.slice(0, 4), ...demographicVariables?.slice(0, 4)];

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="Grid3x3" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Outcomes Correlation Matrix</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Matrix Type Selector */}
          <div className="flex bg-muted rounded-lg p-1">
            {[
              { key: 'genetic', label: 'Genetic', icon: 'Dna' },
              { key: 'demographic', label: 'Demographic', icon: 'Users' },
              { key: 'combined', label: 'Combined', icon: 'Layers' }
            ]?.map(type => (
              <button
                key={type?.key}
                onClick={() => setMatrixType(type?.key)}
                className={`flex items-center space-x-1 px-3 py-1 rounded-md text-xs font-medium transition-colors duration-150 ${
                  matrixType === type?.key
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon name={type?.icon} size={12} />
                <span className="hidden sm:inline">{type?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Matrix Container */}
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Header Row */}
          <div className="flex mb-2">
            <div className="w-32 flex-shrink-0"></div>
            {outcomeVariables?.map(outcome => (
              <div key={outcome} className="w-24 flex-shrink-0 px-1">
                <div className="text-xs font-medium text-text-primary text-center transform -rotate-45 origin-bottom-left h-16 flex items-end justify-center">
                  {outcome?.split(' ')?.[0]}
                </div>
              </div>
            ))}
          </div>

          {/* Matrix Rows */}
          {correlationMatrix?.map((row, rowIndex) => (
            <div key={rowIndex} className="flex items-center mb-1">
              <div className="w-32 flex-shrink-0 pr-2">
                <span className="text-xs font-medium text-text-primary">{variables?.[rowIndex]}</span>
              </div>
              {row?.map((cell, colIndex) => (
                <div key={colIndex} className="w-24 flex-shrink-0 px-1">
                  <button
                    onClick={() => handleCellClick(cell)}
                    className="w-full h-8 rounded-md border border-border hover:border-primary transition-all duration-150 flex items-center justify-center"
                    style={{ backgroundColor: getCorrelationColor(cell?.correlation, cell?.significance) }}
                    title={`${cell?.variable} vs ${cell?.outcome}: r=${formatCorrelation(cell?.correlation)}, p=${cell?.pValue?.toFixed(3)}`}
                  >
                    <span className="text-xs font-bold text-text-primary">
                      {formatCorrelation(cell?.correlation)}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {/* Legend */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md" style={{ backgroundColor: 'rgba(34, 197, 94, 0.8)' }}></div>
            <span className="text-xs text-text-secondary">Positive Correlation</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md" style={{ backgroundColor: 'rgba(239, 68, 68, 0.8)' }}></div>
            <span className="text-xs text-text-secondary">Negative Correlation</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-md" style={{ backgroundColor: 'rgba(148, 163, 184, 0.3)' }}></div>
            <span className="text-xs text-text-secondary">Not Significant</span>
          </div>
        </div>
        
        <div className="text-xs text-text-secondary">
          <Icon name="Info" size={12} className="inline mr-1" />
          Click cells for detailed statistics
        </div>
      </div>
      {/* Selected Cell Details */}
      {selectedCell && (
        <div className="mt-4 p-4 bg-muted rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-text-primary">
              {selectedCell?.variable} vs {selectedCell?.outcome}
            </h4>
            <button
              onClick={() => setSelectedCell(null)}
              className="p-1 rounded-md hover:bg-background transition-colors duration-150"
            >
              <Icon name="X" size={14} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-text-secondary">Correlation</span>
              <p className={`font-semibold ${selectedCell?.correlation > 0 ? 'text-success' : 'text-error'}`}>
                {formatCorrelation(selectedCell?.correlation)}
              </p>
            </div>
            <div>
              <span className="text-text-secondary">p-value</span>
              <p className={`font-semibold ${selectedCell?.pValue < 0.05 ? 'text-success' : 'text-warning'}`}>
                {selectedCell?.pValue?.toFixed(4)}
              </p>
            </div>
            <div>
              <span className="text-text-secondary">Sample Size</span>
              <p className="font-semibold text-text-primary">
                {selectedCell?.sampleSize?.toLocaleString()}
              </p>
            </div>
            <div>
              <span className="text-text-secondary">Significance</span>
              <p className={`font-semibold ${selectedCell?.significance === 'significant' ? 'text-success' : 'text-text-secondary'}`}>
                {selectedCell?.significance === 'significant' ? 'Significant' : 'Not Significant'}
              </p>
            </div>
          </div>
          
          <div className="mt-3 p-2 bg-accent/10 rounded-md">
            <p className="text-xs text-text-secondary">
              {Math.abs(selectedCell?.correlation) > 0.5 ? 'Strong' : 
               Math.abs(selectedCell?.correlation) > 0.3 ? 'Moderate' : 'Weak'} 
              {selectedCell?.correlation > 0 ? ' positive' : ' negative'} correlation detected.
              {selectedCell?.significance === 'significant' && ' Statistically significant at α = 0.05.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OutcomesCorrelationMatrix;